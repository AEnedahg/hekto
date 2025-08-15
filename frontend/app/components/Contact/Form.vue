<template>
  <section
    class="lg:my-20 py-10 lg:max-w-[1440px] max-w-[387px] px-4 mx-auto lg:flex lg:gap-x-10 lg:px-20"
  >
    <div class="lg:w-1/2">
      <h3 class="text-[#101750] text-2xl font-josefin-sans font-bold mb-3">
        Get In Touch
      </h3>
      <p class="text-[#8A8FB9] font-lato">
        We’d love to hear from you! Whether you have a question about our
        products, need design advice, or want to place an order, our team is
        here to help.
      </p>
      <form>
        <div class="grid grid-cols-4 grid-rows-4 gap-4 lg:*:p-2 *:py-0 *:px-1 mt-7">
          <input
            type="text"
            placeholder="Your Name*"
            required
            name="name"
            class="col-span-4 row-span-1 lg:col-span-2 lg:row-span-1 rounded-sm"
            :style="{ border: '1px solid gray' }"
          />
          <input
            type="text"
            placeholder="Your E-mail"
            name="email"
            class="col-span-4 row-span-1 lg:col-span-2 lg:row-span-1 rounded-sm"
            :style="{ border: '1px solid gray' }"
          />
          <input
            type="text"
            placeholder="Subject*"
            required
            name="subject"
            class="col-span-4 row-span-1 lg:col-span-4 lg:row-span-1 rounded-sm"
            :style="{ border: '1px solid gray' }"
          />
          <textarea
            placeholder="Type Your Message*"
            required
            name="subject"
            class="col-span-4 row-span-1 lg:col-span-4 lg:row-span-2 rounded-sm"
            :style="{ border: '1px solid gray' }"
          ></textarea>
        </div>
        <NuxtLink to="/contact-us">
          <button class="
          hover:bg-[#FB2E86]/80 transition-colors duration-300
          font-josefin-sans cursor-pointer bg-[#FB2E86] text-white p-4 mt-5 xl:mx-0">Send Mail</button>
        </NuxtLink>
      </form>
    </div>
    <div class="lg:w-1/2">
      <img src="@/assets/images/contact-form-image.png" alt="contact-form-image" />
    </div>
  </section>
</template>

<script setup></script>
