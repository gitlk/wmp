# uni-icons 使用说明

## 问题原因

在 `pages.json` 中全局配置 `uni-icons` 组件路径时，使用了错误的路径格式，导致小程序无法找到组件。

## 解决方案

**uni-ui 组件可以直接使用，无需在 `pages.json` 中配置！**

uni-app 会自动识别 `node_modules/@dcloudio/uni-ui/lib/` 下的组件，直接使用即可。

## 使用方法

### 方式一：使用封装的 Icon 组件（推荐）

```vue
<template>
  <Icon name="qrcode" size="32" color="#333" />
</template>

<script setup>
import Icon from '@/components/Icon.vue'
</script>
```

### 方式二：直接使用 uni-icons

```vue
<template>
  <uni-icons type="scan" size="32" color="#333"></uni-icons>
</template>
```

**无需任何配置，直接使用即可！**

## 如果遇到路径错误

如果仍然遇到路径错误，请按以下步骤操作：

### 1. 确保已安装 uni-ui

```bash
cd wxuniapp
npm install @dcloudio/uni-ui
```

### 2. 在微信开发者工具中构建 npm

1. 打开微信开发者工具
2. 点击菜单：**工具** → **构建 npm**
3. 等待构建完成

### 3. 重新编译

在 HBuilderX 或命令行中重新编译小程序。

## 注意事项

1. **不需要在 pages.json 中配置**：uni-ui 组件会自动识别
2. **不需要手动引入**：uni-app 会自动处理
3. **直接使用组件名**：如 `<uni-icons>` 即可

## 图标类型

uni-icons 支持的图标类型请参考：
https://uniapp.dcloud.net.cn/component/uniui/uni-icons.html

常用图标：
- `home` - 首页
- `person` - 用户
- `chat` - 聊天
- `scan` - 扫码
- `camera` - 相机
- `star` - 星星
- `flash` - 闪电
- `gear` - 设置
- `locked` - 锁定
- `clock` - 时钟
- `paperplane` - 纸飞机
- `plus` - 加号
- `clear` - 清除
- `checkmarkempty` - 勾选
- `info` - 信息
- `reload` - 刷新
- `left` / `right` / `up` / `down` - 方向
- 等等...

## 图标映射

已创建 `common/uni-icons.js` 文件，将通用图标名称映射到 uni-icons 类型：
- `qrcode` → `scan`
- `headset` → `chat`
- `user` → `person`
- `check-circle` → `checkmarkempty`
- 等等...

