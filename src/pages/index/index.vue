<template>
   <Tabbar>
      <div class="page-home-wrapper">
         <Com-CustomPage :showCollect="true">
            <template #header>
               <div class="page-home-wrapper__header">
                  <div class="header-txt">首页</div>
               </div>
            </template>
            <template #content>
               <div class="page-home-wrapper__content">home</div>
            </template>
            <template #footer></template>
         </Com-CustomPage>
      </div>
   </Tabbar>
</template>

<script setup lang="ts"></script>

<style scoped lang="scss">
.page-home-wrapper {
   height: 100%;
   // background: #0d0e11;
   color: #000;

   &__header {
      display: flex;
      align-items: center;
      height: 100%;

      .header-txt {
         margin-left: 24rpx;
         font-size: 36rpx;
         line-height: 50rpx;
      }
   }

   &__content {
      padding-inline: 24rpx;
   }
}
</style>
