<template>
  <section class="py-15 max-w-[1440px] mx-auto px-4 pb-6">
    <h3
      class="font-bold text-[#1A0B5B] text-2xl font-josefin-sans text-center mb-8"
    >
      Trending Products
    </h3>
    <div>
      <div class="flex flex-wrap flex-col lg:flex-row justify-center gap-x-10 gap-y-4">
        <div
          v-for="trendingProduct in trendingProducts"
          :key="trendingProduct.name"
        >
          <div class="bg-white shadow-md p-3 max-w-[270px] mx-auto">
            <div
              class="bg-[#F5F6F8] flex items-center justify-center w-[247px] h-[244px]"
            >
              <img :src="trendingProduct.src" :alt="trendingProduct.name" />
            </div>
            <div class="flex flex-col gap-y-3 text-center">
              <p class="font-lato text-[#151875] font-bold mt-5">
                {{ trendingProduct.name }}
              </p>
              <div class="flex gap-x-2 mx-auto mb-10">
                <small class="font-lato text-[#151875] font-bold">{{
                  trendingProduct.discount
                }}</small>
                <small class="text-[#151875]/30 line-through">{{
                  trendingProduct.price
                }}</small>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="flex flex-col gap-y-5 mt-5 lg:flex-row gap-x-2 px-2 lg:px-8">
        <div
          v-for="trendingItem in trendingItems"
          :key="trendingItem.name"
          class="flex flex-col bg-[#FFF6FB] p-5 lg:w-1/3 max-w-[300px] mx-auto lg:max-w-1/3"
          :style="{
            backgroundColor: trendingItem.id === 1 ? '#FFF6FB' : '#EEEFFB',
          }"
        >
          <h3 class="text-[26px] text-[#151875] font-josefin-sans">
            {{ trendingItem.heading }}
          </h3>
          <NuxtLink
            to="/products"
            class="text-[#FB2E86] font-semibold font-lato underline underline-offset-4"
            >{{ trendingItem.link }}</NuxtLink>
          <img :src="trendingItem.src" :alt="trendingItem.name" class="justify-self-end self-end"/>
        </div>
        <div class="flex flex-col gap-4 mx-auto">
          <div v-for="executiveChair in executiveChairs" :key="executiveChair.name" class="flex flex-col">
            <div class="flex">
              <div class="w-[107px] h-[74px] bg-[#F5F6F8] flex items-center justify-center">
                <img :src="executiveChair.src" :alt="executiveChair.name">
              </div>
              <div class="flex flex-col *:text-[#151875] *:font-bold">
                <p class="font-josefin-sans">{{ executiveChair.name }}</p>
                <small class="line-through font-lato">{{ executiveChair.price }}</small>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { trendingProducts } from "@/data/data";
import { trendingItems } from "@/data/data";
import { executiveChairs } from "@/data/data";
</script>
