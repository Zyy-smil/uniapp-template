export interface TabbarItem {
   pagePath: string;
   iconPath: string;
   selectedIconPath: string;
   text: string;
}

export const tabbarList: TabbarItem[] = [
   {
      pagePath: '/pages/index/index',
      iconPath: '',
      selectedIconPath: '',
      text: '首页'
   },
   {
      pagePath: '/pages/my/index',
      iconPath: '',
      selectedIconPath: '',
      text: '我的'
   }
];
