import request from '@/utils/request'
import { ContentTypeEnum } from '@/enums/requestEnums'

// 投稿列表
export function apiContributionLists(params: any) {
    return request.get({ url: '/journal.contribution/lists', params })
}

// 添加投稿
export function apiContributionAdd(params: any) {
    return request.post({ url: '/journal.contribution/add', params })
}

// 编辑投稿
export function apiContributionEdit(params: any) {
    return request.post({ url: '/journal.contribution/edit', params })
}

// 删除投稿
export function apiContributionDelete(params: any) {
    return request.post({ url: '/journal.contribution/delete', params })
}

// 投稿详情
export function apiContributionDetail(params: any) {
    return request.get({ url: '/journal.contribution/detail', params })
}

// 导出投稿信息
export function apiContributionExport(params: any) {
    return request.post({ url: '/journal.contribution/export', params })
}

// 更新投稿（文件 + 处理状态）
export function apiContributionUpdateContribute(params: any) {
    return request.post({ url: '/index/updateContribute', params })
}
