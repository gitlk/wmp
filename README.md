# 质保码小程序 - uni-app 前端

## 项目说明

基于 uni-app + Vue3 + WeUI 开发的微信小程序前端，实现质保登记、防伪查询、售后工单等功能。

## ⚠️ 重要提示

**安装 npm 包时，必须在 `wxuniapp` 目录下执行命令！**

如果直接在项目根目录执行 `npm install`，npm 会找到父级目录的 `package.json`（Laravel 项目），导致包安装到错误的位置。

正确的做法：
```bash
cd wxuniapp
npm install uview-ui
```

详细安装步骤请查看：[uView迁移指南.md](./uView迁移指南.md)

## 技术栈

- **框架**: uni-app (Vue3 + Composition API)
- **UI 组件库**: uView UI（专为 uni-app 设计，支持小程序，包含完整图标库）
- **状态管理**: Pinia
- **网络请求**: 封装的 uni.request

## 目录结构

```
wxuniapp/
├── pages/              # 页面目录
│   ├── index/         # 首页
│   ├── auth/          # 认证相关
│   ├── verify/        # 防伪查询
│   ├── warranty/      # 质保相关
│   ├── aftersale/     # 售后相关
│   └── user/          # 个人中心
├── components/         # 公共组件
│   ├── NavBar.vue     # 导航栏
│   ├── ProductCard.vue # 产品卡片
│   ├── StatusTag.vue  # 状态标签
│   ├── EmptyState.vue # 空状态
│   └── UploadImages.vue # 图片上传
├── services/           # 服务层
│   ├── authService.js
│   ├── warrantyService.js
│   ├── afterSaleService.js
│   └── uploadService.js
├── store/             # 状态管理
│   ├── index.js
│   └── user.js
├── common/            # 公共工具
│   ├── config.js      # 配置文件
│   ├── request.js     # 请求封装
│   ├── auth.js        # 认证工具
│   └── filters.js     # 格式化函数
├── static/            # 静态资源
├── App.vue            # 应用入口
├── main.js            # 主入口
├── pages.json         # 页面配置
└── manifest.json      # 应用配置
```

## WeUI 完整集成说明

本项目使用 **WeUI 框架**构建小程序，包括：
- **weui-wxss**：样式库（按钮、表单、列表等样式）
- **weui-miniprogram**：小程序组件库（可复用的组件）
- **WeUI 图标**：内置图标字体

### 1. 安装 WeUI 包

在项目根目录执行：

```bash
# 安装样式库
npm install weui-wxss

# 安装组件库
npm install weui-miniprogram
```

### 2. 复制文件到 static 目录

#### Windows

```powershell
# 复制样式文件
copy node_modules\weui-wxss\dist\style\weui.wxss static\weui\weui.wxss

# 复制组件库（整个目录）
xcopy /E /I /Y node_modules\weui-miniprogram static\weui-miniprogram
```

#### Mac/Linux

```bash
# 复制样式文件
cp node_modules/weui-wxss/dist/style/weui.wxss static/weui/weui.wxss

# 复制组件库
cp -r node_modules/weui-miniprogram static/weui-miniprogram
```

### 3. 配置说明

#### manifest.json（已配置）

已启用 WeUI 扩展库：

```json
{
  "mp-weixin": {
    "useExtendedLib": {
      "weui": true
    }
  }
}
```

#### pages.json（已配置）

已在 `globalStyle.usingComponents` 中配置了所有 WeUI 组件路径。

#### App.vue（已配置）

已引入 WeUI 样式：

```vue
<style>
@import '/static/weui/weui.wxss';
</style>
```

### 4. 使用方法

#### 图标使用

```vue
<template>
  <Icon name="success" size="32" />
  <Icon name="scan" size="40" />
</template>

<script setup>
import Icon from '@/components/Icon.vue'
</script>
```

#### 组件使用

```vue
<template>
  <!-- 按钮 -->
  <mp-button type="primary">主要按钮</mp-button>
  
  <!-- 表单 -->
  <mp-cells>
    <mp-cell title="标题" value="内容" />
  </mp-cells>
</template>
```

### 5. 详细文档

请查看 `static/weui/完整集成指南.md` 获取完整的使用说明和示例。

## 微信小程序规范

### 头像、昵称获取

使用微信官方 API：

```vue
<!-- 头像 -->
<button open-type="chooseAvatar" @chooseavatar="handleChooseAvatar">
  <image :src="avatar"></image>
</button>

<!-- 昵称 -->
<input type="nickname" @blur="handleNicknameChange" />
```

### 手机号获取

```vue
<button open-type="getPhoneNumber" @getphonenumber="handleGetPhone">
  一键获取手机号
</button>
```

### 客服功能

```javascript
// 使用 button 组件的 open-type="contact"
<button open-type="contact">联系客服</button>
```

## 配置说明

### API 地址配置

在 `common/config.js` 中修改 `API_BASE_URL`：

```javascript
export const API_BASE_URL = 'https://your-domain.com/api/v1'
```

### 小程序 AppID 配置

在 `manifest.json` 的 `mp-weixin` 中配置：

```json
{
  "mp-weixin": {
    "appid": "your-appid",
    "setting": {
      "urlCheck": false
    }
  }
}
```

## 开发流程

1. **安装依赖**
   ```bash
   npm install
   ```

2. **引入 WeUI**
   - 按照上述说明安装和引入 WeUI

3. **配置 API 地址**
   - 修改 `common/config.js` 中的 `API_BASE_URL`

4. **运行项目**
   - 使用 HBuilderX 或微信开发者工具打开项目
   - 编译到微信小程序

## 注意事项

1. **头像和昵称**: 必须使用微信官方 API，不能直接获取用户信息
2. **手机号**: 需要通过 `getPhoneNumber` 获取加密数据，后端解密
3. **客服功能**: 使用 `button` 组件的 `open-type="contact"`
4. **WeUI 组件**: 部分组件需要在小程序环境中使用，H5 端可能不支持
5. **图片上传**: 使用 `uni.chooseImage` 和 `uni.uploadFile`

## 页面列表

- ✅ 首页 (`pages/index/index.vue`)
- ✅ 登录授权 (`pages/auth/login.vue`)
- ✅ 防伪查询结果 (`pages/verify/result.vue`)
- ✅ 质保登记 (`pages/warranty/register.vue`)
- ✅ 我的质保列表 (`pages/warranty/list.vue`)
- ✅ 质保详情 (`pages/warranty/detail.vue`)
- ✅ 售后工单列表 (`pages/aftersale/list.vue`)
- ✅ 提交工单 (`pages/aftersale/create.vue`)
- ✅ 工单详情 (`pages/aftersale/detail.vue`)
- ✅ 个人中心 (`pages/user/profile.vue`)

## 后续工作

1. 根据实际后端 API 调整接口地址和参数
2. 完善错误处理和用户提示
3. 添加加载状态和空状态处理
4. 优化用户体验和交互细节
5. 添加必要的权限申请和隐私政策页面

