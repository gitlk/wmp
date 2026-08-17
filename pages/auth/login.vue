<template>
  <view class="container">
    <view class="login-content">
      <image class="logo" src="/static/logo.png" mode="aspectFit"></image>
      <text class="title">欢迎使用质保码小程序</text>
      <text class="subtitle">请授权登录以使用完整功能</text>
      
      <button class="btn-login" open-type="getUserInfo" @getuserinfo="handleGetUserInfo">
        <text class="btn-text">微信快速登录</text>
      </button>
      
      <view class="agreement">
        <checkbox-group @change="handleAgreementChange">
          <label class="agreement-item">
            <checkbox :checked="agreed" color="#22c55e" style="transform: scale(0.8);" />
            <text class="agreement-text">
              我已阅读并同意
              <text class="link" @tap.stop="navigateTo('/pages/about/terms')">《用户协议》</text>
              和
              <text class="link" @tap.stop="navigateTo('/pages/about/privacy')">《隐私政策》</text>
            </text>
          </label>
        </checkbox-group>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref } from 'vue'
import { onLoad } from '@dcloudio/uni-app'
import { wxLogin } from '../../common/auth.js'
import * as authService from '../../services/authService.js'
import { useUserStore } from '../../store/user.js'

const userStore = useUserStore()
const agreed = ref(false)

onLoad(() => {
  // 如果已登录，跳转到首页
  if (userStore.isLoggedIn) {
    uni.switchTab({
      url: '/pages/index/index'
    })
  }
})

function handleGetUserInfo(e) {
  if (!agreed.value) {
    uni.showToast({
      title: '请先同意用户协议',
      icon: 'none'
    })
    return
  }
  
  if (e.detail.errMsg === 'getUserInfo:ok') {
    doLogin(e.detail.userInfo)
  } else {
    uni.showToast({
      title: '需要授权才能使用',
      icon: 'none'
    })
  }
}

async function doLogin(userInfo) {
  try {
    uni.showLoading({ title: '登录中...' })
    
    // 获取 code
    const code = await wxLogin()
    
    // 调用登录接口
    const res = await authService.wxLogin(code)
    
    // 保存 token 和用户信息
    userStore.login(res.access_token, {
      nickname: userInfo.nickName,
      avatar: userInfo.avatarUrl
    })
    
    uni.hideLoading()
    uni.showToast({
      title: '登录成功',
      icon: 'success'
    })
    
    // 跳转到首页
    setTimeout(() => {
      uni.switchTab({
        url: '/pages/index/index'
      })
    }, 1500)
  } catch (error) {
    uni.hideLoading()
    uni.showToast({
      title: error.message || '登录失败',
      icon: 'none'
    })
  }
}

function handleAgreementChange(e) {
  agreed.value = e.detail.value.length > 0
}

function navigateTo(url) {
  uni.navigateTo({ url })
}
</script>

<style lang="scss" scoped>
.container {
  background: linear-gradient(135deg, #0ea5e9, #22c55e);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 48rpx 32rpx;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
}

.login-content {
  background: #fff;
  border-radius: 32rpx;
  padding:64rpx 32rpx;
  width: 100%;
  margin-top: -100rpx;
  max-width: 700rpx;
  text-align: center;
}

.logo {
  width: 160rpx;
  height: 160rpx;
  margin: 0 auto 48rpx;
}

.title {
  display: block;
  font-size: 40rpx;
  font-weight: 700;
  color: #333;
  margin-bottom: 16rpx;
  line-height: 1.4;
}

.subtitle {
  display: block;
  font-size: 28rpx;
  color: #666;
  margin-bottom: 64rpx;
  line-height: 1.4;
}

.btn-login {
  width: 100%;
  background: linear-gradient(135deg, #22c55e, #0ea5e9);
  color: #fff;
  border-radius: 32rpx;
  font-size: 32rpx;
  font-weight: 600;
  border: none;
  margin-bottom: 48rpx;
}

.btn-text {
  color: #fff;
}

.agreement {
  font-size: 24rpx;
  color: #666;
}

.agreement-item {
  display: flex;
  align-items:center;
  gap: 10rpx;
  justify-content: center;
}

.agreement-text {
  line-height: 1.6;
}

.link {
  color: #0ea5e9;
}
</style>
