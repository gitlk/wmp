<template>
  <view class="container">
    <!-- Hero 卡片 -->
    <view class="hero-card">
      <view class="hero-badge">
        <text class="badge-text">官方正品 · 质保无忧</text>
      </view>
      <view class="hero-main">
        <view class="hero-icon-wrapper">
          <Icon name="qrcode" size="80" color="#fff" />
        </view>
        <view class="hero-text">
          <text class="hero-title">一键扫码 · 激活质保</text>
          <text class="hero-sub">验证真伪 · 售后进度随时掌握</text>
        </view>
      </view>
      <view class="hero-cta">
        <button class="btn-scan" @tap="handleScan">立即扫码验证</button>
        <text class="hero-tip">今日已有 <text class="tip-num">128</text> 次质保激活</text>
      </view>
    </view>
   <!-- 快捷功能 -->
   <view class="section">
      <text class="section-title">快捷功能</text>
      <view class="grid">
        <view class="grid-item" v-for="(item, index) in gridList" :key="index" @tap="handleGridClick(item)">
          <view class="grid-icon-wrapper">
            <Icon :name="item.icon" size="40" color="#22c55e" />
          </view>
          <view class="grid-text">
            <text class="grid-title">{{ item.title }}</text>
            <text class="grid-sub">{{ item.sub }}</text>
          </view>
        </view>
      </view>
    </view>
    <!-- 尊享服务 -->
    <view class="section">
      <text class="section-title">尊享服务 · 权益一览</text>
      <view class="service-list">
        <view class="service-item" v-for="(item, index) in serviceList" :key="index">
          <view class="service-icon" :class="'icon-' + item.color">
            <Icon :name="item.icon" :size="44" color="#fff" />
          </view>
          <view class="service-content">
            <text class="service-title">{{ item.title }}</text>
            <text class="service-desc">{{ item.desc }}</text>
          </view>
        </view>
      </view>
    </view>

 
  </view>
</template>

<script setup>
import { ref } from 'vue'
import { onLoad, onPullDownRefresh } from '@dcloudio/uni-app'
import Icon from '@/components/Icon.vue'

const serviceList = ref([
  {
    icon: 'bolt',
    title: '首绑尊享 · 秒级激活',
    desc: '首次扫码即完成绑定，一次性二维码防伪，确保每台设备只有唯一质保。',
    color: 'green'
  },
  {
    icon: 'headset',
    title: '专属售后 · 人工优先',
    desc: '7×12 小时人工客服在线，质保期内享受优先处理通道与回访服务。',
    color: 'blue'
  },
  {
    icon: 'clock-rotate-left',
    title: '处理时效 · 可视追踪',
    desc: '工单提交后，48 小时内给予处理反馈，处理进度可在小程序中实时查看。',
    color: 'amber'
  },
  {
    icon: 'wrench',
    title: '过保可修 · 官方报价',
    desc: '质保到期后仍可申请官方付费维修，价格透明，使用原厂配件，保障使用体验。',
    color: 'rose'
  }
])

const gridList = ref([
  {
    icon: 'id-badge',
    title: '我的质保',
    sub: '查看全部质保记录',
    path: '/pages/warranty/list'
  },
  {
    icon: 'headset',
    title: '我要售后',
    sub: '在线报修进度跟踪',
    path: '/pages/aftersale/list'
  },
  {
    icon: 'shield-halved',
    title: '使用指南',
    sub: '质保规则一目了然',
    path: '/pages/about/guide'
  },
  {
    icon: 'circle-question',
    title: '常见问题',
    sub: '常见问题一目了然',
    path: '/pages/about/faq'
  }
])

function handleScan() {
  uni.scanCode({
    success: (res) => {
      if (res.result) {
        uni.navigateTo({
          url: `/pages/verify/result?code=${res.result}`
        })
      }
    },
    fail: (error) => {
      uni.showToast({
        title: '扫码失败',
        icon: 'none'
      })
    }
  })
}

function handleGridClick(item) {
  if (item.path) {
    if (item.path.includes('warranty/list') || item.path.includes('aftersale/list') || item.path.includes('user/profile')) {
      uni.switchTab({
        url: item.path
      })
    } else {
      uni.navigateTo({
        url: item.path
      })
    }
  }
}

onLoad(() => {
  // 页面加载
})

