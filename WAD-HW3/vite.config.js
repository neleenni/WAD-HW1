// vite.config.js – Vite'i (arendusserver + ehitaja) seadistus
import { defineConfig } from 'vite'
// Plugin, mis õpetab Vite'ile lugeda .vue faile
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],// lülitame Vue toe sisse
})