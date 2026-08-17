/**
 * 认证服务
 */
import { get, post, put } from '../common/request.js'

/**
 * 微信登录
 */
export function wxLogin(code) {
  return post('/uauth/wx-login', { code })
}

/**
 * 绑定手机号
 */
export function bindPhone(encryptedData, iv) {
  return post('/uauth/bind-phone', {
    encrypted_data: encryptedData,
    iv: iv
  })
}

/**
 * 获取用户信息
 */
export function getUserInfo() {
  return get('/member-user')
}

/**
 * 更新用户信息
 */
export function updateUserInfo(data) {
  return put('/member-user', data)
}

/**
 * 退出登录
 */
export function logout() {
  return post('/uauth/logout')
}

