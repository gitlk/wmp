<template>
  <view class="status-tag" :class="statusClass">
    <text class="status-text">{{ statusText }}</text>
  </view>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  status: {
    type: String,
    default: 'unregistered' // unregistered, active, expired
  }
})

const statusClass = computed(() => {
  return `status-${props.status}`
})

const statusText = computed(() => {
  const map = {
    unregistered: '未登记',
    active: '质保中',
    expired: '已过期'
  }
  return map[props.status] || '未知'
})
</script>

<style lang="scss" scoped>
.status-tag {
  display: inline-flex;
  align-items: center;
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
</style>
