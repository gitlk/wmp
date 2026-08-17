/**
 * 统一请求封装
 */
import { API_BASE_URL, ERROR_CODE } from './config.js'
import { getToken, removeToken } from './auth.js'

/**
 * 请求拦截器
 */
function requestInterceptor(options) {
  // 添加 token
  const token = getToken()
  if (token) {
    options.header = options.header || {}
    options.header['Authorization'] = `Bearer ${token}`
  }
  
  // 设置默认 header
  options.header = {
    'Content-Type': 'application/json',
    ...options.header
  }
  
  // 显示 loading
  if (options.loading !== false) {
    uni.showLoading({
      title: options.loadingText || '加载中...',
      mask: true
    })
  }
  
  return options
}

/**
 * 响应拦截器
 */
function responseInterceptor(response, options) {
  // 隐藏 loading
  if (options.loading !== false) {
    uni.hideLoading()
  }
  
  const { statusCode, data } = response
  
  // HTTP 状态码错误
  if (statusCode !== 200) {
    const errorMsg = ERROR_CODE[statusCode] || `请求失败 (${statusCode})`
    uni.showToast({
      title: errorMsg,
      icon: 'none',
      duration: 2000
    })
    return Promise.reject(new Error(errorMsg))
  }
  
  // 业务状态码处理
  if (data.code === 0) {
    return Promise.resolve(data.data || {})
  } else if (data.code === 4101 || data.code === 401) {
    // Token 过期，需要重新登录
    removeToken()
    uni.showModal({
      title: '提示',
      content: '登录已过期，请重新登录',
      showCancel: false,
      success: () => {
        uni.reLaunch({
          url: '/pages/auth/login'
        })
      }
    })
    return Promise.reject(new Error('登录已过期'))
  } else {
    // 其他错误
    const errorMsg = data.msg || ERROR_CODE[data.code] || '请求失败'
    uni.showToast({
      title: errorMsg,
      icon: 'none',
      duration: 2000
    })
    return Promise.reject(new Error(errorMsg))
  }
}

/**
 * 统一请求方法
 */
export function request(options = {}) {
  // 处理请求参数
  const requestOptions = requestInterceptor({
    url: options.url.startsWith('http') ? options.url : `${API_BASE_URL}${options.url}`,
    method: options.method || 'GET',
    data: options.data || {},
    header: options.header || {},
    loading: options.loading !== false,
    loadingText: options.loadingText || '加载中...',
    ...options
  })
  
  return new Promise((resolve, reject) => {
    uni.request({
      ...requestOptions,
      success: (response) => {
        responseInterceptor(response, requestOptions)
          .then(resolve)
          .catch(reject)
      },
      fail: (error) => {
        if (requestOptions.loading !== false) {
          uni.hideLoading()
        }
        uni.showToast({
          title: '网络错误，请检查网络连接',
          icon: 'none',
          duration: 2000
        })
        reject(error)
      }
    })
  })
}

/**
 * GET 请求
 */
export function get(url, data = {}, options = {}) {
  return request({
    url,
    method: 'GET',
    data,
    ...options
  })
}

/**
 * POST 请求
 */
export function post(url, data = {}, options = {}) {
  return request({
    url,
    method: 'POST',
    data,
    ...options
  })
}

/**
 * PUT 请求
 */
export function put(url, data = {}, options = {}) {
  return request({
    url,
    method: 'PUT',
    data,
    ...options
  })
}

/**
 * DELETE 请求
 */
export function del(url, data = {}, options = {}) {
  return request({
    url,
    method: 'DELETE',
    data,
    ...options
  })
}

