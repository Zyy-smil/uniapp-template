<template>
   <div class="page-wrapper">
      <div class="page-content">
         <slot></slot>
      </div>

      <div class="tabbar-wrapper">
         <div
            class="tabbar-item"
            v-for="(item, index) in tabbarList"
            :key="item.pagePath"
            @click="handleTabbarClick(item, index)">
            <img v-if="currentTabbarIndex === index" class="tabbar-item-icon" :src="item.selectedIconPath" alt="" />
            <img v-else class="tabbar-item-icon" :src="item.iconPath" alt="" />
            <span class="tabbar-item-text">{{ item.text }}</span>
         </div>
      </div>

      <!-- 底部安全区域 -->
      <div
         class="bottom-safe-area"
         :style="{ height: safeAreaInsetsInfo.safeAreaInsetsInfo.bottomSafeArea + 'px' }"></div>
   </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { tabbarList, type TabbarItem } from './tabbar';
import { onShow } from '@dcloudio/uni-app';
import useSafeAreaInsets from '@/stores/modules/useSafeAreaInsets';

const safeAreaInsetsInfo = useSafeAreaInsets();

const currentTabbarIndex = ref<number>(0);

onShow(() => {
   const currentPage = getCurrentPages()[getCurrentPages().length - 1];
   const currentPagePath = currentPage.route;
   const index = tabbarList.findIndex((item) => item.pagePath === '/' + currentPagePath);
   currentTabbarIndex.value = index;
});

const handleTabbarClick = (item: TabbarItem, index: number) => {
   if (currentTabbarIndex.value === index) return;
   currentTabbarIndex.value = index;
   uni.switchTab({
      url: item.pagePath
   });
};
</script>

<style scoped lang="scss">
.page-wrapper {
   display: flex;
   flex-direction: column;
   width: 100%;
   height: 100%;

   .page-content {
      flex: 1;
      overflow: hidden;
   }

   .tabbar-wrapper {
      display: flex;
      justify-content: space-around;
      align-items: center;
      padding: 8rpx 0 6rpx;
      color: #fff;
      color: #eef7ff;
      background: #0d0e11;

      .tabbar-item {
         display: flex;
         flex-direction: column;
         align-items: center;
         gap: 4rpx;
         padding: 0 24rpx;

         .tabbar-item-icon {
            width: 48rpx;
            height: 48rpx;
         }

         .tabbar-item-text {
            font-size: 22rpx;
            line-height: 32rpx;
         }
      }
   }

   .bottom-safe-area {
      background: #0d0e11;
   }
}
</style>
