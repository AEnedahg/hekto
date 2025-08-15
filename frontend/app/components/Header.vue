<template>
  <header class="p-4 relative flex justify-between items-center lg:px-20 max-w-[1440px] mx-auto">
    <NuxtLink to="/">
      <h1 class="text-[34px] font-bold text-[#0D0E43] font-josefin-sans">Hekto</h1>
    </NuxtLink>
    <div 
      id="ham"
      @click="toggleMenu"
      class="lg:hidden space-y-1 cursor-pointer *:w-6 *:h-[2px] *:bg-[#6B7280] absolute z-[150] right-5 top-7"
    >
      <div id="line1"></div>
      <div id="line2"></div>
      <div id="line3"></div>
    </div>

    <nav 
      id="mobile-nav" 
      class="z-50 bg-[#0D0E43] text-white text-[30px] fixed top-0 right-0 h-screen w-full px-4 flex flex-col items-center
      pt-20 gap-y-4 overflow-hidden lg:hidden translate-x-full"
    >
      <NuxtLink @click="toggleMenu" to="/">Home</NuxtLink>
      <NuxtLink @click="toggleMenu" to="/products">Products</NuxtLink>
      <NuxtLink @click="toggleMenu" to="/cart">Cart</NuxtLink> 
      <NuxtLink @click="toggleMenu" to="/login">Login</NuxtLink>
      <NuxtLink @click="toggleMenu" to="/sign-up">Sign Up</NuxtLink>
      <NuxtLink @click="toggleMenu" to="/about-us">About Us</NuxtLink> 
      <NuxtLink @click="toggleMenu" to="/contact-us">Contact Us</NuxtLink> 
      <NuxtLink @click="toggleMenu" to="/faq">FAQ</NuxtLink>
    </nav>

    <nav 
      class="hidden lg:flex font-lato text-[#0D0E43] text-base items-center justify-between w-2/4
      *:hover:underline *:transition-all *:duration-300 *:hover:underline-offset-4
      "
    >
      <NuxtLink to="/">Home</NuxtLink>
      <NuxtLink to="/products">Products</NuxtLink>
      <NuxtLink to="/login">Login</NuxtLink>
      <NuxtLink to="/sign-up">Sign Up</NuxtLink>
      <NuxtLink to="/about-us">About Us</NuxtLink> 
      <NuxtLink to="/contact-us">Contact Us</NuxtLink> 
      <NuxtLink to="/faq">FAQ</NuxtLink>
    </nav>
  </header>
</template>

<script setup>
import { ref } from 'vue'
import { gsap } from 'gsap'

const isOpen = ref(false)

const toggleMenu = () => {
  isOpen.value = !isOpen.value

  if (isOpen.value) {
    gsap.to("#line1", { rotation: 45, y: 6, transformOrigin: "center", duration: 0.3, backgroundColor: "white" })
    gsap.to("#line2", { opacity: 0, duration: 0.3 })
    gsap.to("#line3", { rotation: -45, y: -6, transformOrigin: "center", duration: 0.3, backgroundColor: "white" })
    gsap.to("#mobile-nav", { x: 0, duration: 0.3, ease: "power2.out" })
  } else {
    gsap.to("#line1", { rotation: 0, y: 0, duration: 0.3, backgroundColor: "#6B7280" })
    gsap.to("#line2", { opacity: 1, duration: 0.3, backgroundColor: "#6B7280" })
    gsap.to("#line3", { rotation: 0, y: 0, duration: 0.3, backgroundColor: "#6B7280" })
    gsap.to("#mobile-nav", { x: "100%", duration: 0.3, ease: "power2.in" })
  }
}
</script>

