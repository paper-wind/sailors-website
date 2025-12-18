<script setup >
import Navbar from '../components/NavBar.vue'
import Footer from '../components/AppFooter.vue'
</script>

<template>
  <div>
    <Navbar />
    <slot></slot>
    <Footer />
  </div>
</template>

<style scoped>

</style>