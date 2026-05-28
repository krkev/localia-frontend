# Configuration Laravel Backend

Guide pour configurer le backend Laravel pour communiquer avec le frontend Vue Localia.

## Configuration CORS

Installez et configurez le package CORS:

```bash
composer require fruitcake/laravel-cors
```

Publiez la configuration:

```bash
php artisan vendor:publish --tag="cors"
```

Mettez à jour `config/cors.php`:

```php
<?php

return [
    'paths' => ['api/*', 'sanctum/csrf-cookie'],
    'allowed_methods' => ['*'],
    'allowed_origins' => [
        'http://localhost:5173',        // Dev local
        'http://localhost:3000',        // Alternative dev
        'https://yourdomain.com',       // Production
    ],
    'allowed_origins_patterns' => ['*.yourdomain.com'],
    'allowed_headers' => ['*'],
    'exposed_headers' => ['X-Total-Count', 'X-Page', 'X-Per-Page'],
    'max_age' => 0,
    'supports_credentials' => true,
];
```

Ajoutez le middleware CORS dans `app/Http/Kernel.php`:

```php
protected $middleware = [
    // ... autres middleware
    \Fruitcake\Cors\HandleCors::class,
];
```

## Configuration des Routes API

Créez les routes dans `routes/api.php`:

```php
<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\SearchController;
use App\Http\Controllers\Api\PlaceController;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\ReviewController;
use App\Http\Controllers\Api\FavoriteController;
use App\Http\Controllers\Api\ContactController;

Route::middleware('api')->group(function () {
    // Routes d'authentification (publiques)
    Route::post('/auth/login', [AuthController::class, 'login']);
    Route::post('/auth/register', [AuthController::class, 'register']);
    Route::post('/contact', [ContactController::class, 'store']);

    // Routes de recherche (publiques)
    Route::get('/search', [SearchController::class, 'search']);
    Route::get('/catalogue', [SearchController::class, 'catalogue']);
    Route::get('/search/results', [SearchController::class, 'results']);

    // Routes de places (publiques)
    Route::get('/places', [PlaceController::class, 'index']);
    Route::get('/places/{id}', [PlaceController::class, 'show']);
    Route::get('/places/category/{category}', [PlaceController::class, 'byCategory']);

    // Routes de reviews (publiques - lecture)
    Route::get('/reviews', [ReviewController::class, 'index']);
    Route::get('/places/{placeId}/reviews', [ReviewController::class, 'placeReviews']);

    // Routes protégées (nécessitent authentification)
    Route::middleware('auth:sanctum')->group(function () {
        // Authentification
        Route::post('/auth/logout', [AuthController::class, 'logout']);
        Route::get('/auth/profile', [AuthController::class, 'profile']);
        Route::put('/auth/profile/update', [AuthController::class, 'updateProfile']);

        // Gestion des places (admin)
        Route::post('/places', [PlaceController::class, 'store']);
        Route::put('/places/{id}', [PlaceController::class, 'update']);
        Route::delete('/places/{id}', [PlaceController::class, 'destroy']);

        // Gestion des reviews
        Route::post('/reviews/create', [ReviewController::class, 'store']);
        Route::put('/reviews/{id}', [ReviewController::class, 'update']);
        Route::delete('/reviews/{id}', [ReviewController::class, 'destroy']);

        // Favoris
        Route::get('/favorites', [FavoriteController::class, 'index']);
        Route::post('/favorites/add', [FavoriteController::class, 'store']);
        Route::delete('/favorites/{id}', [FavoriteController::class, 'destroy']);
    });
});
```

## Structure des Contrôleurs

### SearchController

```php
<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Place;
use Illuminate\Http\Request;

class SearchController extends Controller
{
    /**
     * Effectuer une recherche
     */
    public function search(Request $request)
    {
        $query = $request->input('q');
        $category = $request->input('category');
        $limit = $request->input('limit', 10);
        $offset = $request->input('offset', 0);

        $places = Place::query();

        if ($query) {
            $places->where('name', 'like', "%{$query}%")
                   ->orWhere('description', 'like', "%{$query}%");
        }

        if ($category) {
            $places->where('category', $category);
        }

        $total = $places->count();
        $results = $places->offset($offset)->limit($limit)->get();

        return response()->json([
            'data' => $results,
            'total' => $total,
            'limit' => $limit,
            'offset' => $offset,
        ]);
    }

    /**
     * Obtenir le catalogue
     */
    public function catalogue(Request $request)
    {
        $limit = $request->input('limit', 20);
        $page = $request->input('page', 1);

        $places = Place::paginate($limit, ['*'], 'page', $page);

        return response()->json($places);
    }

    /**
     * Obtenir les résultats de recherche
     */
    public function results(Request $request)
    {
        return $this->search($request);
    }
}
```

### PlaceController

