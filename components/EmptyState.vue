<template>
  <view class="empty-state">
    <image class="empty-icon" :src="icon" mode="aspectFit"></image>
    <text class="empty-text">{{ text }}</text>
    <view class="empty-action" v-if="showAction" @tap="handleAction">
      <text class="empty-btn">{{ actionText }}</text>
    </view>
  </view>
</template>

<script setup>
const props = defineProps({
  text: {
    type: String,
    default: '暂无数据'
  },
  icon: {
    type: String,
    default: '/static/empty.png'
  },
  showAction: {
    type: Boolean,
    default: false
  },
  actionText: {
    type: String,
    default: '去添加'
  }
})

const emit = defineEmits(['action'])

function handleAction() {
  emit('action')
}
</script>

<style lang="scss" scoped>
.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 160rpx 80rpx;
}

.empty-icon {
  width: 240rpx;
  height: 240rpx;
  opacity: 0.5;
  margin-bottom: 48rpx;
}

.empty-text {
  font-size: 28rpx;
  color: #999;
  margin-bottom: 48rpx;
}

.empty-btn {
  padding: 16rpx 48rpx;
  background: linear-gradient(135deg, #22c55e, #0ea5e9);
  color: #fff;
  border-radius: 40rpx;
  font-size: 28rpx;
}
</style>
