<template>
  <view class="container">

      <!-- 关联产品 -->
      <view class="card">
        <text class="card-title">关联产品 <text class="required">*</text></text>
        <view class="product-select" @tap="handleSelectProduct">
          <image class="product-img" :src="selectedProduct.image || '/static/default-product.png'" mode="aspectFill"></image>
          <view class="product-info">
            <text class="product-name">{{ selectedProduct.name || '请选择产品' }}</text>
            <text class="product-meta" v-if="selectedProduct.warranty_status">
              质保中 · 到期：{{ formatDate(selectedProduct.expires_at) }}
            </text>
          </view>
          <Icon name="chevron-right" size="32" color="#999" />
        </view>
      </view>

      <!-- 问题类型 -->
      <view class="card">
        <text class="card-title">问题类型 <text class="required">*</text></text>
        <view class="type-options">
          <view 
            class="type-chip" 
            :class="{ active: form.type === item.value }"
            v-for="item in typeOptions"
            :key="item.value"
            @tap="form.type = item.value"
          >
            <text class="chip-text">{{ item.label }}</text>
          </view>
        </view>
      </view>

      <!-- 问题描述 -->
      <view class="card">
        <text class="card-title">问题描述 <text class="required">*</text></text>
        <textarea 
          class="form-control textarea" 
          v-model="form.description" 
          placeholder="请详细描述您遇到的问题，包括发生时间、频率、具体表现等，以便我们更快地为您处理..."
        ></textarea>
        <UploadImages v-model="form.images" :max-count="3" />
      </view>

      <!-- 联系方式 -->
      <view class="card">
        <text class="card-title">联系方式</text>
        <view class="contact-info">
          <view class="contact-row">
            <text class="contact-label">姓名</text>
            <text class="contact-value">{{ userStore.userInfo?.name || '未设置' }}</text>
          </view>
          <view class="contact-row">
            <text class="contact-label">手机号</text>
            <text class="contact-value">{{ maskPhone(userStore.phone) || '未设置' }}</text>
          </view>
          <text class="contact-tip">联系方式将用于客服与您沟通，如需修改请前往「我的」页面</text>
        </view>
      </view>
  

    <!-- 底部操作栏 -->
    <view class="bottom-bar">
      <view class="bottom-info">
        <text class="info-icon">ℹ️</text>
        <text>提交后 48 小时内处理</text>
      </view>
      <button class="btn-primary" :disabled="!canSubmit" @tap="handleSubmit">提交工单</button>
    </view>
  </view>
</template>

<script setup>
import { ref, computed } from 'vue'
import { onLoad } from '@dcloudio/uni-app'
import Icon from '@/components/Icon.vue'
import { formatDate, maskPhone } from '../../common/filters.js'
import * as warrantyService from '../../services/warrantyService.js'
import * as afterSaleService from '../../services/afterSaleService.js'
import { useUserStore } from '../../store/user.js'
import UploadImages from '../../components/UploadImages.vue'

const userStore = useUserStore()

const selectedProduct = ref({})
const form = ref({
  warranty_id: '',
  type: '',
  description: '',
  images: []
})

const typeOptions = [
  { label: '质量问题', value: 'quality' },
  { label: '噪音问题', value: 'noise' },
  { label: '电源问题', value: 'power' },
  { label: '显示异常', value: 'display' },
  { label: '其他问题', value: 'other' }
]

const canSubmit = computed(() => {
  return form.value.warranty_id && 
         form.value.type && 
         form.value.description.trim()
})

onLoad((options) => {
  const warranty_id = options?.warranty_id || ''
  if (warranty_id) {
    loadProduct(warranty_id)
  }
})

async function loadProduct(id) {
  try {
    const res = await warrantyService.getDetail(id)
    selectedProduct.value = res
    form.value.warranty_id = id
  } catch (error) {
    uni.showToast({
      title: error.message || '加载失败',
      icon: 'none'
    })
  }
}

function handleSelectProduct() {
  uni.navigateTo({
    url: '/pages/warranty/list?select=true'
  })
}

