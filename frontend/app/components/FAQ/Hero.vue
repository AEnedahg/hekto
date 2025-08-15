<template>
  <section class="lg:my-8 lg:max-w-[1440px] max-w-[387px] px-4 mx-auto lg:gap-x-10 lg:px-20 flex flex-col lg:flex-row
    py-6
  ">
    <div class="lg:w-1/2">
      <div>
        <h3 class="text-[#101750] text-2xl font-josefin-sans font-bold">General Information</h3>
      </div>
      <div>
        <div v-for="faqItem in faq">
          <h6 class="text-[#1D3178] text-[17px] font-josefin-sans font-bold mt-2 mb-1">{{ faqItem.title }}</h6>
          <p class="text-[#A1ABCC]">{{ faqItem.para }}</p>
        </div>
      </div>
    </div>
    <div class="lg:w-1/2 bg-[#F8F8FD] lg:p-15 p-6 mt-7">
      <h3 class="text-[#1D3178] text-[17px] font-josefin-sans font-bold">Ask a Question</h3>
      <form>
        <div class="grid grid-cols-4 grid-rows-4 gap-4 lg:*:p-2 *:py-0 *:px-1 mt-7">
          <input
            type="text"
            placeholder="Your Name*"
            required
            name="name"
            class="col-span-4 row-span-1 rounded-sm bg-white placeholder-[#8990B1]"
            :style="{ border: '1px solid gray' }"
          />
          <input
            type="text"
            placeholder="Subject"
            name="subject"
            class="col-span-4 row-span-1 rounded-sm bg-white placeholder-[#8990B1]"
            :style="{ border: '1px solid gray' }"
          />
          <textarea
            placeholder="Type Your Message*"
            required
            name="message"
            class="col-span-4 row-span-2 rounded-sm bg-white placeholder-[#8990B1]"
            :style="{ border: '1px solid gray' }"
          ></textarea>
        </div>
        <NuxtLink to="/">
          <button class="
          hover:bg-[#FB2E86]/80 transition-colors duration-300
          font-josefin-sans cursor-pointer bg-[#FB2E86] text-white p-4 mt-5 xl:mx-0">Send Mail</button>
        </NuxtLink>
      </form>
    </div>
  </section>
</template>

<script setup>
  import { faq } from '@/data/data';
</script>