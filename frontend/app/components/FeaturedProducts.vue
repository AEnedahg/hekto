<template>
  <section class="py-15 max-w-[1440px] mx-auto px-4 pb-6">
    <h3 class="font-bold text-[#1A0B5B] text-2xl font-josefin-sans text-center mb-8">
      Featured Products
    </h3>
    <div class="flex flex-col lg:flex-row gap-6 flex-wrap justify-center">
      <div
        v-for="featuredProduct in featuredProducts"
        :key="featuredProduct.id"
        class="max-w-[270px] mx-auto"
      >
        <div class="bg-[#F6F7FB] w-[270px] h-[236px] py-6">
          <img :src="featuredProduct.src" :alt="featuredProduct.name" class="mx-auto" />
        </div>
        <div class="flex flex-col items-center gap-y-2">
          <p class="font-lato text-[#FB2E86] text-lg">{{ featuredProduct.name }}</p>
          <small class="text-[#151875] font-josefin-sans text-md">{{ featuredProduct.code }}</small>
          <p class="text-[#151875] font-josefin-sans text-md">{{ featuredProduct.price }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { featuredProducts } from "@/data/data";
</script>