```php
<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Place;
use Illuminate\Http\Request;

class PlaceController extends Controller
{
    /**
     * Liste toutes les places
     */
    public function index(Request $request)
    {
        $limit = $request->input('limit', 10);
        $offset = $request->input('offset', 0);

        $places = Place::offset($offset)->limit($limit)->get();
        $total = Place::count();

        return response()->json([
            'data' => $places,
            'total' => $total,
        ]);
    }

    /**
     * Affiche les détails d'une place
     */
    public function show($id)
    {
        $place = Place::findOrFail($id);
        return response()->json($place);
    }

    /**
     * Places par catégorie
     */
    public function byCategory($category, Request $request)
    {
        $limit = $request->input('limit', 10);

        $places = Place::where('category', $category)
                       ->limit($limit)
                       ->get();

        return response()->json([
            'data' => $places,
            'category' => $category,
        ]);
    }

    /**
     * Crée une nouvelle place (admin)
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'description' => 'required|string',
            'category' => 'required|string',
            'location' => 'required|string',
            'latitude' => 'nullable|numeric',
            'longitude' => 'nullable|numeric',
            'image' => 'nullable|string',
            'phone' => 'nullable|string',
            'email' => 'nullable|email',
            'website' => 'nullable|url',
            'opening_hours' => 'nullable|string',
            'price_range' => 'nullable|string',
        ]);

        $place = Place::create($validated);

        return response()->json($place, 201);
    }

    /**
     * Met à jour une place
     */
    public function update(Request $request, $id)
    {
        $place = Place::findOrFail($id);

        $validated = $request->validate([
            'name' => 'string|max:255',
            'description' => 'string',
            'category' => 'string',
            'location' => 'string',
            'latitude' => 'nullable|numeric',
            'longitude' => 'nullable|numeric',
            'image' => 'nullable|string',
            'phone' => 'nullable|string',
            'email' => 'nullable|email',
            'website' => 'nullable|url',
            'opening_hours' => 'nullable|string',
            'price_range' => 'nullable|string',
        ]);

        $place->update($validated);

        return response()->json($place);
    }

    /**
     * Supprime une place
     */
    public function destroy($id)
    {
        $place = Place::findOrFail($id);
        $place->delete();

        return response()->json(['message' => 'Place deleted']);
    }
}
```

### AuthController

```php
<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;

class AuthController extends Controller
{
    /**
     * Login utilisateur
     */
    public function login(Request $request)
    {
        $validated = $request->validate([
            'email' => 'required|email',
            'password' => 'required|string',
        ]);

        $user = User::where('email', $validated['email'])->first();

        if (!$user || !Hash::check($validated['password'], $user->password)) {
            return response()->json(['message' => 'Invalid credentials'], 401);
        }

        $token = $user->createToken('api-token')->plainTextToken;

        return response()->json([
            'token' => $token,
            'user' => $user,
        ]);
    }

    /**
     * Register nouvel utilisateur
     */
    public function register(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email|unique:users',
            'password' => 'required|string|min:8|confirmed',
        ]);

        $user = User::create([
            'name' => $validated['name'],
            'email' => $validated['email'],
            'password' => Hash::make($validated['password']),
        ]);

        $token = $user->createToken('api-token')->plainTextToken;

        return response()->json([
            'token' => $token,
            'user' => $user,
        ], 201);
    }

    /**
     * Logout utilisateur
     */
    public function logout(Request $request)
    {
        $request->user()->currentAccessToken()->delete();

        return response()->json(['message' => 'Logged out']);
    }

    /**
     * Récupère le profil utilisateur
     */
    public function profile(Request $request)
    {
        return response()->json($request->user());
    }

    /**
     * Met à jour le profil utilisateur
     */
    public function updateProfile(Request $request)
    {
        $user = $request->user();

        $validated = $request->validate([
            'name' => 'string|max:255',
            'email' => 'email|unique:users,email,' . $user->id,
        ]);

        $user->update($validated);

        return response()->json($user);
    }
}
```

## Modèle Place

Créez le modèle:

```bash
php artisan make:model Place -m
```

Migration `create_places_table.php`:

```php
<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up()
    {
        Schema::create('places', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->text('description');
            $table->string('category'); // hotel, plage, restaurant
            $table->string('location');
            $table->decimal('latitude', 10, 8)->nullable();
            $table->decimal('longitude', 11, 8)->nullable();
            $table->string('image')->nullable();
            $table->string('phone')->nullable();
            $table->string('email')->nullable();
            $table->string('website')->nullable();
            $table->text('opening_hours')->nullable();
            $table->string('price_range')->nullable();
            $table->float('rating')->default(0);
            $table->timestamps();
        });
    }

    public function down()
    {
        Schema::dropIfExists('places');
    }
};
```

Modèle:

```php
<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Place extends Model
{
    protected $fillable = [
        'name',
        'description',
        'category',
        'location',
        'latitude',
        'longitude',
        'image',
        'phone',
        'email',
        'website',
        'opening_hours',
        'price_range',
        'rating',
    ];
}
```

## Authentification avec Sanctum

Installez Sanctum:

```bash
composer require laravel/sanctum
php artisan vendor:publish --provider="Laravel\Sanctum\SanctumServiceProvider"
php artisan migrate
```

## Variables d'environnement

`.env`:

```env
APP_NAME=Localia
APP_ENV=local
APP_DEBUG=true
APP_URL=http://localhost:8000

DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=localia
DB_USERNAME=root
DB_PASSWORD=

FRONTEND_URL=http://localhost:5173
```

## Tester les Endpoints

Utilisez Postman ou curl:

```bash
# Créer une place
curl -X POST http://localhost:8000/api/places \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Hôtel Luxe",
    "description": "Un bel hôtel",
    "category": "hotel",
    "location": "Kinshasa"
  }'

# Rechercher des places
curl http://localhost:8000/api/search?q=hôtel&category=hotel

# Login
curl -X POST http://localhost:8000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "password123"
  }'
```

## Notes Importantes

1. **CORS**: Assurez-vous que les origines du frontend sont autorisées
2. **Tokens**: Utilisez Laravel Sanctum pour l'authentification API
3. **Validation**: Validez toujours les données côté serveur
4. **Versioning**: Considérez l'utilisation du versioning API (`/api/v1/`)
5. **Rate Limiting**: Configurez rate limiting pour protéger votre API
6. **Documentation**: Utilisez OpenAPI/Swagger pour documenter l'API
