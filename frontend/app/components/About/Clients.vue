<template>
  <div class="bg-[#FBFBFF] lg:my-20 my-10">
    <section class="py-15 max-w-[1440px] px-4 mx-auto">
      <h3 class="font-bold text-[#1A0B5B] text-2xl font-josefin-sans text-center mb-8">
        Our Client Says!
      </h3>

      <div class="relative max-w-xl mx-auto">
        <div class="flex flex-col items-center text-center transition-all duration-500 ease-in-out">
          <img
            :src="clients[currentIndex].img"
            :alt="clients[currentIndex].name"
            class="w-20 h-20 rounded-full mb-4 object-cover"
          />
          <h4 class="font-semibold text-lg">{{ clients[currentIndex].name }}</h4>
          <span class="text-sm text-gray-500">{{ clients[currentIndex].jobTitle }}</span>
          <p class="text-gray-600 max-w-md mb-3">{{ clients[currentIndex].testimonial }}</p>
        </div>
      </div>

      <div class="flex justify-center mt-4 gap-2">
        <span
          v-for="(client, index) in clients"
          :key="client.id"
          @click="goToSlide(index)"
          class="w-3 h-1 rounded-full cursor-pointer"
          :class="index === currentIndex ? 'bg-[#FB2E86] w-5' : 'bg-[#FF75B0]'"
        ></span>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { clients } from "@/data/data";

const currentIndex = ref(0);

function nextSlide() {
  currentIndex.value = (currentIndex.value + 1);
}

function prevSlide() {
  currentIndex.value = (currentIndex.value - 1 + clients.length);
}

function goToSlide(index) {
  currentIndex.value = index;
}


onMounted(() => {
  setInterval(() => {
    nextSlide();
  }, 5000);
})
</script>
