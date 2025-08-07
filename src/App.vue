
<template>

<!--  // 標題 Hello Vue Router-->
<!--  // 使用 Vue Router 實現頁面導航-->
<!--  // 導覽列包含 Home、About 2個連結，分別顯示 go to home 和 go to about-->
<!--  // 點擊連結時，頁面會切換到對應的組件-->
  <div id="app">
    <h1>Hello Vue Router</h1>
    <nav>
      <ul>
        <li><router-link to="/">Go to Home</router-link></li>
        <li><router-link to="/about">Go to About</router-link></li>
        <li><router-link to="/contact">Go to Contact</router-link></li>
      </ul>
    </nav>
    <router-view></router-view>
  </div>


</template>
