/**
 * 项目配置文件
 */

// API 基础地址（根据实际环境修改）
export const API_BASE_URL = process.env.NODE_ENV === 'development' 
  ? 'http://localhost/api/v1'  // 开发环境
  : 'https://your-domain.com/api/v1'  // 生产环境

// 微信小程序配置
export const WX_CONFIG = {
  appId: '', // 从 manifest.json 读取
}

// 上传配置
export const UPLOAD_CONFIG = {
  maxImageCount: 3, // 最多上传图片数
  maxImageSize: 5 * 1024 * 1024, // 5MB
  imageTypes: ['jpg', 'jpeg', 'png']
}

// 分页配置
export const PAGINATION = {
  pageSize: 20,
  pageKey: 'page',
  pageSizeKey: 'page_size'
}

// 错误码映射
export const ERROR_CODE = {
  0: '成功',
  400: '请求参数错误',
  401: '未授权，请重新登录',
  402: '缺少token',
  403: '无权限',
  404: '资源不存在',
  4101: 'Token已过期',
  500: '服务器错误'
}

