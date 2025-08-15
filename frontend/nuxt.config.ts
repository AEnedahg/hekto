// https://nuxt.com/docs/api/configuration/nuxt-config
import tailwindcss from "@tailwindcss/vite";
import { resolve } from "path";
import viteTsconfigPaths from "vite-tsconfig-paths";

export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },
  app: {
    head: {
      title: "Hekto",
      meta: [
        {
          name: "viewport",
          content: "width=device-width,initial-scale=1.0",
        },
        {
          name: "description",
          content: "Ecommerce website to buy furniture",
        },
        {
          name: "keywords",
          content:
            "Hekto, ecommerce, buy clothes, online store, fashion, shopping, men clothing, women clothing, accessories",
        },
      ],
    },
  },
  alias: {
    "@": resolve(__dirname, "./"),
    "~": resolve(__dirname, "./"),
  },
  css: ["@/assets/css/main.css", "@/assets/css/fonts.css"],
  vite: {
    plugins: [viteTsconfigPaths(), tailwindcss()],
  },
});
