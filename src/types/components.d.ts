import 'vue';
import Tabbar from '@/Layout/Tabbar/index.vue';
import CustomPage from '@/components/CustomPage/index.vue';

declare module 'vue' {
   interface GlobalComponents {
      Tabbar: typeof Tabbar;
      ComCustomPage: typeof CustomPage;
   }
}
