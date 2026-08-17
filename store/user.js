/**
 * 用户状态管理
 */
import { defineStore } from 'pinia'
import { setToken, getToken, removeToken, setUserInfo, getUserInfo } from '../common/auth.js'
import * as authService from '../services/authService.js'

export const useUserStore = defineStore('user', {
  state: () => ({
    token: getToken() || '',
    userInfo: getUserInfo() || null,
    isLoggedIn: !!getToken()
  }),
  
  getters: {
    // 用户昵称
    nickname: (state) => state.userInfo?.nickname || '未设置',
    // 用户头像
    avatar: (state) => state.userInfo?.avatar || '/static/default-avatar.png',
    // 手机号
    phone: (state) => state.userInfo?.phone || ''
  },
  
  actions: {
    /**
     * 设置 Token
     */
    setToken(token) {
      this.token = token
      setToken(token)
      this.isLoggedIn = true
    },
    
    /**
     * 设置用户信息
     */
    setUserInfo(userInfo) {
      this.userInfo = userInfo
      setUserInfo(userInfo)
    },
    
    /**
     * 登录
     */
    async login(token, userInfo) {
      this.setToken(token)
      if (userInfo) {
        this.setUserInfo(userInfo)
      } else {
        // 获取用户信息
        try {
          const info = await authService.getUserInfo()
          this.setUserInfo(info)
        } catch (error) {
          console.error('获取用户信息失败', error)
        }
      }
    },
    
    /**
     * 退出登录
     */
    async logout() {
      try {
        await authService.logout()
      } catch (error) {
        console.error('退出登录失败', error)
      } finally {
        this.token = ''
        this.userInfo = null
        this.isLoggedIn = false
        removeToken()
      }
    },
    
    /**
     * 更新用户信息
     */
    async updateUserInfo(data) {
      try {
        const userInfo = await authService.updateUserInfo(data)
        this.setUserInfo(userInfo)
        return userInfo
      } catch (error) {
        throw error
      }
    }
  }
})

