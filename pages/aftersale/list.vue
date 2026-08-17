<template>
  <view class="container">
    <!-- 状态筛选 -->
    <view class="filter-bar">
      <view 
        class="filter-chip" 
        :class="{ active: currentFilter === 'all' }"
        @tap="handleFilter('all')"
      >
        <text class="chip-text">全部</text>
      </view>
      <view 
        class="filter-chip" 
        :class="{ active: currentFilter === 'pending' }"
        @tap="handleFilter('pending')"
      >
        <text class="chip-text">待处理</text>
      </view>
      <view 
        class="filter-chip" 
        :class="{ active: currentFilter === 'processing' }"
        @tap="handleFilter('processing')"
      >
        <text class="chip-text">处理中</text>
      </view>
      <view 
        class="filter-chip" 
        :class="{ active: currentFilter === 'done' }"
        @tap="handleFilter('done')"
      >
        <text class="chip-text">已完成</text>
      </view>
    </view>

    <!-- 工单列表 -->
    <scroll-view 
      class="scroll-view" 
      scroll-y 
      refresher-enabled 
      :refresher-triggered="refreshing"
      @refresherrefresh="onRefresh"
      @scrolltolower="onLoadMore"
    >
      <view v-if="list.length > 0">
        <view 
          class="ticket-card" 
          v-for="item in list" 
          :key="item.id"
          @tap="handleCardClick(item)"
        >
          <view class="ticket-header">
            <text class="ticket-title">{{ item.title }}</text>
            <view class="status-badge" :class="getStatusClass(item.status)">
              <text class="badge-text">{{ getStatusText(item.status) }}</text>
            </view>
          </view>
          <text class="ticket-meta">关联产品：{{ item.product_name }}</text>
          <view class="ticket-footer">
            <text class="ticket-time">提交时间：{{ formatDateTime(item.created_at) }}</text>
            <text class="ticket-no">工单号：{{ item.ticket_no }}</text>
          </view>
        </view>
      </view>
      <view v-else class="empty-state">
        <text class="empty-text">暂无工单</text>
      </view>
    </scroll-view>

    <!-- 新建工单按钮 -->
    <view class="fab" @tap="handleCreate">
      <text class="fab-icon">+</text>
    </view>
  </view>
</template>

<script setup>
import { ref } from 'vue'
import { onLoad, onPullDownRefresh } from '@dcloudio/uni-app'
import { formatDateTime } from '../../common/filters.js'
import * as afterSaleService from '../../services/afterSaleService.js'

const currentFilter = ref('all')
const list = ref([])
const loading = ref(false)
const refreshing = ref(false)
const page = ref(1)
const pageSize = 20

onLoad(() => {
  loadList()
})

onPullDownRefresh(() => {
  onRefresh()
})

function handleFilter(status) {
  currentFilter.value = status
  loadList(true)
}

function onRefresh() {
  refreshing.value = true
  loadList(true)
  setTimeout(() => {
    refreshing.value = false
    uni.stopPullDownRefresh()
  }, 1000)
}

async function loadList(reset = false) {
  if (loading.value) return
  
  if (reset) {
    page.value = 1
    list.value = []
  }
  
  try {
    loading.value = true
    const params = {
      page: page.value,
      page_size: pageSize
    }
    if (currentFilter.value !== 'all') {
      params.status = currentFilter.value
    }
    
    const res = await afterSaleService.getTicketList(params)
    
    if (reset) {
      list.value = res.list || []
    } else {
      list.value.push(...(res.list || []))
    }
    
    if (res.list && res.list.length >= pageSize) {
      page.value++
    }
  } catch (error) {
    uni.showToast({
      title: error.message || '加载失败',
      icon: 'none'
    })
  } finally {
    loading.value = false
  }
}

function onLoadMore() {
  loadList()
}

function handleCardClick(item) {
  uni.navigateTo({
    url: `/pages/aftersale/detail?id=${item.id}`
  })
}

function handleCreate() {
  uni.navigateTo({
    url: '/pages/aftersale/create'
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

.filter-bar {
  display: flex;
  gap: 16rpx;
  padding: 32rpx;
  background: #fff;
  border-bottom: 1rpx solid #f0f0f0;
}

.filter-chip {
  padding: 12rpx 24rpx;
  border-radius: 40rpx;
  border: 2rpx solid #e5e7eb;
  background: #fff;
}

.filter-chip.active {
  background: #16a34a;
  border-color: #16a34a;
}

.chip-text {
  font-size: 26rpx;
  color: #666;
}

.filter-chip.active .chip-text {
  color: #fff;
}

.scroll-view {
  flex: 1;
  box-sizing: border-box;
  width: 100%;
}

.ticket-card {
  background: #fff;
  border-radius: 32rpx;
  padding: 32rpx;
  margin: 32rpx;
  margin-bottom: 0;
  box-sizing: border-box;
  width: calc(100% - 64rpx);
}

.ticket-card:last-child {
  margin-bottom: 32rpx;
}

.ticket-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 16rpx;
  margin-bottom: 20rpx;
}

.ticket-title {
  flex: 1;
  font-size: 30rpx;
  font-weight: 600;
  color: #333;
  line-height: 1.4;
}

.status-badge {
  padding: 6rpx 20rpx;
  border-radius: 40rpx;
  font-size: 24rpx;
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
  background: #dcfce7;
  color: #166534;
}

.badge-text {
  font-size: 24rpx;
}

.ticket-meta {
  font-size: 26rpx;
  color: #666;
  margin-bottom: 20rpx;
  line-height: 1.4;
}

.ticket-footer {
  display: flex;
  justify-content: space-between;
  font-size: 24rpx;
  color: #999;
  line-height: 1.4;
}

.empty-state {
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 200rpx 0;
}

.empty-text {
  font-size: 28rpx;
  color: #999;
}

.fab {
  position: fixed;
  right: 48rpx;
  bottom: 160rpx;
  width: 112rpx;
  height: 112rpx;
  border-radius: 50%;
  background: linear-gradient(135deg, #22c55e, #0ea5e9);
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 8rpx 24rpx rgba(34, 197, 94, 0.4);
  z-index: 100;
}

.fab-icon {
  font-size: 56rpx;
  color: #fff;
  font-weight: 300;
  line-height: 1;
}
</style>
