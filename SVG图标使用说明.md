# SVG/Base64 图标使用说明

## 解决方案

已将所有图标改为使用 **SVG Data URI** 格式，完全兼容微信小程序。

### 技术实现

1. **SVG 路径数据**：所有图标使用 SVG path 路径数据
2. **动态颜色**：支持通过 `color` 属性动态设置图标颜色
3. **Data URI**：使用 URL 编码的 SVG Data URI，无需外部文件
4. **完全兼容**：在微信小程序中完美显示

## 使用方法

### 基本使用

```vue
<template>
  <Icon name="qrcode" size="80" color="#fff" />
  <Icon name="home" size="40" color="#22c55e" />
</template>

<script setup>
import Icon from '@/components/Icon.vue'
</script>
```

### 属性说明

- `name` (String, 必需) - 图标名称
- `size` (String|Number, 默认: 28) - 图标大小，支持数字（rpx）或字符串（如 "40rpx"）
- `color` (String, 默认: "#333") - 图标颜色，支持任何 CSS 颜色值

## 支持的图标

### 基础图标
- `home` / `house` - 首页
- `user` / `person` - 用户
- `headset` / `chat` - 客服/聊天
- `qrcode` / `scan` - 扫码/二维码
- `camera` - 相机
- `medal` / `star` - 奖牌/星星

### 功能图标
- `bolt` / `flash` - 闪电
- `wrench` / `gear` - 扳手/设置
- `shield-halved` / `shield` - 盾牌
- `clock` / `clock-rotate-left` - 时钟
- `paper-plane` / `send` - 纸飞机/发送
- `id-badge` / `contact` - 证件/联系人
- `circle-question` / `question` / `help` - 问号/帮助

### 状态图标
- `check-circle` / `success` - 成功/勾选
- `info-circle` / `info` - 信息
- `exclamation-triangle` / `warn` - 警告
- `spinner` / `reload` / `loading` - 加载/刷新

### 操作图标
- `plus` - 加号
- `times` / `close` / `clear` - 关闭/清除
- `chevron-left` / `arrow-left` - 左箭头
- `chevron-right` / `arrow-right` - 右箭头
- `arrow-up` / `arrow-down` - 上下箭头
- `edit` / `pen` / `compose` - 编辑
- `delete` / `trash` - 删除
- `upload` / `download` - 上传/下载
- `search` - 搜索
- `image` / `photo` / `gallery` - 图片
- `phone` / `mobile-alt` - 电话
- `location` / `map` / `map-marker-alt` - 位置
- `file-contract` / `file` / `paper` - 文件
- `user-shield` / `privacy` - 隐私
- `arrow-right-from-bracket` / `logout` - 退出

## 图标库位置

图标路径数据存储在：`common/icon-svgs.js`

## 添加新图标

1. 在 `common/icon-svgs.js` 的 `iconPaths` 对象中添加新图标：

```javascript
const iconPaths = {
  // ... 现有图标
  'new-icon': 'M12 2...', // SVG path 数据
}
```

2. 图标会自动支持，无需其他配置。

## 优势

1. ✅ **完全兼容**：微信小程序完美支持 SVG Data URI
2. ✅ **动态颜色**：支持通过 `color` 属性设置任意颜色
3. ✅ **矢量图标**：SVG 格式，任意缩放不失真
4. ✅ **无需文件**：所有图标内嵌在代码中，无需外部资源
5. ✅ **性能优秀**：Data URI 加载速度快，无网络请求

## 注意事项

1. **颜色设置**：`color` 属性支持任何 CSS 颜色值（如 `#333`、`rgb(255,0,0)`、`red` 等）
2. **大小单位**：`size` 支持数字（自动转为 rpx）或字符串（如 "40rpx"、"20px"）
3. **图标名称**：如果图标不存在，会显示默认图标（qrcode）
4. **性能**：虽然图标是内嵌的，但数量较多时可能影响初始加载，建议按需使用

## 示例

```vue
<template>
  <!-- 不同颜色和大小 -->
  <Icon name="qrcode" size="80" color="#fff" />
  <Icon name="home" size="40" color="#22c55e" />
  <Icon name="user" size="32" color="rgb(51, 51, 51)" />
  
  <!-- 在列表中使用 -->
  <view v-for="item in list" :key="item.id">
    <Icon :name="item.icon" size="24" :color="item.color" />
  </view>
</template>
```

