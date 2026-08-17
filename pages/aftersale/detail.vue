<template>
  <view class="container">
    <scroll-view class="scroll-view" scroll-y>
      <view class="card">
        <view class="ticket-header">
          <view class="ticket-info">
            <text class="ticket-title">{{ detail.title }}</text>
            <text class="ticket-meta">工单号：{{ detail.ticket_no }}</text>
          </view>
          <view class="status-chip" :class="getStatusClass(detail.status)">
            <text class="chip-text">{{ getStatusText(detail.status) }}</text>
          </view>
        </view>

        <view class="info-section">
          <text class="section-title">关联信息</text>
          <view class="info-row">
            <text class="info-label">关联产品</text>
            <text class="info-value">{{ detail.product_name }}</text>
          </view>
          <view class="info-row">
            <text class="info-label">质保状态</text>
            <text class="info-value">{{ detail.warranty_status === 'active' ? '质保中' : '已过期' }}</text>
          </view>
          <view class="info-row">
            <text class="info-label">创建时间</text>
            <text class="info-value">{{ formatDateTime(detail.created_at) }}</text>
          </view>
        </view>

        <view class="info-section">
          <text class="section-title">问题描述</text>
          <view class="description-box">{{ detail.description }}</view>
          <view class="image-grid" v-if="detail.images && detail.images.length > 0">
            <image 
              class="image-item" 
              v-for="(img, index) in detail.images" 
              :key="index"
              :src="img" 
              mode="aspectFill"
              @tap="handlePreviewImage(index)"
            />
          </view>
        </view>
      </view>

      <!-- 处理记录 -->
      <view class="card">
        <text class="section-title">处理记录</text>
        <view class="timeline">
          <view 
            class="timeline-item" 
            :class="{ user: item.is_user }"
            v-for="(item, index) in replies" 
            :key="index"
          >
            <view class="timeline-dot">
              <Icon :name="item.is_user ? 'user' : 'headset'" size="24" color="#fff" />
            </view>
            <view class="timeline-content">
              <view class="timeline-header">
                <text class="timeline-author">{{ item.is_user ? '我' : item.author }}</text>
                <text class="timeline-time">{{ formatDateTime(item.created_at) }}</text>
              </view>
              <text class="timeline-text">{{ item.content }}</text>
            </view>
          </view>
        </view>
      </view>
    </scroll-view>

    <!-- 回复输入栏 -->
    <view class="input-bar">
      <view class="input-wrapper">
        <textarea 
          class="input-textarea" 
          v-model="replyContent" 
          placeholder="输入回复内容..."
          :auto-height="true"
        ></textarea>
      </view>
      <button class="send-btn" @tap="handleReply">
        <Icon name="paper-plane" size="32" color="#fff" />
      </button>
    </view>
  </view>
</template>

<script setup>
import { ref } from 'vue'
import { onLoad } from '@dcloudio/uni-app'
import Icon from '@/components/Icon.vue'
import { formatDateTime } from '../../common/filters.js'
import * as afterSaleService from '../../services/afterSaleService.js'

const detail = ref({})
const replies = ref([])
const replyContent = ref('')

onLoad((options) => {
  const id = options?.id || ''
  if (id) {
    loadDetail(id)
  }
})

async function loadDetail(id) {
  try {
    uni.showLoading({ title: '加载中...' })
    const res = await afterSaleService.getTicketDetail(id)
    detail.value = res
    replies.value = res.replies || []
  } catch (error) {
    uni.showToast({
      title: error.message || '加载失败',
      icon: 'none'
    })
  } finally {
    uni.hideLoading()
  }
}

