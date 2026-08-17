/**
 * uni-icons 图标映射
 * 将通用图标名称映射到 uni-icons 图标类型
 * 
 * uni-icons 文档：https://uniapp.dcloud.net.cn/component/uniui/uni-icons.html
 */

// uni-icons 支持的图标类型映射
export const uniIconMap = {
  // 基础图标
  'home': 'home',
  'house': 'home',
  'user': 'person',
  'account': 'person',
  'headset': 'chat',
  'chat': 'chat',
  'qrcode': 'scan',
  'scan': 'scan',
  'camera': 'camera',
  'medal': 'star',
  'star': 'star',
  'bolt': 'flash',
  'flash': 'flash',
  'wrench': 'gear',
  'setting': 'gear',
  'gear': 'gear',
  'shield-halved': 'locked',
  'shield': 'locked',
  'shield-check': 'locked',
  'lock': 'locked',
  'locked': 'locked',
  'clock': 'clock',
  'clock-rotate-left': 'clock',
  'time': 'clock',
  'paper-plane': 'paperplane',
  'send': 'paperplane',
  'plus': 'plus',
  'times': 'clear',
  'close': 'clear',
  'clear': 'clear',
  'check-circle': 'checkmarkempty',
  'circle-check': 'checkmarkempty',
  'success': 'checkmarkempty',
  'info-circle': 'info',
  'info': 'info',
  'exclamation-triangle': 'closeempty',
  'warn': 'closeempty',
  'spinner': 'reload',
  'waiting': 'reload',
  'loading': 'reload',
  'reload': 'reload',
  
  // 导航图标
  'chevron-left': 'left',
  'arrow-left': 'left',
  'left': 'left',
  'chevron-right': 'right',
  'arrow-right': 'right',
  'right': 'right',
  'arrow-up': 'up',
  'up': 'up',
  'arrow-down': 'down',
  'down': 'down',
  
  // 功能图标
  'id-badge': 'contact',
  'file-contract': 'paper',
  'file': 'paper',
  'paper': 'paper',
  'circle-question': 'help',
  'question': 'help',
  'help': 'help',
  'message': 'chat',
  'mobile-alt': 'phone',
  'phone': 'phone',
  'map-marker-alt': 'location',
  'location': 'location',
  'map': 'location',
  'user-shield': 'locked',
  'privacy': 'locked',
  'arrow-right-from-bracket': 'right',
  'logout': 'right',
  'download': 'download',
  'search': 'search',
  'edit': 'compose',
  'pen': 'compose',
  'compose': 'compose',
  'delete': 'trash',
  'trash': 'trash',
  'upload': 'up',
  'image': 'image',
  'photo': 'image',
  'gallery': 'image',
}

/**
 * 获取 uni-icons 图标类型
 * @param {string} iconName - 通用图标名称
 * @returns {string} uni-icons 图标类型
 */
export function getUniIconName(iconName) {
  // 移除前缀
  const name = iconName.replace(/^(fa-|fas |far |fab |fa-solid |fa-regular |fa-brands |icon-|mp-|u-)?/, '')
  
  // 查找映射
  if (uniIconMap[name]) {
    return uniIconMap[name]
  }
  
  // 如果找不到，尝试直接使用（假设 uni-icons 中有同名图标）
  // uni-icons 使用小写命名
  return name.toLowerCase()
}

/**
 * 检查是否为有效的 uni-icons 图标类型
 * @param {string} name - 图标名称
 * @returns {boolean}
 */
export function isValidUniIconName(name) {
  // uni-icons 支持的图标类型列表（部分）
  const validTypes = [
    'home', 'person', 'chat', 'scan', 'camera', 'star', 'flash', 'gear',
    'locked', 'clock', 'paperplane', 'plus', 'clear', 'checkmarkempty',
    'info', 'closeempty', 'reload', 'left', 'right', 'up', 'down',
    'contact', 'paper', 'help', 'phone', 'location', 'download',
    'search', 'compose', 'trash', 'image'
  ]
  return validTypes.includes(name)
}

