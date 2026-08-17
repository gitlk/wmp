/**
 * 售后服务
 */
import { get, post } from '../common/request.js'

/**
 * 创建工单
 */
export function createTicket(data) {
  return post('/aftersale/ticket', data)
}

/**
 * 获取工单列表
 */
export function getTicketList(params = {}) {
  return get('/aftersale/ticket', params)
}

/**
 * 获取工单详情
 */
export function getTicketDetail(id) {
  return get(`/aftersale/ticket/${id}`)
}

/**
 * 工单回复
 */
export function replyTicket(id, content) {
  return post(`/aftersale/ticket/${id}/reply`, { content })
}

