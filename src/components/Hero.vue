<script setup lang="ts">
import { useColorMode } from "@vueuse/core";
const mode = useColorMode();

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-vue-next";

// Mock images - replace with your actual images from public/
const images = [
  "image_1.jpg",
  "image_2.jpg",
  "image_3.jpg",
  "image_4.jpg",
  "image_5.jpg",
  // "image_6.jpg",
  // "image_7.jpg",
  // "image_8.jpg",
  // "image_9.jpg",
];
</script>

<template>
  <section class="container">
    <div
      class="grid place-items-center lg:max-w-screen-xl gap-8 mx-auto py-20 md:py-32"
    >
      <div class="text-center space-y-8 wow animate__animated animate__fadeInUp ">
        <Badge
          variant="outline"
          class="text-sm py-2"
        >
          <span class="mr-2 text-primary">
            <Badge>Discover</Badge>
          </span>
          <span> new places and experiences! </span>
        </Badge>

        <div
          class="max-w-screen-md mx-auto text-center text-5xl md:text-6xl font-bold"
        >
          <h1>
            Experience 
            <span
              class="text-transparent bg-gradient-to-r from-[#D247BF] to-primary bg-clip-text"
              >Localia
            </span>
              difference: Your local gateway to unforgettable local adventures!
          </h1>
        </div>

        <p class="max-w-screen-sm mx-auto text-xl text-muted-foreground">
         We're here to help you discover the best local experiences, whether you're a resident or a traveler. Explore our curated guides, insider tips.
        </p>

        <div class="space-y-4 md:space-y-0 md:space-x-4">
          <RouterLink
            to="/discover"
            >

            <Button class="w-5/6 md:w-1/4 font-bold group/arrow">
              
              Get Started
              <ArrowRight
                class="size-5 ml-2 group-hover/arrow:translate-x-1 transition-transform"
              />
            </Button>
          </RouterLink>


          <Button
            as-child
            variant="secondary"
            class="w-5/6 md:w-1/4 font-bold"
          >
            <RouterLink to="/discover">Explore for more</RouterLink>
            
          </Button>
        </div>
      </div>

      <div class="relative group mt-14 w-full px-4 md:px-8 lg:px-12">
        <!-- Bento Grid Layout -->
        <div class="max-w-5xl mx-auto">
          <div class="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[150px] md:auto-rows-[200px]">
            <!-- Large item - spans 2 cols and 2 rows -->
            <div 
              class="col-span-2 md:row-span-2 rounded-lg border border-t-2 border-t-primary/30 img-border-animation overflow-hidden" 
              :style="{ backgroundImage: `url(/${images[0]})`, backgroundSize: 'cover', backgroundPosition: 'center' }"
            ></div>
            <div 
              class="col md:row-span-2 rounded-lg border border-t-2 border-t-primary/30 img-border-animation overflow-hidden" 
              :style="{ backgroundImage: `url(/${images[1]})`, backgroundSize: 'cover', backgroundPosition: 'center' }"
            ></div>
            <div 
              class="col md:row-span-2 rounded-lg border border-t-2 border-t-primary/30 img-border-animation overflow-hidden" 
              :style="{ backgroundImage: `url(/${images[2]})`, backgroundSize: 'cover', backgroundPosition: 'center' }"
            ></div>
            <div 
              class="col-span-2 md:row-span-2 rounded-lg border border-t-2 border-t-primary/30 img-border-animation overflow-hidden" 
              :style="{ backgroundImage: `url(/${images[3]})`, backgroundSize: 'cover', backgroundPosition: 'center' }"
            ></div>
            <div 
              class="col md:row-span-2 rounded-lg border border-t-2 border-t-primary/30 img-border-animation overflow-hidden" 
              :style="{ backgroundImage: `url(/${images[4]})`, backgroundSize: 'cover', backgroundPosition: 'center' }"
            ></div>



            <!-- Regular items -->
            <!-- <div 
              v-for="(image, idx) in images.slice(1, 5)" 
              :key="`item-${idx+1}`" 
              class="rounded-lg border border-t-2 border-t-primary/30 img-border-animation overflow-hidden" 
              :style="{ backgroundImage: `url(/${image})`, backgroundSize: 'cover', backgroundPosition: 'center' }"
            ></div> -->

            <!-- Large item - spans 2 cols -->
            <div 
              class="col-span-2 rounded-lg border border-t-2 border-t-primary/30 img-border-animation overflow-hidden" 
              :style="{ backgroundImage: `url(/${images[5]})`, backgroundSize: 'cover', backgroundPosition: 'center' }"
            ></div>

            <!-- Final items -->
            <!-- <div 
              v-for="(image, idx) in images.slice(6, 9)" 
              :key="`item-${idx+6}`" 
              class="rounded-lg border border-t-2 border-t-primary/20 img-border-animation overflow-hidden" 
              :style="{ backgroundImage: `url(/${image})`, backgroundSize: 'cover', backgroundPosition: 'center' }"
            ></div> -->
          </div>
        </div>

        <!-- gradient effect img -->
        <div
          class="absolute bottom-0 left-0 w-full h-20 md:h-28 bg-gradient-to-b from-background/0 via-background/50 to-background rounded-lg pointer-events-none"
        ></div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.img-shadow-animation {
  animation-name: img-shadow-animation;
  animation-iteration-count: infinite;
  animation-duration: 2s;
  animation-timing-function: linear;
  animation-direction: alternate;
}

.img-border-animation {
  animation-name: img-border-animation;
  animation-iteration-count: infinite;
  animation-duration: 2s;
  animation-timing-function: linear;
  animation-direction: alternate;
}

.marquee-scroll {
  animation-name: marquee-scroll;
  animation-iteration-count: infinite;
  animation-duration: 30s;
  animation-timing-function: linear;
  display: flex;
}

.marquee-scroll-reverse {
  animation-name: marquee-scroll-reverse;
  animation-iteration-count: infinite;
  animation-duration: 30s;
  animation-timing-function: linear;
  display: flex;
}

@keyframes img-shadow-animation {
  from {
    opacity: 0.5;
    transform: translateY(30px);
  }

  to {
    opacity: 1;
    transform: translateY(0px);
  }
}

@keyframes img-border-animation {
  from {
    @apply border-t-primary/10;
  }

  to {
    @apply border-t-primary/60;
  }
}

@keyframes marquee-scroll {
  from {
    transform: translateX(0);
  }

  to {
    transform: translateX(-50%);
  }
}

@keyframes marquee-scroll-reverse {
  from {
    transform: translateX(-50%);
  }

  to {
    transform: translateX(0);
  }
}
</style>
