import request from '@/utils/request'

// 期刊列表
export function apiJournalLists(params: any) {
    return request.get({ url: '/journal.journal/lists', params })
}

// 添加期刊
export function apiJournalAdd(params: any) {
    return request.post({ url: '/journal.journal/add', params })
}

// 编辑期刊
export function apiJournalEdit(params: any) {
    return request.post({ url: '/journal.journal/edit', params })
}

// 删除期刊
export function apiJournalDelete(params: any) {
    return request.post({ url: '/journal.journal/delete', params })
}

// 期刊详情
export function apiJournalDetail(params: any) {
    return request.get({ url: '/journal.journal/detail', params })
}