onPullDownRefresh(() => {
  // 下拉刷新
  setTimeout(() => {
    uni.stopPullDownRefresh()
  }, 1000)
})
</script>

<style lang="scss" scoped>
/* WeUI 样式已在 App.vue 中全局引入，无需重复引入 */
.container {
  background-color: #f5f5f5;
  padding: 32rpx 32rpx 0;
  padding-bottom: calc(32rpx + env(safe-area-inset-bottom));
  box-sizing: border-box;
  width: 100%;
}

.hero-card {
  background: linear-gradient(135deg, #22c55e, #0ea5e9);
  border-radius: 32rpx;
  padding: 40rpx 32rpx;
  margin-bottom: 32rpx;
  color: #fff;
  box-sizing: border-box;
  width: 100%;
}

.hero-badge {
  display: inline-flex;
  align-items: center;
  padding: 8rpx 20rpx;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 40rpx;
  margin-bottom: 32rpx;
}

.badge-text {
  font-size: 24rpx;
  color: #fff;
}

.hero-main {
  display: flex;
  align-items: center;
  gap: 24rpx;
  margin-bottom: 40rpx;
}

.hero-icon-wrapper {
  width: 120rpx;
  height: 120rpx;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.15);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

/* hero-icon 现在使用 Icon 组件，样式由组件内部处理 */

.hero-text {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 12rpx;
}

.hero-title {
  font-size: 36rpx;
  font-weight: 700;
  color: #fff;
  line-height: 1.4;
}

.hero-sub {
  font-size: 26rpx;
  color: rgba(255, 255, 255, 0.9);
  line-height: 1.4;
}

.hero-cta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24rpx;
}

.btn-scan {
  flex: 1;
  background: #fff;
  color: #16a34a;
  border-radius: 50rpx;
  padding: 28rpx 0;
  font-size: 30rpx;
  font-weight: 600;
  border: none;
  line-height: 1;
  box-sizing: border-box;
  min-width: 0;
}

.hero-tip {
  font-size: 24rpx;
  color: rgba(255, 255, 255, 0.9);
  white-space: nowrap;
}

.tip-num {
  font-weight: 700;
}

.section {
  margin-bottom: 32rpx;
}

.section-title {
  display: block;
  font-size: 32rpx;
  font-weight: 600;
  color: #333;
  margin-bottom: 24rpx;
}

.service-list {
  background: #fff;
  border-radius: 32rpx;
  padding: 32rpx;
  box-sizing: border-box;
  width: 100%;
}

.service-item {
  display: flex;
  align-items: flex-start;
  gap: 24rpx;
  padding: 32rpx 0;
  border-bottom: 1rpx solid #f0f0f0;
}

.service-item:last-child {
  border-bottom: none;
  padding-bottom: 0;
}

.service-icon {
  width: 72rpx;
  height: 72rpx;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.icon-green {
  background: linear-gradient(135deg, #22c55e, #16a34a);
}

.icon-blue {
  background: linear-gradient(135deg, #3b82f6, #2563eb);
}

.icon-amber {
  background: linear-gradient(135deg, #f59e0b, #d97706);
}

.icon-rose {
  background: linear-gradient(135deg, #f43f5e, #e11d48);
}

/* 图标组件样式已由 Icon 组件处理 */

.service-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 12rpx;
}

.service-title {
  font-size: 28rpx;
  font-weight: 600;
  color: #333;
  line-height: 1.4;
}

.service-desc {
  font-size: 24rpx;
  color: #666;
  line-height: 1.6;
}

.grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 24rpx;
}

.grid-item {
  background: #fff;
  border-radius: 32rpx;
  padding: 24rpx;
  display: flex;
  align-items: center;
  gap: 16rpx;
  box-sizing: border-box;
  width: 100%;
}

.grid-icon-wrapper {
  width: 80rpx;
  height: 80rpx;
  border-radius: 50%;
  background: #ecfdf3;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.grid-icon {
  width: 40rpx;
  height: 40rpx;
}

.grid-text {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 8rpx;
}

.grid-title {
  font-size: 28rpx;
  font-weight: 600;
  color: #333;
  line-height: 1.4;
}

.grid-sub {
  font-size: 24rpx;
  color: #666;
  line-height: 1.4;
}
</style>
