<script setup >
import {goToRoute,FormPayment,sendMessageRouter} from "@sailors-website/sailors-lib";
import {onMounted} from "vue";
onMounted(()=>{
  sendMessageRouter('支付页')
})
</script>

<template>
  <div>
    <FormPayment>
      <div>支付页</div>
    </FormPayment>
  </div>
</template>

<style scoped>

</style>