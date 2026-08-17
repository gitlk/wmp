<template>
  <image 
    class="icon-image" 
    :src="iconSrc" 
    :style="iconStyle"
    mode="aspectFit"
  ></image>
</template>

<script setup>
import { computed } from 'vue'
import { getIconBase64 } from '../common/icon-svgs.js'

const props = defineProps({
  name: {
    type: String,
    required: true
  },
  size: {
    type: [String, Number],
    default: 28
  },
  color: {
    type: String,
    default: '#333'
  }
})

const iconSrc = computed(() => {
  return getIconBase64(props.name, props.color)
})

const iconStyle = computed(() => {
  let size = props.size
  
  // 如果是数字，添加 rpx 单位
  if (typeof size === 'number') {
    size = `${size}rpx`
  } 
  // 如果是字符串，检查是否已有单位
  else if (typeof size === 'string') {
    // 检查是否是纯数字（可能带小数点）
    const numValue = parseFloat(size)
    if (!isNaN(numValue) && size.trim() === String(numValue)) {
      // 是纯数字，添加 rpx 单位
      size = `${size}rpx`
    }
    // 如果已经有单位（rpx, px, em, rem 等），直接使用
  }
  
  return {
    width: size,
    height: size,
    display: 'inline-block',
    verticalAlign: 'middle'
  }
})
</script>

<style lang="scss" scoped>
.icon-image {
  display: inline-block;
  vertical-align: middle;
  flex-shrink: 0;
}
</style>
