<template>
  <view class="container">
    <scroll-view class="scroll-view" scroll-y>
      <!-- 进度步骤 -->
      <view class="progress-steps">
        <view class="step-item completed">
          <view class="step-circle">✓</view>
          <text class="step-label">确认产品</text>
        </view>
        <view class="step-item active">
          <view class="step-circle">2</view>
          <text class="step-label">填写信息</text>
        </view>
        <view class="step-item">
          <view class="step-circle">3</view>
          <text class="step-label">完成登记</text>
        </view>
      </view>

      <!-- 产品信息 -->
      <view class="card">
        <text class="card-title">产品信息（车载冰箱）</text>
        <view class="product-info">
          <image class="product-img" :src="productInfo.image || '/static/default-product.png'" mode="aspectFill"></image>
          <view class="product-details">
            <text class="product-name">{{ productInfo.name || "车载冰箱 EcooTrunk X1" }}</text>
            <text class="product-meta">型号：{{ productInfo.model || "X1-2025" }} · SN：{{ productInfo.sn || "SN12****5678" }}</text>
          </view>
        </view>
      </view>

      <!-- 用户信息表单 -->
      <view class="card">
        <text class="card-title">用户信息</text>
        <view class="form-group">
          <text class="form-label">姓名 <text class="required">*</text></text>
          <input class="form-control" v-model="form.name" placeholder="请输入真实姓名" />
        </view>
        <view class="form-group">
          <text class="form-label">手机号 <text class="required">*</text></text>
          <view class="input-group">
            <input class="form-control" v-model="form.phone" type="number" placeholder="请输入手机号" />
            <button class="btn-sm" open-type="getPhoneNumber" @getphonenumber="handleGetPhone">一键获取</button>
          </view>
        </view>
        <view class="form-group">
          <text class="form-label">收货地区 <text class="required">*</text></text>
          <picker mode="region" @change="handleRegionChange" :value="region">
            <view class="picker-view">{{ regionText || '请选择省市区' }}</view>
          </picker>
        </view>
        <view class="form-group">
          <text class="form-label">详细地址 <text class="required">*</text></text>
          <textarea class="form-control textarea" v-model="form.address_detail" placeholder="请输入街道、门牌等详细地址"></textarea>
        </view>
        <view class="form-group">
          <text class="form-label">购买日期</text>
          <view class="date-picker">
            <text class="date-text">{{ form.purchase_date }}</text>
            <text class="date-tip">（激活日期=购买日期，默认今天，无法修改）</text>
          </view>
        </view>
      </view>

      <!-- 协议 -->
      <view class="card">
        <label class="checkbox-group">
          <checkbox :checked="agreed" @tap="agreed = !agreed" color="#22c55e" />
          <text class="checkbox-label">
            我已阅读并同意
            <text class="link" @tap.stop="navigateTo('/pages/about/terms')">《质保条款》</text>
            和
            <text class="link" @tap.stop="navigateTo('/pages/about/privacy')">《隐私政策》</text>
          </text>
        </label>
      </view>
    </scroll-view>

    <!-- 底部操作栏 -->
    <view class="bottom-bar">
      <view class="bottom-info">
        <text>预计质保至 </text>
        <text class="warranty-date">{{ warrantyEndDate }}</text>
      </view>
      <button class="btn-primary" :disabled="!canSubmit" @tap="handleSubmit">提交登记</button>
    </view>
  </view>
</template>

<script setup>
import { ref, computed } from 'vue'
import { onLoad } from '@dcloudio/uni-app'
import { formatDate } from '../../common/filters.js'
import { getPhoneNumber } from '../../common/auth.js'
import * as authService from '../../services/authService.js'
import * as warrantyService from '../../services/warrantyService.js'
import { useUserStore } from '../../store/user.js'

const userStore = useUserStore()

const productInfo = ref({})
const form = ref({
  name: '',
  phone: userStore.phone || '',
  province: '',
  city: '',
  district: '',
  address_detail: '',
  purchase_date: formatDate(new Date(), 'YYYY-MM-DD')
})
const region = ref([])
const agreed = ref(false)

const regionText = computed(() => {
  if (region.value.length === 3) {
    return region.value.join(' ')
  }
  return ''
})

const warrantyEndDate = computed(() => {
  if (form.value.purchase_date) {
    const date = new Date(form.value.purchase_date)
    date.setFullYear(date.getFullYear() + 1)
    return formatDate(date, 'YYYY-MM-DD')
  }
  return ''
})

const canSubmit = computed(() => {
  return form.value.name && 
         form.value.phone && 
         region.value.length === 3 && 
         form.value.address_detail && 
         agreed.value
})

