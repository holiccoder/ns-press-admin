import request from '@/utils/request'

// 期刊内容列表
export function apiJournalInfoLists(params: any) {
    return request.get({ url: '/journal.journal_info/lists', params })
}

// 添加期刊内容
export function apiJournalInfoAdd(params: any) {
    return request.post({ url: '/journal.journal_info/add', params })
}

// 编辑期刊内容
export function apiJournalInfoEdit(params: any) {
    return request.post({ url: '/journal.journal_info/edit', params })
}

// 删除期刊内容
export function apiJournalInfoDelete(params: any) {
    return request.post({ url: '/journal.journal_info/delete', params })
}

// 期刊内容详情
export function apiJournalInfoDetail(params: any) {
    return request.get({ url: '/journal.journal_info/detail', params })
}