<script setup >
import {goToRoute,FormInfo,sendMessageRouter} from "@sailors-website/sailors-lib";
import {onMounted} from "vue";
onMounted(()=>{
  sendMessageRouter("资料页")
})
</script>

<template>
  <div>
    <FormInfo></FormInfo>
  </div>
</template>

<style scoped>

</style>