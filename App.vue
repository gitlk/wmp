<script>
export default {
  onLaunch: function() {
    console.log('App Launch')
  },
  onShow: function() {
    console.log('App Show')
  },
  onHide: function() {
    console.log('App Hide')
  }
}
</script>

<style>
/* 全局样式 */
page {
  background-color: #f5f5f5;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue', sans-serif;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
}

/* 为常用元素设置 box-sizing */
view, text, image, button, input, textarea, picker, scroll-view {
  box-sizing: border-box;
}

/* uView UI 样式已通过 main.js 自动引入 */
</style>