async function handleSubmit() {
  if (!canSubmit.value) {
    uni.showToast({
      title: '请完善必填信息',
      icon: 'none'
    })
    return
  }
  
  try {
    uni.showLoading({ title: '提交中...' })
    
    const data = {
      warranty_id: form.value.warranty_id,
      type: form.value.type,
      description: form.value.description,
      images: form.value.images
    }
    
    const result = await afterSaleService.createTicket(data)
    
    uni.hideLoading()
    uni.showToast({
      title: '提交成功',
      icon: 'success'
    })
    
    setTimeout(() => {
      uni.redirectTo({
        url: `/pages/aftersale/detail?id=${result.id}`
      })
    }, 1500)
  } catch (error) {
    uni.hideLoading()
    uni.showToast({
      title: error.message || '提交失败',
      icon: 'none'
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
  width: 100%;
}

.card {
  background: #fff;
  border-radius: 32rpx;
  padding: 40rpx 32rpx;
  margin-bottom: 32rpx;
  box-sizing: border-box;
  width: 100%;
}

.card-title {
  display: block;
  font-size: 32rpx;
  font-weight: 600;
  color: #333;
  margin-bottom: 32rpx;
}

.required {
  color: #ef4444;
}

.product-select {
  display: flex;
  align-items: center;
  gap: 24rpx;
  padding: 32rpx;
  background: #f9fafb;
  border-radius: 24rpx;
}

.product-img {
  width: 112rpx;
  height: 112rpx;
  border-radius: 24rpx;
  flex-shrink: 0;
}

.product-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 12rpx;
}

.product-name {
  font-size: 30rpx;
  font-weight: 600;
  color: #333;
  line-height: 1.4;
}

.product-meta {
  font-size: 26rpx;
  color: #666;
  line-height: 1.4;
}

.select-arrow {
  color: #999;
  font-size: 32rpx;
  font-weight: 300;
}

.type-options {
  display: flex;
  flex-wrap: wrap;
  gap: 16rpx;
}

.type-chip {
  padding: 20rpx 32rpx;
  border-radius: 40rpx;
  border: 2rpx solid #e5e7eb;
  background: #fff;
}

.type-chip.active {
  background: #22c55e;
  border-color: #22c55e;
}

.chip-text {
  font-size: 28rpx;
  color: #666;
}

.type-chip.active .chip-text {
  color: #fff;
}

.form-control {
  width: 100%;
  max-width: 100%;
  border: 2rpx solid #e5e7eb;
  border-radius: 16rpx;
  padding: 24rpx 32rpx;
  font-size: 28rpx;
  color: #333;
  background: #fff;
  box-sizing: border-box;
}

.textarea {
  min-height: 280rpx;
}

.contact-info {
  padding: 32rpx;
  background: #f9fafb;
  border-radius: 24rpx;
}

.contact-row {
  display: flex;
  justify-content: space-between;
  padding: 20rpx 0;
  font-size: 28rpx;
}

.contact-label {
  color: #666;
}

.contact-value {
  color: #333;
  font-weight: 500;
}

.contact-tip {
  display: block;
  font-size: 24rpx;
  color: #999;
  margin-top: 24rpx;
  line-height: 1.6;
}

.bottom-bar {
  background: #fff;
  border-top: 1rpx solid #f0f0f0;
  padding: 24rpx 32rpx;
  padding-bottom: calc(24rpx + env(safe-area-inset-bottom));
  display: flex;
  align-items: center;
  justify-content: space-between;
  box-sizing: border-box;
  width: 100%;
}

.bottom-info {
  flex: 1;
  font-size: 26rpx;
  color: #666;
  display: flex;
  align-items: center;
  gap: 8rpx;
}

.info-icon {
  font-size: 28rpx;
}

.btn-primary {
  height: 88rpx;
  padding: 0 64rpx;
  border-radius: 32rpx;
  background: linear-gradient(135deg, #22c55e, #0ea5e9);
  color: #fff;
  border: none;
  font-size: 30rpx;
  font-weight: 600;
  line-height: 88rpx;
}

.btn-primary[disabled] {
  opacity: 0.5;
}
</style>
