<template>
  <view class="container">
    <scroll-view class="scroll-view" scroll-y>
      <!-- 用户信息卡片 -->
      <view class="user-card">
        <button class="avatar-btn" open-type="chooseAvatar" @chooseavatar="handleChooseAvatar">
          <image class="avatar" :src="userStore.avatar || '/static/default-avatar.png'" mode="aspectFill"></image>
        </button>
        <view class="user-info">
          <text class="nickname">{{ userStore.nickname || '未设置' }}</text>
          <view class="phone-wrapper" v-if="userStore.phone">
            <text class="phone">{{ maskPhone(userStore.phone) }}</text>
          </view>
          <button v-else class="bind-phone-btn" open-type="getPhoneNumber" @getphonenumber="handleBindPhone">
            <text class="bind-text">点击绑定手机号</text>
          </button>
        </view>
      </view>

      <!-- 功能菜单 -->
      <view class="menu-section">
        <view class="menu-item" @tap="navigateTo('/pages/warranty/list')">
          <view class="menu-left">
            <image class="menu-icon" src="/static/icon-warranty.png" mode="aspectFit"></image>
            <text class="menu-text">我的质保</text>
          </view>
          <text class="menu-arrow">›</text>
        </view>
        <view class="menu-item" @tap="navigateTo('/pages/aftersale/list')">
          <view class="menu-left">
            <image class="menu-icon" src="/static/icon-aftersale.png" mode="aspectFit"></image>
            <text class="menu-text">我的售后</text>
          </view>
          <text class="menu-arrow">›</text>
        </view>
        <button class="menu-item contact-service" open-type="contact">
          <view class="menu-left">
            <image class="menu-icon" src="/static/icon-service.png" mode="aspectFit"></image>
            <text class="menu-text">联系客服</text>
          </view>
          <text class="menu-arrow">›</text>
        </button>
        <view class="menu-item" @tap="navigateTo('/pages/about/guide')">
          <view class="menu-left">
            <image class="menu-icon" src="/static/icon-guide.png" mode="aspectFit"></image>
            <text class="menu-text">使用指南</text>
          </view>
          <text class="menu-arrow">›</text>
        </view>
        <view class="menu-item" @tap="navigateTo('/pages/about/terms')">
          <view class="menu-left">
            <image class="menu-icon" src="/static/icon-terms.png" mode="aspectFit"></image>
            <text class="menu-text">服务条款</text>
          </view>
          <text class="menu-arrow">›</text>
        </view>
        <view class="menu-item" @tap="navigateTo('/pages/about/privacy')">
          <view class="menu-left">
            <image class="menu-icon" src="/static/icon-privacy.png" mode="aspectFit"></image>
            <text class="menu-text">隐私政策</text>
          </view>
          <text class="menu-arrow">›</text>
        </view>
      </view>

      <!-- 退出登录 -->
      <view class="logout-section">
        <button class="btn-logout" @tap="handleLogout">退出登录</button>
      </view>
    </scroll-view>
  </view>
</template>

<script setup>
import { onLoad } from '@dcloudio/uni-app'
import { maskPhone } from '../../common/filters.js'
import { getPhoneNumber } from '../../common/auth.js'
import * as authService from '../../services/authService.js'
import { useUserStore } from '../../store/user.js'

const userStore = useUserStore()

onLoad(() => {
  if (!userStore.isLoggedIn) {
    uni.reLaunch({
      url: '/pages/auth/login'
    })
  }
})

async function handleChooseAvatar(e) {
  const avatarUrl = e.detail.avatarUrl
  try {
    userStore.setUserInfo({ ...userStore.userInfo, avatar: avatarUrl })
    uni.showToast({
      title: '头像更新成功',
      icon: 'success'
    })
  } catch (error) {
    uni.showToast({
      title: error.message || '更新失败',
      icon: 'none'
    })
  }
}

async function handleBindPhone(e) {
  try {
    const phoneData = await getPhoneNumber(e)
    const res = await authService.bindPhone(phoneData.encryptedData, phoneData.iv)
    userStore.updateUserInfo({ phone: res.phone })
    uni.showToast({
      title: '绑定成功',
      icon: 'success'
    })
  } catch (error) {
    uni.showToast({
      title: error.message || '绑定失败',
      icon: 'none'
    })
  }
}

function handleLogout() {
  uni.showModal({
    title: '提示',
    content: '确定要退出登录吗？',
    success: async (res) => {
      if (res.confirm) {
        await userStore.logout()
        uni.reLaunch({
          url: '/pages/auth/login'
        })
      }
    }
  })
}

function navigateTo(url) {
  if (url.includes('warranty/list') || url.includes('aftersale/list')) {
    uni.switchTab({
      url: url
    })
  } else {
    uni.navigateTo({ url })
  }
}
</script>

<style lang="scss" scoped>
.container {
  background-color: #f5f5f5;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
}

.scroll-view {
  flex: 1;
  box-sizing: border-box;
  width: 100%;
}

.user-card {
  background: linear-gradient(135deg, #0ea5e9, #22c55e);
  padding: 64rpx 48rpx 80rpx;
  display: flex;
  align-items: center;
  gap: 32rpx;
  color: #fff;
}

.avatar-btn {
  width: 160rpx;
  height: 160rpx;
  border-radius: 50%;
  overflow: hidden;
  border: 6rpx solid rgba(255, 255, 255, 0.3);
  padding: 0;
  background: transparent;
}

.avatar {
  width: 100%;
  height: 100%;
}

.user-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 20rpx;
}

.nickname {
  font-size: 40rpx;
  font-weight: 700;
  color: #fff;
  line-height: 1.4;
}

.phone-wrapper {
  font-size: 28rpx;
  color: rgba(255, 255, 255, 0.9);
  line-height: 1.4;
}

.bind-phone-btn {
  padding: 0;
  background: transparent;
  border: none;
  text-align: left;
}

.bind-text {
  font-size: 28rpx;
  color: rgba(255, 255, 255, 0.9);
  text-decoration: underline;
}

.menu-section {
  background: #fff;
  margin: 32rpx;
  border-radius: 32rpx;
  overflow: hidden;
}

.menu-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 32rpx;
  border-bottom: 1rpx solid #f0f0f0;
  background: #fff;
  border: none;
  text-align: left;
}

.menu-item:last-child {
  border-bottom: none;
}

.menu-item.contact-service {
  width: 100%;
  padding: 32rpx;
}

.menu-left {
  display: flex;
  align-items: center;
  gap: 24rpx;
  flex: 1;
}

.menu-icon {
  width: 48rpx;
  height: 48rpx;
}

.menu-text {
  font-size: 30rpx;
  color: #333;
}

.menu-arrow {
  color: #999;
  font-size: 32rpx;
  font-weight: 300;
}

.logout-section {
  padding: 32rpx;
  margin-bottom: 32rpx;
}

.btn-logout {
  width: 100%;
  background: #fff;
  color: #ef4444;
  border-radius: 32rpx;
  padding: 32rpx;
  font-size: 30rpx;
  border: 2rpx solid #fee2e2;
}
</style>
