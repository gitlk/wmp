<template>
  <view class="container">
    <scroll-view class="scroll-view" scroll-y>
      <view class="card">
        <view class="product-info">
          <image class="product-img" :src="productInfo.image || '/static/default-product.png'" mode="aspectFill"></image>
          <view class="product-details">
            <text class="product-name">{{ productInfo.name || '车载冰箱 EcooTrunk X1' }}</text>
            <text class="product-meta">型号：{{ productInfo.model || 'X1-2025' }} · SN：{{ productInfo.sn || 'SN12****5678' }}</text>
          </view>
        </view>

        <view class="info-section">
          <text class="section-title">防伪信息</text>
          <view class="info-row">
            <text class="info-label">二维码性质</text>
            <text class="info-value">{{ productInfo.is_registered ? '已登记' : '一次性绑定，未登记' }}</text>
          </view>
          <view class="info-row">
            <text class="info-label">状态</text>
            <text class="info-value">{{ productInfo.is_registered ? '已绑定本账号' : '可立即绑定本账号' }}</text>
          </view>
        </view>

        <button v-if="!productInfo.is_registered" class="action-btn" @tap="handleRegister">立即登记质保</button>
        <button v-else class="action-btn" @tap="handleViewDetail">查看质保详情</button>
      </view>
    </scroll-view>
  </view>
</template>

<script setup>
import { ref } from 'vue'
import { onLoad } from '@dcloudio/uni-app'
import * as warrantyService from '../../services/warrantyService.js'

const productInfo = ref({
  code: '',
  name: '',
  model: '',
  sn: '',
  image: '',
  is_registered: false
})

onLoad((options) => {
  const code = options?.code || ''
  if (code) {
    loadVerifyResult(code)
  }
})

async function loadVerifyResult(code) {
  try {
    uni.showLoading({ title: '查询中...' })
    const result = await warrantyService.scanCode(code)
    productInfo.value = {
      ...result,
      code: code
    }
  } catch (error) {
    uni.showToast({
      title: error.message || '查询失败',
      icon: 'none'
    })
  } finally {
    uni.hideLoading()
  }
}

function handleRegister() {
  uni.navigateTo({
    url: `/pages/warranty/register?code=${productInfo.value.code}`
  })
}

function handleViewDetail() {
  if (productInfo.value.warranty_id) {
    uni.navigateTo({
      url: `/pages/warranty/detail?id=${productInfo.value.warranty_id}`
    })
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
  padding: 32rpx;
  box-sizing: border-box;
}

.card {
  background: #fff;
  border-radius: 32rpx;
  padding: 40rpx 32rpx;
  box-sizing: border-box;
  width: 100%;
}

.product-info {
  display: flex;
  gap: 24rpx;
  margin-bottom: 40rpx;
}

.product-img {
  width: 160rpx;
  height: 160rpx;
  border-radius: 24rpx;
  flex-shrink: 0;
}

.product-details {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 12rpx;
}

.product-name {
  font-size: 32rpx;
  font-weight: 700;
  color: #333;
  line-height: 1.4;
}

.product-meta {
  font-size: 26rpx;
  color: #666;
  line-height: 1.4;
}

.info-section {
  margin-top: 40rpx;
  padding-top: 40rpx;
  border-top: 1rpx solid #f0f0f0;
}

.section-title {
  display: block;
  font-size: 30rpx;
  font-weight: 600;
  color: #333;
  margin-bottom: 32rpx;
}

.info-row {
  display: flex;
  justify-content: space-between;
  padding: 20rpx 0;
  font-size: 28rpx;
}

.info-label {
  color: #666;
}

.info-value {
  color: #333;
  font-weight: 500;
}

.action-btn {
  width: 100%;
  max-width: 100%;
  background: linear-gradient(135deg, #22c55e, #0ea5e9);
  color: #fff;
  border-radius: 32rpx;
  padding: 32rpx;
  font-size: 32rpx;
  font-weight: 600;
  border: none;
  margin-top: 40rpx;
  box-sizing: border-box;
}
</style>
