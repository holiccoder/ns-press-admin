import request from '@/utils/request'

// 图书列表
export function apiBooksLists(params: any) {
    return request.get({ url: '/books.books/lists', params })
}

// 添加图书
export function apiBooksAdd(params: any) {
    return request.post({ url: '/books.books/add', params })
}

// 编辑图书
export function apiBooksEdit(params: any) {
    return request.post({ url: '/books.books/edit', params })
}

// 删除图书
export function apiBooksDelete(params: any) {
    return request.post({ url: '/books.books/delete', params })
}

// 图书详情
export function apiBooksDetail(params: any) {
    return request.get({ url: '/books.books/detail', params })
}