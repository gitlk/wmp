/**
 * 质保服务
 */
import { get, post } from '../common/request.js'

/**
 * 扫码验证质保码
 */
export function scanCode(code) {
  return get('/warranty/scan', { code })
}

/**
 * 质保登记
 */
export function register(data) {
  return post('/warranty/register', data)
}

/**
 * 获取我的质保列表
 */
export function getMyList(params = {}) {
  return get('/warranty/my-list', params)
}

/**
 * 获取质保详情
 */
export function getDetail(id) {
  return get(`/warranty/${id}`)
}

