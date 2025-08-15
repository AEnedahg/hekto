<template>
  <section class="max-w-[387px] mx-auto text-center lg:max-w-[1280px] py-10 relative">
    <img src="@/assets/images/tick.svg" alt="tick" class="mx-auto"
      :style="{ width: '48px' }"
    />
    <h3 class="text-[#101750] text-2xl font-josefin-sans font-bold my-8">Your Order Is Completed!</h3>
    <p class="text-[#A1ABCC] font-lato font-semibold">Thank you for your order! Your order is being processed and will be completed within 3-6
      hours. You will receive an email confirmation when your order is completed.</p>
    <NuxtLink to="/">
      <button class="
      hover:bg-[#FB2E86]/80 transition-colors duration-300
      font-josefin-sans cursor-pointer bg-[#FB2E86] text-white p-4 mt-5 xl:mx-0 mb-5">Continue Shopping</button>
    </NuxtLink>
    <img src="@/assets/images/clock.svg" alt="clock" class="absolute top-0" />
    <img src="@/assets/images/checklist.svg" alt="checklist" class="absolute bottom-4 right-0"/>
  </section>
</template>

<script setup>

</script>