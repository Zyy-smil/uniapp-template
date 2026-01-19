<template>
   <div class="custom-page-wrapper">
      <div
         class="page-header"
         :class="{ 'page-header-full-screen': isFullScreen }"
         :style="{
            paddingTop: safeAreaInsetsInfo.statusBarHeight + 'px',
            height: safeAreaInsetsInfo.buttonHeight + 'px',
            ...headerStyle
         }">
         <slot name="header" />
      </div>

      <div class="page-content">
         <scroll-view class="scroll-view" :scroll-y="true" :scroll-top="scrollTop" enhanced :show-scrollbar="false">
            <slot name="content" />
         </scroll-view>
      </div>

      <div class="page-footer" :style="{ bottom: safeAreaInsetsInfo.bottomSafeArea + 'px' }">
         <slot name="footer" />
      </div>

      <!-- 收藏 -->
      <div class="collect-wrapper" :style="collectStyle" @click="handleShowGuide" v-if="showCollect">
         <i class="iconfont icon-kuaijiegongju-shoucang"></i>
         <span class="collect-txt">收藏</span>
      </div>

      <!-- 引导弹窗 -->
      <div class="guide-wrapper" v-if="isShowGuide" @click="handleCloseGuide">
         <div class="guide-content" :style="bgImageStyle">
            <div class="steps-one">
               <span>点击右上角</span>
               <div class="rounds">
                  <span>[</span>
                  <div class="round-8"></div>
                  <div class="round-12"></div>
                  <div class="round-8"></div>
                  <span>]</span>
               </div>
               <span>更多按钮</span>
            </div>
            <img src="/static/images/common/guide-tool.png" alt="" mode="widthFix" class="guide-img" />
            <div class="steps-two">
               <span>点击</span>
               <span>[ 添加到我的小程序 ]</span>
            </div>
            <img src="/static/images/common/guide.png" alt="" mode="widthFix" class="guide-img" />
         </div>
      </div>
   </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { storeToRefs } from 'pinia';
import { useSafeAreaInsetsStore } from '@/stores';

defineProps<{
   headerStyle?: { [key: string]: string };
   showCollect?: boolean;
   isFullScreen?: boolean;
}>();

const { safeAreaInsetsInfo } = storeToRefs(useSafeAreaInsetsStore());

const screenWidth = uni.getSystemInfoSync().windowWidth;

const collectStyle = computed(() => {
   return {
      right: screenWidth - safeAreaInsetsInfo.value.buttonInfo.left + 10 + 'px',
      top: safeAreaInsetsInfo.value.buttonInfo.top + 'px',
      height: safeAreaInsetsInfo.value.buttonInfo.height + 'px'
   };
});

const bgImageStyle = computed(() => {
   return {
      top: safeAreaInsetsInfo.value.buttonInfo.bottom + 6 + 'px',
      right: screenWidth - safeAreaInsetsInfo.value.buttonInfo.right + 'px'
   };
});

const scrollTop = ref(0);

const isShowGuide = ref(false);

const handleShowGuide = () => {
   isShowGuide.value = true;
};

const handleCloseGuide = () => {
   isShowGuide.value = false;
};
</script>

<style scoped lang="scss">
.custom-page-wrapper {
   display: flex;
   flex-direction: column;
   height: 100%;

   .page-header {
      box-sizing: content-box;
   }

   .page-header-full-screen {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      z-index: 999;
   }

   .page-content {
      flex: 1;
      overflow: hidden;

      .scroll-view {
         height: 100%;
      }
   }

   .collect-wrapper {
      position: absolute;
      top: 48rpx;
      right: 208rpx;
      z-index: 999;
      display: flex;
      justify-content: center;
      align-items: center;
      gap: 8rpx;
      width: 132rpx;
      height: 64rpx;
      background: rgba(0, 0, 0, 0.3);
      border-radius: 32rpx;
      border: 2rpx solid rgba(255, 255, 255, 0.2);
      backdrop-filter: blur(3px);
      color: #ffffff;
      animation: swingInterval 3s ease-in-out infinite;

      .iconfont {
         color: #fff;
      }

      .collect-txt {
         font-size: 24rpx;
         line-height: 34rpx;
      }
   }

   .guide-wrapper {
      position: absolute;
      top: 0;
      left: 0;
      z-index: 999;
      width: 100vw;
      height: 100vh;
      background: rgba(0, 0, 0, 0.8);

      .guide-content {
         position: absolute;
         display: flex;
         flex-direction: column;
         gap: 16rpx;
         width: 492rpx;
         height: 604rpx;
         padding: 60rpx 32rpx 32rpx;
         transform: translateX(-23rpx);
         background: url('/static/images/common/guide-bg.png') no-repeat center center / contain;
         font-weight: 500;
         color: #111111;

         .steps-one {
            display: flex;
            align-items: center;
            gap: 16rpx;
            font-size: 28rpx;
            line-height: 40rpx;

            &::before {
               content: '1';
               display: block;
               width: 36rpx;
               height: 36rpx;
               line-height: 36rpx;
               text-align: center;
               background: #4dfec1;
               border-radius: 50%;
               font-weight: 500;
               font-size: 24rpx;
               color: #111111;
               line-height: 34rpx;
            }

            .rounds {
               display: flex;
               align-items: center;
               gap: 6rpx;
               margin-inline: 12rpx;

               .round-8 {
                  width: 8rpx;
                  height: 8rpx;
                  background: #111111;
                  border-radius: 50%;
               }

               .round-12 {
                  width: 12rpx;
                  height: 12rpx;
                  background: #111111;
                  border-radius: 50%;
               }
            }
         }

         .steps-two {
            display: flex;
            align-items: center;
            gap: 16rpx;
            margin-top: 16rpx;
            font-size: 28rpx;
            line-height: 40rpx;

            &::before {
               content: '2';
               display: block;
               width: 36rpx;
               height: 36rpx;
               line-height: 36rpx;
               text-align: center;
               background: #4dfec1;
               border-radius: 50%;
               font-weight: 500;
               font-size: 24rpx;
               color: #111111;
               line-height: 34rpx;
            }
         }

         .guide-img {
            width: 100%;
         }
      }
   }

   @keyframes swingInterval {
      0% {
         transform: rotate(0deg);
      }
      5.5% {
         transform: rotate(12.5deg);
      }
      11% {
         transform: rotate(-12.5deg);
      }
      16.5% {
         transform: rotate(8deg);
      }
      22% {
         transform: rotate(-8deg);
      }
      27.5% {
         transform: rotate(4deg);
      }
      33% {
         transform: rotate(-4deg);
      }
      38.5% {
         transform: rotate(1deg);
      }
      44% {
         transform: rotate(-1deg);
      }
      49.5% {
         transform: rotate(0deg);
      }
      55% {
         transform: rotate(0deg);
      }
      60.5% {
         transform: rotate(0deg);
      }
      66% {
         transform: rotate(0deg);
      }
      100% {
         transform: rotate(0deg);
      }
   }
}
</style>
