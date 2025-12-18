<script setup>
import {SailorsRouterView,Loading} from "@sailors-website/sailors-lib";
</script>

<template>
  <SailorsRouterView></SailorsRouterView>
  <Loading/>
</template>

<style>
html, body, #app {
  margin: 0;
  padding: 0;
  width: 100%;
  height: 100%;
}

* {
  box-sizing: border-box;
}
</style>