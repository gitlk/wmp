<template>
  <view class="upload-images">
    <view class="upload-grid">
      <view 
        class="upload-item" 
        v-for="(item, index) in imageList" 
        :key="index"
        @tap="handlePreview(index)"
      >
        <image v-if="item" class="upload-img" :src="item" mode="aspectFill"></image>
        <view v-else class="upload-placeholder" @tap.stop="handleChoose">
          <Icon name="camera" size="48" color="#999" />
        </view>
        <view v-if="item" class="upload-delete" @tap.stop="handleDelete(index)">
          <Icon name="times" size="24" color="#fff" />
        </view>
      </view>
    </view>
    <text class="upload-tip">最多上传 {{ maxCount }} 张图片，支持 JPG、PNG 格式</text>
  </view>
</template>

<script setup>
import { ref, watch } from 'vue'
import { uploadImage } from '../services/uploadService.js'
import Icon from './Icon.vue'

const props = defineProps({
  maxCount: {
    type: Number,
    default: 3
  },
  modelValue: {
    type: Array,
    default: () => []
  }
})

const emit = defineEmits(['update:modelValue', 'change'])

const imageList = ref([...props.modelValue])

watch(() => props.modelValue, (newVal) => {
  imageList.value = [...newVal]
}, { deep: true })

function handleChoose() {
  if (imageList.value.length >= props.maxCount) {
    uni.showToast({
      title: `最多只能上传${props.maxCount}张图片`,
      icon: 'none'
    })
    return
  }
  
  uni.chooseImage({
    count: props.maxCount - imageList.value.length,
    sizeType: ['compressed'],
    sourceType: ['camera', 'album'],
    success: async (res) => {
      uni.showLoading({ title: '上传中...' })
      try {
        const uploadPromises = res.tempFilePaths.map(path => uploadImage(path))
        const urls = await Promise.all(uploadPromises)
        imageList.value.push(...urls)
        emit('update:modelValue', imageList.value.filter(Boolean))
        emit('change', imageList.value.filter(Boolean))
      } catch (error) {
        uni.showToast({
          title: error.message || '上传失败',
          icon: 'none'
        })
      } finally {
        uni.hideLoading()
      }
    }
  })
}

function handlePreview(index) {
  uni.previewImage({
    urls: imageList.value.filter(Boolean),
    current: index
  })
}

function handleDelete(index) {
  uni.showModal({
    title: '提示',
    content: '确定要删除这张图片吗？',
    success: (res) => {
      if (res.confirm) {
        imageList.value[index] = null
        imageList.value = imageList.value.filter(Boolean)
        emit('update:modelValue', imageList.value)
        emit('change', imageList.value)
      }
    }
  })
}
</script>

<style lang="scss" scoped>
.upload-images {
  margin-top: 24rpx;
}

.upload-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16rpx;
}

.upload-item {
  position: relative;
  aspect-ratio: 1;
  border-radius: 16rpx;
  overflow: hidden;
}

.upload-img {
  width: 100%;
  height: 100%;
}

.upload-placeholder {
  width: 100%;
  height: 100%;
  background: #f9fafb;
  border: 3rpx dashed #d1d5db;
  display: flex;
  align-items: center;
  justify-content: center;
}

.upload-icon {
  font-size: 64rpx;
  color: #999;
  font-weight: 300;
  line-height: 1;
}

.upload-delete {
  position: absolute;
  top: 8rpx;
  right: 8rpx;
  width: 40rpx;
  height: 40rpx;
  background: rgba(0, 0, 0, 0.6);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.delete-icon {
  color: #fff;
  font-size: 32rpx;
  line-height: 1;
  font-weight: 300;
}

.upload-tip {
  display: block;
  font-size: 24rpx;
  color: #999;
  margin-top: 16rpx;
}
</style>
