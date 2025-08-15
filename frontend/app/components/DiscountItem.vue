<template>
  <section class="py-15 max-w-[1440px] mx-auto lg:px-17 pb-6 px-4">
    <h3
      class="font-bold text-[#1A0B5B] text-2xl font-josefin-sans text-center mb-8"
    >
      Discount Item
    </h3>
    <div class="flex flex-col lg:flex-row">
      <div class="lg:w-1/2 w-full max-w-[387px] mx-auto lg:mx-0 lg:max-w-1/2">
        <h4 class="font-bold text-[#1A0B5B] text-xl font-josefin-sans mb-8">
          20% Discount Of All Products
        </h4>
        <h6 class="text-[#FB2E86] font-lato text-lg mb-8">Eams Sofa Compact</h6>
        <p class="text-[#B7BACB] mb-8">Treat yourself to something special with 20% off everything in our collection!</p>
        <div class="grid grid-cols-4 grid-rows-4 gap-y-4">
          <div v-for="item in discountItem" class="col-span-4 row-span-1 lg:col-span-2 lg:row-span-2" :key="item.id">
            <div class="flex gap-x-2">
              <img src="@/assets/images/check.svg" alt="check" />
              <p class="text-[#B8B8DC] font-lato">{{ item.text }}</p>
            </div>
          </div>
        </div>
        <NuxtLink to="/products">
          <button class="
          hover:bg-[#FB2E86]/80 transition-colors duration-300
          font-josefin-sans cursor-pointer bg-[#FB2E86] text-white p-4 block mt-7">Shop Now</button>
        </NuxtLink>
      </div>
      <div class="grid place-items-center lg:relative lg:-top-20 mt-3 lg:mt-0">
        <img src="@/assets/images/discount-image.png" alt="discount-image" />
      </div>
    </div>
  </section>
</template>

<script setup>
  import { discountItem } from '@/data/data';
</script>