/**
 * 上传服务
 */
import { API_BASE_URL } from '../common/config.js'
import { getToken } from '../common/auth.js'

/**
 * 上传图片
 */
export function uploadImage(filePath) {
  return new Promise((resolve, reject) => {
    const token = getToken()
    
    uni.uploadFile({
      url: `${API_BASE_URL}/upload/image`,
      filePath: filePath,
      name: 'file',
      header: {
        'Authorization': `Bearer ${token}`
      },
      success: (res) => {
        try {
          const data = JSON.parse(res.data)
          if (data.code === 0) {
            resolve(data.data.url)
          } else {
            reject(new Error(data.msg || '上传失败'))
          }
        } catch (error) {
          reject(new Error('解析响应失败'))
        }
      },
      fail: (error) => {
        reject(error)
      }
    })
  })
}

/**
 * 批量上传图片
 */
export function uploadImages(filePaths) {
  return Promise.all(filePaths.map(filePath => uploadImage(filePath)))
}