onLoad((options) => {
  const code = options?.code || ''
  if (code) {
    loadProductInfo(code)
  }
})

async function loadProductInfo(code) {
  try {
    const result = await warrantyService.scanCode(code)
    productInfo.value = result
  } catch (error) {
    uni.showToast({
      title: error.message || '加载失败',
      icon: 'none'
    })
  }
}

async function handleGetPhone(e) {
  try {
    const phoneData = await getPhoneNumber(e)
    const res = await authService.bindPhone(phoneData.encryptedData, phoneData.iv)
    form.value.phone = res.phone
    userStore.updateUserInfo({ phone: res.phone })
  } catch (error) {
    uni.showToast({
      title: error.message || '获取手机号失败',
      icon: 'none'
    })
  }
}

function handleRegionChange(e) {
  region.value = e.detail.value
  form.value.province = e.detail.value[0]
  form.value.city = e.detail.value[1]
  form.value.district = e.detail.value[2]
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
      code: productInfo.value.code,
      name: form.value.name,
      phone: form.value.phone,
      province: form.value.province,
      city: form.value.city,
      district: form.value.district,
      address_detail: form.value.address_detail,
      purchase_date: form.value.purchase_date
    }
    
    const result = await warrantyService.register(data)
    
    uni.hideLoading()
    uni.showToast({
      title: '登记成功',
      icon: 'success'
    })
    
    setTimeout(() => {
      uni.redirectTo({
        url: `/pages/warranty/detail?id=${result.id}`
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

function navigateTo(url) {
  uni.navigateTo({ url })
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

.progress-steps {
  background: #fff;
  border-radius: 32rpx;
  padding: 40rpx 32rpx;
  margin-bottom: 32rpx;
  display: flex;
  justify-content: space-between;
}

.step-item {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  position: relative;
}

.step-circle {
  width: 64rpx;
  height: 64rpx;
  border-radius: 50%;
  background: #e5e7eb;
  color: #999;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 28rpx;
  font-weight: 600;
  margin-bottom: 16rpx;
}

.step-item.active .step-circle {
  background: #22c55e;
  color: #fff;
}

.step-item.completed .step-circle {
  background: #22c55e;
  color: #fff;
}

.step-label {
  font-size: 24rpx;
  color: #666;
}

.step-item.active .step-label {
  color: #22c55e;
  font-weight: 500;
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

.product-info {
  display: flex;
  gap: 24rpx;
  padding: 32rpx;
  background: #f9fafb;
  border-radius: 24rpx;
}

.product-img {
  width: 128rpx;
  height: 128rpx;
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

.form-group {
  margin-bottom: 32rpx;
}

.form-label {
  display: block;
  font-size: 28rpx;
  color: #333;
  margin-bottom: 16rpx;
}

.required {
  color: #ef4444;
}

.form-control {
  width: 100%;
  height: 88rpx;
  border: 2rpx solid #e5e7eb;
  border-radius: 16rpx;
  padding: 0 32rpx;
  font-size: 28rpx;
  color: #333;
  background: #fff;
  box-sizing: border-box;
  max-width: 100%;
}

.textarea {
  min-height: 160rpx;
  padding: 24rpx 32rpx;
}

.input-group {
  display: flex;
  gap: 16rpx;
}

.input-group .form-control {
  flex: 1;
}

.btn-sm {
  height: 88rpx;
  padding: 0 32rpx;
  border-radius: 16rpx;
  border: 2rpx solid #e5e7eb;
  background: #fff;
  color: #0ea5e9;
  font-size: 26rpx;
  white-space: nowrap;
  line-height: 88rpx;
}

.picker-view {
  height: 88rpx;
  line-height: 88rpx;
  border: 2rpx solid #e5e7eb;
  border-radius: 16rpx;
  padding: 0 32rpx;
  font-size: 28rpx;
  color: #333;
  box-sizing: border-box;
  width: 100%;
  max-width: 100%;
}

.date-picker {
  display: flex;
  flex-direction: column;
  gap: 12rpx;
}

.date-text {
  font-size: 28rpx;
  color: #333;
}

.date-tip {
  font-size: 24rpx;
  color: #999;
}

.checkbox-group {
  display: flex;
  align-items: flex-start;
  gap: 20rpx;
}

.checkbox-label {
  font-size: 26rpx;
  color: #666;
  line-height: 1.6;
}

.link {
  color: #0ea5e9;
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
}

.warranty-date {
  color: #22c55e;
  font-weight: 600;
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

