<template>
  <section class="py-15 max-w-[1440px] mx-auto px-4 pb-6">
    <h3 class="font-bold text-[#1A0B5B] text-2xl font-josefin-sans text-center mb-8">
      Latest Products
    </h3>
    <div class="flex flex-col lg:flex-row gap-6 flex-wrap justify-center">
      <div
        v-for="latestProduct in latestProducts"
        :key="latestProduct.id"
        class="max-w-[270px] mx-auto"
      >
        <div class="bg-[#F6F7FB] w-[270px] h-[236px] py-6">
          <img :src="latestProduct.src" :alt="latestProduct.name" class="mx-auto size-50" />
        </div>
        <div class="flex items-center justify-between mt-10">
          <p class="font-lato text-[#151875] text-base">{{ latestProduct.name }}</p>
          <div class="flex gap-x-1 items-center">
            <p class="text-[#151875] font-josefin-sans text-base">{{ latestProduct.discount }}</p>
            <p class="text-[#FB2448] font-josefin-sans text-sm line-through">{{ latestProduct.price }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { latestProducts } from "@/data/data";
</script>
