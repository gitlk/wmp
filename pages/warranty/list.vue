<template>
  <view class="container">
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
          class="warranty-card" 
          v-for="item in list" 
          :key="item.id"
          @tap="handleCardClick(item)"
        >
          <image class="product-img" :src="item.image || '/static/default-product.png'" mode="aspectFill"></image>
          <view class="product-info">
            <view class="product-header">
              <text class="product-name">{{ item.name || '车载冰箱 EcooTrunk X1' }}</text>
              <view class="status-tag" :class="getStatusClass(item.warranty_status)">
                <text class="status-text">{{ getStatusText(item.warranty_status) }}</text>
              </view>
            </view>
            <text class="product-meta">型号：{{ item.model }} · SN：{{ item.sn }}</text>
            <text class="product-date">激活日期：{{ formatDate(item.activated_at) }}</text>
          </view>
        </view>
      </view>
      <view v-else class="empty-state">
        <text class="empty-text">暂无质保记录</text>
      </view>
      
      <view v-if="loading" class="loading-more">
        <text class="loading-text">加载中...</text>
      </view>
      <view v-if="noMore && list.length > 0" class="no-more">
        <text class="no-more-text">没有更多了</text>
      </view>
    </scroll-view>
  </view>
</template>

<script setup>
import { ref } from 'vue'
import { onLoad, onPullDownRefresh } from '@dcloudio/uni-app'
import { formatDate } from '../../common/filters.js'
import * as warrantyService from '../../services/warrantyService.js'

const list = ref([])
const loading = ref(false)
const noMore = ref(false)
const refreshing = ref(false)
const page = ref(1)
const pageSize = 20

onLoad(() => {
  loadList()
})

onPullDownRefresh(() => {
  onRefresh()
})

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
    noMore.value = false
  }
  
  try {
    loading.value = true
    const res = await warrantyService.getMyList({
      page: page.value,
      page_size: pageSize
    })
    
    if (reset) {
      list.value = res.list || []
    } else {
      list.value.push(...(res.list || []))
    }
    
    if (!res.list || res.list.length < pageSize) {
      noMore.value = true
    } else {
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
  if (!noMore.value && !loading.value) {
    loadList()
  }
}

function handleCardClick(item) {
  uni.navigateTo({
    url: `/pages/warranty/detail?id=${item.id}`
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
  box-sizing: border-box;
  width: 100%;
}

.warranty-card {
  background: #fff;
  border-radius: 32rpx;
  padding: 32rpx;
  margin: 32rpx;
  margin-bottom: 0;
  display: flex;
  gap: 24rpx;
  box-sizing: border-box;
  width: calc(100% - 64rpx);
}

.warranty-card:last-child {
  margin-bottom: 32rpx;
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
  gap: 16rpx;
}

.product-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 16rpx;
}

.product-name {
  flex: 1;
  font-size: 32rpx;
  font-weight: 600;
  color: #333;
  line-height: 1.4;
}

.status-tag {
  padding: 6rpx 20rpx;
  border-radius: 40rpx;
  font-size: 24rpx;
  flex-shrink: 0;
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

.product-meta {
  font-size: 26rpx;
  color: #666;
  line-height: 1.4;
}

.product-date {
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

.loading-more,
.no-more {
  text-align: center;
  padding: 40rpx;
}

.loading-text,
.no-more-text {
  font-size: 24rpx;
  color: #999;
}
</style>
