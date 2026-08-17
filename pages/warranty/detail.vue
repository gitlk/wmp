<template>
  <view class="container">
    <scroll-view class="scroll-view" scroll-y>
      <view class="card">
        <view class="product-info">
          <image class="product-img" :src="detail.image || '/static/default-product.png'" mode="aspectFill"></image>
          <view class="product-details">
            <text class="product-name">{{ detail.name || "车载冰箱 EcooTrunk X1" }}</text>
            <text class="product-meta">型号：{{ detail.model }} · SN：{{ detail.sn }}</text>
          </view>
        </view>

        <view class="info-section">
          <text class="section-title">质保信息</text>
          <view class="info-row">
            <text class="info-label">质保状态</text>
            <view class="status-tag" :class="getStatusClass(detail.warranty_status)">
              <text class="status-text">{{ getStatusText(detail.warranty_status) }}</text>
            </view>
          </view>
          <view class="info-row">
            <text class="info-label">激活日期</text>
            <text class="info-value">{{ formatDate(detail.activated_at) }}</text>
          </view>
          <view class="info-row">
            <text class="info-label">到期日期</text>
            <text class="info-value">{{ formatDate(detail.expires_at) }}</text>
          </view>
          <view class="info-row">
            <text class="info-label">剩余天数</text>
            <text class="info-value highlight">{{ getRemainingDays(detail.expires_at) }} 天</text>
          </view>
        </view>

        <view class="info-section">
          <text class="section-title">用户信息</text>
          <view class="info-row">
            <text class="info-label">登记人</text>
            <text class="info-value">{{ maskName(detail.user_name) }}</text>
          </view>
          <view class="info-row">
            <text class="info-label">联系电话</text>
            <text class="info-value">{{ maskPhone(detail.user_phone) }}</text>
          </view>
          <view class="info-row">
            <text class="info-label">收货地址</text>
            <text class="info-value">{{ detail.address }}</text>
          </view>
        </view>
      </view>

      <button class="action-btn" @tap="handleAfterSale">我要售后</button>
    </scroll-view>
  </view>
</template>

<script setup>
import { ref } from 'vue'
import { onLoad } from '@dcloudio/uni-app'
import { formatDate, getRemainingDays, maskName, maskPhone } from '../../common/filters.js'
import * as warrantyService from '../../services/warrantyService.js'

const detail = ref({})

onLoad((options) => {
  const id = options?.id || ''
  if (id) {
    loadDetail(id)
  }
})

async function loadDetail(id) {
  try {
    uni.showLoading({ title: '加载中...' })
    const res = await warrantyService.getDetail(id)
    detail.value = res
  } catch (error) {
    uni.showToast({
      title: error.message || '加载失败',
      icon: 'none'
    })
  } finally {
    uni.hideLoading()
  }
}

function handleAfterSale() {
  uni.navigateTo({
    url: `/pages/aftersale/create?warranty_id=${detail.value.id}`
  })
}

function getStatusClass(status) {
  if (status === 'active') return 'status-active'
  if (status === 'expired') return 'status-expired'
  return 'status-unregistered'
}

function getStatusText(status) {
  const map = {
    active: '质保中',
    expired: '已过期',
    unregistered: '未登记'
  }
  return map[status] || '未知'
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
  margin-bottom: 32rpx;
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
  align-items: center;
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

.info-value.highlight {
  color: #22c55e;
  font-weight: 600;
}

.status-tag {
  padding: 6rpx 20rpx;
  border-radius: 40rpx;
  font-size: 24rpx;
}

.status-unregistered {
  background: #f5f5f5;
  color: #666;
}

.status-active {
  background: #dcfce7;
  color: #166534;
}

.status-expired {
  background: #fee2e2;
  color: #991b1b;
}

.status-text {
  font-size: 24rpx;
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
  box-sizing: border-box;
}
</style>

