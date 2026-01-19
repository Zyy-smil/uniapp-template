<template>
   <Tabbar>
      <div class="page-my-wrapper">
         <ComCustomPage>
            <template #header></template>
            <template #content>
               <div class="page-my-content">my</div>
            </template>
            <template #footer></template>
         </ComCustomPage>
      </div>
   </Tabbar>
</template>

<script setup lang="ts"></script>

<style scoped lang="scss">
.page-my-wrapper {
   height: 100%;
   background: #0d0e11;
   color: #eef7ff;
}
</style>
