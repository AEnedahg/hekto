<template>
  <section class="lg:my-20 py-10 lg:max-w-[1440px] max-w-[387px] px-4 mx-auto lg:flex lg:gap-x-10 lg:px-20">
    <div class="lg:w-1/2">
      <h3 class="text-[#101750] text-2xl font-josefin-sans font-bold mb-3">
        Information About us
      </h3>
      <p class="text-[#8A8FB9] font-lato">
        We believe that every home deserves beauty, comfort, and quality. Our
        collection is thoughtfully curated to combine timeless design with
        durable craftsmanship, ensuring each piece not only looks stunning but
        also stands the test of time.
      </p>
      <div class="flex gap-x-3 my-6">
        <div class="bg-[#5625DF] size-6 rounded-[50%]"></div>
        <div class="bg-[#FF27B7] size-6 rounded-[50%]"></div>
        <div class="bg-[#37DAF3] size-6 rounded-[50%]"></div>
      </div>
    </div>
    <div class="lg:w-1/2">
      <h3 class="text-[#101750] text-2xl font-josefin-sans font-bold mb-3">
        Contact Way
      </h3>
      <div class="grid grid-cols-4 grid-rows-4 gap-y-3 mt-6">
        <div v-for="contactWay in contactWays" :key="contactWay.id"
          class="col-span-4 row-span-1 lg:col-span-2 lg:row-span-2"
        >
          <div class="flex gap-x-3">
            <div class="rounded-[50%] size-11"
            :style="{ backgroundColor: contactWay.color }"
            ></div>
            <div class="text-[#8A8FB9] font-lato space-y-0.75">
              <p>{{ contactWay.textOne }}</p>
              <p>{{ contactWay.textTwo }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
  import { contactWays } from '@/data/data';
</script>