async function handleReply() {
  if (!replyContent.value.trim()) {
    uni.showToast({
      title: '请输入回复内容',
      icon: 'none'
    })
    return
  }
  
  try {
    uni.showLoading({ title: '发送中...' })
    await afterSaleService.replyTicket(detail.value.id, replyContent.value)
    
    replyContent.value = ''
    uni.hideLoading()
    uni.showToast({
      title: '发送成功',
      icon: 'success'
    })
    
    // 重新加载详情
    loadDetail(detail.value.id)
  } catch (error) {
    uni.hideLoading()
    uni.showToast({
      title: error.message || '发送失败',
      icon: 'none'
    })
  }
}

function handlePreviewImage(index) {
  uni.previewImage({
    urls: detail.value.images,
    current: index
  })
}

function getStatusClass(status) {
  const map = {
    pending: 'status-pending',
    processing: 'status-processing',
    done: 'status-done'
  }
  return map[status] || ''
}

function getStatusText(status) {
  const map = {
    pending: '待处理',
    processing: '处理中',
    done: '已完成'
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

.ticket-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 40rpx;
}

.ticket-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 12rpx;
}

.ticket-title {
  font-size: 32rpx;
  font-weight: 700;
  color: #333;
  line-height: 1.4;
}

.ticket-meta {
  font-size: 26rpx;
  color: #666;
  line-height: 1.4;
}

.status-chip {
  padding: 8rpx 24rpx;
  border-radius: 40rpx;
  font-size: 24rpx;
  font-weight: 600;
  flex-shrink: 0;
}

.status-pending {
  background: #fef3c7;
  color: #92400e;
}

.status-processing {
  background: #dbeafe;
  color: #1d4ed8;
}

.status-done {
  background: #d1fae5;
  color: #059669;
}

.chip-text {
  font-size: 24rpx;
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

.description-box {
  background: #f9fafb;
  border-radius: 24rpx;
  padding: 32rpx;
  font-size: 28rpx;
  color: #333;
  line-height: 1.6;
  margin-top: 24rpx;
}

.image-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16rpx;
  margin-top: 24rpx;
}

.image-item {
  width: 100%;
  aspect-ratio: 1;
  border-radius: 16rpx;
}

.timeline {
  margin-top: 32rpx;
}

.timeline-item {
  display: flex;
  gap: 24rpx;
  margin-bottom: 32rpx;
}

.timeline-dot {
  width: 56rpx;
  height: 56rpx;
  border-radius: 50%;
  background: #22c55e;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.timeline-item.user .timeline-dot {
  background: #0ea5e9;
}

.dot-text {
  font-size: 24rpx;
  color: #fff;
  font-weight: 600;
}

.timeline-content {
  flex: 1;
  background: #f9fafb;
  border-radius: 24rpx;
  padding: 24rpx 32rpx;
}

.timeline-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16rpx;
}

.timeline-author {
  font-size: 28rpx;
  font-weight: 600;
  color: #333;
}

.timeline-time {
  font-size: 24rpx;
  color: #999;
}

.timeline-text {
  font-size: 28rpx;
  color: #333;
  line-height: 1.6;
}

.input-bar {
  background: #fff;
  border-top: 1rpx solid #f0f0f0;
  padding: 24rpx 32rpx;
  padding-bottom: calc(24rpx + env(safe-area-inset-bottom));
  display: flex;
  gap: 16rpx;
  align-items: flex-end;
  box-sizing: border-box;
  width: 100%;
}

.input-wrapper {
  flex: 1;
  border: 2rpx solid #e5e7eb;
  border-radius: 40rpx;
  padding: 20rpx 32rpx;
  background: #f9fafb;
  box-sizing: border-box;
  min-width: 0;
}

.input-textarea {
  width: 100%;
  font-size: 28rpx;
  color: #333;
  min-height: 72rpx;
  max-height: 240rpx;
}

.send-btn {
  height: 72rpx;
  padding: 0 40rpx;
  border-radius: 40rpx;
  background: linear-gradient(135deg, #22c55e, #0ea5e9);
  color: #fff;
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.send-text {
  font-size: 28rpx;
  color: #fff;
}
</style>
