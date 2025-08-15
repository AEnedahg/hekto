<template>
  <section class="py-15 max-w-[1440px] mx-auto px-4 pb-6">
    <h3 class="font-bold text-[#1A0B5B] text-2xl font-josefin-sans text-center mb-8">
      What Hekto Offers!
    </h3>
    <div class="flex flex-col lg:flex-row gap-6 flex-wrap justify-center">
      <div
        v-for="hektoOffer in hektoOffers"
        :key="hektoOffer.id"
        class="max-w-[270px] h-[320px] mx-auto flex flex-col shadow-md"
      >
        <div class="w-[270px] py-6">
          <img :src="hektoOffer.src" :alt="hektoOffer.name" class="mx-auto size-16" />
        </div>
        <div class="flex items-center justify-between mt-10 flex-col text-center gap-y-3">
          <p class="font-josefin-sans text-[#151875] text-md">{{ hektoOffer.heading }}</p>
          <p class="text-[#1A0B5B]/30 font-lato text-base">{{ hektoOffer.text }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { hektoOffers } from "@/data/data";
</script>
