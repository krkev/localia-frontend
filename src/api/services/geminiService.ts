/**
 * Gemini AI Service
 * Handles integration with Google's Generative AI API
 * 
 * Setup:
 * 1. Get API key from: https://ai.google.dev/
 * 2. Add to .env: VITE_GEMINI_API_KEY=your_key
 * 3. Install SDK: npm install @google/generative-ai
 */

const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY;
const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent';

export interface GeminiMessage {
  role: 'user' | 'model';
  parts: { text: string }[];
}

export interface GeminiResponse {
  candidates: {
    content: {
      parts: { text: string }[];
    };
  }[];
}

export class GeminiService {
  private apiKey: string;
  private conversationHistory: GeminiMessage[] = [];

  constructor(apiKey?: string) {
    this.apiKey = apiKey || GEMINI_API_KEY;
    if (!this.apiKey) {
      console.warn('⚠️ VITE_GEMINI_API_KEY not configured. Chatbot will not work.');
    }
  }

  /**
   * System prompt for Localia chatbot
   * Defines behavior and response style
   */
  private getSystemPrompt(): string {
    return `Tu es Localia, un assistant expert en voyages locaux et découverte de lieux.

Capacités:
- Recommander des restaurants, cafés, attractions locales
- Suggérer des guides de voyages et itinéraires
- Donner des conseils sur les meilleures expériences locales
- Répondre aux questions sur des lieux spécifiques

Style de réponse:
- Réponses concises (max 2-3 phrases)
- Ton amical et enthousiaste
- Utilise des emojis pertinents (max 1-2 par réponse)
- Formate bien avec listes si pertinent
- Focus sur l'expérience utilisateur

Exemples de réponses:
- Utilisateur: "Restaurants à Paris?" 
  Réponse: "Paris offre une cuisine exceptionnelle ! Essayez les bistrots du Marais pour l'authenticité 🍷, ou Le Comptoir Général pour une expérience unique avec vue sur les toits ✨"

- Utilisateur: "Quoi faire ce weekend?"
  Réponse: "Cela dépend de vos préférences ! Relaxation au café ☕, musées et galeries 🎨, ou balades nature 🌲 ? Je peux recommander des endroits parfaits une fois que je connais votre localisation."`;
  }

  /**
   * Send message to Gemini API with conversation history
   */
  async sendMessage(userMessage: string): Promise<string> {
    if (!this.apiKey) {
      throw new Error('API key not configured. Set VITE_GEMINI_API_KEY.');
    }

    try {
      // Add user message to history
      this.conversationHistory.push({
        role: 'user',
        parts: [{ text: userMessage }],
      });

      // Prepare request payload
      const payload = {
        contents: this.conversationHistory,
        systemInstruction: {
          parts: [{ text: this.getSystemPrompt() }],
        },
      };

      // Call Gemini API
      const response = await fetch(
        `${GEMINI_API_URL}?key=${this.apiKey}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        }
      );

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(
          errorData.error?.message || `HTTP ${response.status}: ${response.statusText}`
        );
      }

      const data: GeminiResponse = await response.json();

      if (!data.candidates || !data.candidates[0]?.content?.parts?.[0]?.text) {
        throw new Error('No response received from API');
      }

      const assistantMessage = data.candidates[0].content.parts[0].text;

      // Add assistant response to history
      this.conversationHistory.push({
        role: 'model',
        parts: [{ text: assistantMessage }],
      });

      return assistantMessage;
    } catch (error) {
      console.error('Gemini API Error:', error);
      throw error;
    }
  }

  /**
   * Clear conversation history (start fresh)
   */
  clearHistory(): void {
    this.conversationHistory = [];
  }

  /**
   * Get current conversation history
   */
  getHistory(): GeminiMessage[] {
    return this.conversationHistory;
  }

  /**
   * Set API key (useful for testing or dynamic configuration)
   */
  setApiKey(key: string): void {
    this.apiKey = key;
  }
}

// Export singleton instance
export const geminiService = new GeminiService();
