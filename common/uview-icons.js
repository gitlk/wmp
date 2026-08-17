/**
 * uView Icons 图标映射
 * 将通用图标名称映射到 uView Icons 图标名称
 * 
 * uView Icons 文档：https://www.uviewui.com/js/icon.html
 */

// uView Icons 图标名称映射
export const uviewIconMap = {
  // 基础图标
  'home': 'home',
  'house': 'home',
  'user': 'account',
  'headset': 'chat',
  'qrcode': 'scan',
  'camera': 'camera',
  'medal': 'star',
  'bolt': 'flash',
  'wrench': 'setting',
  'shield-halved': 'lock',
  'shield': 'lock',
  'shield-check': 'lock',
  'clock': 'clock',
  'clock-rotate-left': 'clock',
  'paper-plane': 'arrow-right',
  'send': 'arrow-right',
  'plus': 'plus',
  'times': 'close',
  'close': 'close',
  'check-circle': 'checkmark-circle',
  'circle-check': 'checkmark-circle',
  'success': 'checkmark-circle',
  'info-circle': 'info-circle',
  'info': 'info-circle',
  'exclamation-triangle': 'error-circle',
  'warn': 'error-circle',
  'spinner': 'reload',
  'waiting': 'reload',
  'loading': 'reload',
  
  // 导航图标
  'chevron-left': 'arrow-left',
  'chevron-right': 'arrow-right',
  'arrow-left': 'arrow-left',
  'arrow-right': 'arrow-right',
  'arrow-up': 'arrow-up',
  'arrow-down': 'arrow-down',
  
  // 功能图标
  'id-badge': 'file-text',
  'file-contract': 'file-text',
  'file': 'file-text',
  'circle-question': 'question-circle',
  'question': 'question-circle',
  'message': 'chat',
  'mobile-alt': 'phone',
  'phone': 'phone',
  'map-marker-alt': 'map',
  'location': 'map',
  'user-shield': 'lock',
  'privacy': 'lock',
  'arrow-right-from-bracket': 'arrow-right',
  'logout': 'arrow-right',
  'download': 'download',
  'search': 'search',
  'clear': 'close',
  'edit': 'edit-pen',
  'pen': 'edit-pen',
  'delete': 'trash',
  'trash': 'trash',
  'upload': 'arrow-up',
  'image': 'photo',
  'photo': 'photo',
  'gallery': 'photo',
}

/**
 * 获取 uView Icons 图标名称
 * @param {string} iconName - 通用图标名称（Font Awesome 风格）
 * @returns {string} uView Icons 图标名称
 */
export function getUviewIconName(iconName) {
  // 移除前缀
  const name = iconName.replace(/^(fa-|fas |far |fab |fa-solid |fa-regular |fa-brands |icon-|mp-)?/, '')
  
  // 查找映射
  if (uviewIconMap[name]) {
    return uviewIconMap[name]
  }
  
  // 如果找不到，尝试直接使用（假设 uView 中有同名图标）
  // uView Icons 使用小写和连字符命名
  return name.toLowerCase().replace(/_/g, '-')
}

/**
 * 检查是否为有效的 uView Icons 图标名称
 * @param {string} name - 图标名称
 * @returns {boolean}
 */
export function isValidUviewIconName(name) {
  // uView Icons 有大量图标，这里只做基本检查
  // 实际使用时，uView 会显示默认图标或报错
  return typeof name === 'string' && name.length > 0
}

