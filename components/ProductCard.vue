<template>
  <view class="product-card" @tap="handleClick">
    <image class="product-img" :src="product.image || '/static/default-product.png'" mode="aspectFill"></image>
    <view class="product-info">
      <text class="product-name">{{ product.name || '车载冰箱' }}</text>
      <text class="product-meta">
        <text v-if="product.model">型号：{{ product.model }}</text>
        <text v-if="product.sn"> · SN：{{ product.sn }}</text>
      </text>
      <view class="product-footer">
        <view class="product-status">
          <StatusTag :status="status" />
        </view>
        <text class="product-date" v-if="product.activated_at">
          {{ formatDate(product.activated_at, 'YYYY-MM-DD') }}
        </text>
      </view>
    </view>
  </view>
</template>

<script setup>
import { computed } from 'vue'
import { formatDate } from '../common/filters.js'
import StatusTag from './StatusTag.vue'

const props = defineProps({
  product: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(['click'])

const status = computed(() => {
  if (!props.product.warranty_status) return 'unregistered'
  if (props.product.warranty_status === 'active') return 'active'
  if (props.product.warranty_status === 'expired') return 'expired'
  return 'unregistered'
})

function handleClick() {
  emit('click', props.product)
}
</script>

<style lang="scss" scoped>
.product-card {
  background: #fff;
  border-radius: 32rpx;
  padding: 32rpx;
  margin-bottom: 24rpx;
  display: flex;
  gap: 24rpx;
}

.product-img {
  width: 160rpx;
  height: 160rpx;
  border-radius: 24rpx;
  flex-shrink: 0;
}

.product-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 16rpx;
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

.product-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.product-date {
  font-size: 24rpx;
  color: #999;
}
</style>
