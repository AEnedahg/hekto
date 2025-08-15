<template>
  <div class="bg-[#F1F0FF]">
    <section class="xl:max-w-[1440px] mx-auto px-4 pb-6 flex flex-col gap-y-5 xl:flex-row xl:justify-center max-w-[387px]">
      <img src="@/assets/images/unique-features-img.png" alt="unique-feature-1" class="mx-auto xl:mx-0 lg:max-h-[387px]" />
      <div class="max-w-[507px] flex flex-col justify-center">
        <h1 class="text-[28px] xl:text-[35px] text-[#151875] font-josefin-sans font-bold">Unique Features Of leatest & Trending Poducts</h1>
        <div v-for="uniqueFeature in uniqueFeatures" class="flex flex-col">
          <div class="flex gap-x-2 mb-4">
            <div
              class="size-[11px] flex-shrink-0 rounded-full mt-2"
              :style="{ backgroundColor: uniqueFeature.color }"
            ></div>
            <div class="text-[#ACABC3]">
              {{ uniqueFeature.text }}
            </div>
          </div>
        </div>
        <div class="flex gap-x-4">
          <NuxtLink to="/cart">
            <button class="
            hover:bg-[#FB2E86]/80 transition-colors duration-300
            font-josefin-sans cursor-pointer bg-[#FB2E86] text-white p-4 mt-10">Add To Cart</button>
          </NuxtLink>
          <div class="text-[#151875] font-josefin-sans flex flex-col gap-y-2 mt-10">
            <small>B&B Italian Sofa </small>
            <small>$32.00</small>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
  import { uniqueFeatures } from '@/data/data';
</script>