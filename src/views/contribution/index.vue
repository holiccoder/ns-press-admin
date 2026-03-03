<template>
	<div>
		<el-card class="!border-none mb-4" shadow="never">
			<el-form
				class="mb-[-16px]"
				:model="queryParams"
				inline
			>
<!--				<el-form-item label="期刊id" prop="journal_id">-->
<!--					<el-input class="w-[280px]" v-model="queryParams.journal_id" clearable placeholder="请输入期刊id" />-->
<!--				</el-form-item>-->
				<el-form-item label="期刊名称" prop="journal_name">
					<el-input class="w-[280px]" v-model="queryParams.journal_name" clearable
					          placeholder="请输入期刊名称" />
				</el-form-item>
<!--				<el-form-item label="姓名" prop="name">-->
<!--					<el-input class="w-[280px]" v-model="queryParams.name" clearable placeholder="请输入姓名" />-->
<!--				</el-form-item>-->
				<el-form-item label="手机号" prop="mobile">
					<el-input class="w-[280px]" v-model="queryParams.mobile" clearable placeholder="请输入手机号" />
				</el-form-item>
				<el-form-item label="邮箱" prop="email">
					<el-input class="w-[280px]" v-model="queryParams.email" clearable placeholder="请输入邮箱" />
				</el-form-item>
				<el-form-item label="是否处理" prop="status" class="w-[280px]">
					<el-select v-model="queryParams.status" clearable placeholder="请选择是否显示">
						<el-option label="全部" value=""></el-option>
						<el-option
							v-for="(item, index) in dictData.ProcessingStatus"
							:key="index"
							:label="item.name"
							:value="item.value"
						/>
					</el-select>
				</el-form-item>
				<el-form-item>
					<el-button type="primary" @click="resetPage">查询</el-button>
					<el-button @click="resetParams">重置</el-button>
				</el-form-item>
			</el-form>
		</el-card>
		<el-card class="!border-none" v-loading="pager.loading" shadow="never">
<!--			<el-button v-perms="['journal.contribution/add']" type="primary" @click="handleAdd">-->
<!--				<template #icon>-->
<!--					<icon name="el-icon-Plus" />-->
<!--				</template>-->
<!--				新增-->
<!--			</el-button>-->
			<el-button
				v-perms="['journal.contribution/delete']"
				:disabled="!selectData.length"
				@click="handleDelete(selectData)"
			>
				删除
			</el-button>
			<el-button
				v-perms="['journal.contribution/edit']"
				@click="handleExport(selectData)"
				type="success"
				:loading="exportLoading"
			>
				导出
			</el-button>
			<div class="mt-4">
				<el-table :data="pager.lists" @selection-change="handleSelectionChange">
					<el-table-column type="selection" width="55" />
<!--					<el-table-column label="期刊id" prop="journal_id" show-overflow-tooltip />-->
					<el-table-column label="期刊名称" prop="journal_name" show-overflow-tooltip />
					<el-table-column label="姓名" prop="name" show-overflow-tooltip />
					<el-table-column label="手机号" prop="mobile" show-overflow-tooltip />
					<el-table-column label="邮箱" prop="email" show-overflow-tooltip />
					<el-table-column label="是否处理" prop="status">
						<template #default="{ row }">
							<div class="flex items-center gap-2">
							<dict-value :options="dictData.ProcessingStatus" :value="row.status" />
							</div>
						</template>
					</el-table-column>
<!--					<el-table-column label="文档" prop="file">-->
<!--						<template #default="{ row }">-->
<!--							<el-image style="width:50px;height:50px;" type="file" :src="row.file" />-->
<!--						</template>-->
<!--					</el-table-column>-->
<!--					<el-table-column label="简介" prop="Introduction" show-overflow-tooltip />-->
					<el-table-column label="创建时间" prop="create_time" show-overflow-tooltip />
					<el-table-column label="操作" width="150" fixed="right">
						<template #default="{ row }">
							<el-button
								v-perms="['journal.contribution/edit']"
								type="primary"
								link
								@click="handleEdit(row)"
							>
								查看
							</el-button>
									
							<el-button
								v-perms="['journal.contribution/delete']"
								type="danger"
								link
								@click="handleDelete(row.id)"
							>
								删除
							</el-button>
						</template>
					</el-table-column>
				</el-table>
			</div>
			<div class="flex mt-4 justify-end">
				<pagination v-model="pager" @change="getLists" />
			</div>
		</el-card>
		<edit-popup v-if="showEdit" ref="editRef" :dict-data="dictData" @success="getLists" @close="showEdit = false" />
		<el-dialog v-model="uploadDialogVisible" title="Upload File" width="520px">
			<el-form ref="uploadFormRef" :model="uploadForm" label-width="90px">
				
				<el-form-item label="File">
					<Upload
						:type="'file'"
						:multiple="false"
						:limit="1"
						:data="{ process_status: uploadForm.process_status, id: currentRowId }"
						@success="handleUploadSuccess"
						@error="handleUploadError"
					>
						<el-button :disabled="!uploadForm.process_status || !currentRowId" type="primary">
							{{ !uploadForm.process_status ? '请选择处理状态' : '选择文件并上传' }}
						</el-button>
					</Upload>
				</el-form-item>

                <el-form-item label="处理状态">
					<el-select v-model="uploadForm.process_status" placeholder="Select">
						<el-option
							v-for="item in dictData.ProcessingStatus"
							:key="item.value"
							:label="item.name"
							:value="item.value"
						/>
					</el-select>
				</el-form-item>
			</el-form>
			<template #footer>
				<el-button @click="uploadDialogVisible = false">关闭</el-button>
			</template>
		</el-dialog>


	</div>
</template>

<script lang="ts" setup name="contributionLists">
import { usePaging } from '@/hooks/usePaging'
import { useDictData } from '@/hooks/useDictOptions'
import { apiContributionLists, apiContributionDelete, apiContributionExport, apiContributionUpdateContribute } from '@/api/contribution'
import { timeFormat } from '@/utils/util'
import feedback from '@/utils/feedback'
import EditPopup from './edit.vue'
import Upload from '@/components/upload/index.vue'
import config from '@/config'

const editRef = shallowRef<InstanceType<typeof EditPopup>>()

// 是否显示编辑框
const showEdit = ref(false)

const exportLoading = ref(false)
const uploadDialogVisible = ref(false)
const uploadFormRef = ref()
const currentRowId = ref<number | null>(null)
const uploadForm = reactive({
    process_status: ''
})



// 查询条件
const queryParams = reactive({
    journal_id: '',
    journal_name: '',
    name: '',
    mobile: '',
    email: ''
})


// 选中数据
const selectData = ref<any[]>([])

// 表格选择后回调事件
const handleSelectionChange = (val: any[]) => {
	selectData.value = val.map(({ id }) => id)
}

// 获取字典数据
const { dictData } = useDictData('ProcessingStatus')

// 分页相关
const { pager, getLists, resetParams, resetPage } = usePaging({
	fetchFun: apiContributionLists,
	params: queryParams
})

// 添加
const handleAdd = async () => {
	showEdit.value = true
	await nextTick()
	editRef.value?.open('add')
}

// 编辑
const handleEdit = async (data: any) => {
	showEdit.value = true
	await nextTick()
	editRef.value?.open('edit')
	editRef.value?.setFormData(data)
}

// 删除
const handleDelete = async (id: number | any[]) => {
	await feedback.confirm('确定要删除？')
	await apiContributionDelete({ id })
	getLists()
}

import { ElMessage } from 'element-plus'

const handleOpenUpload = (row: any) => {
    currentRowId.value = row?.id ?? null
    uploadForm.process_status = row?.status ?? ''
    uploadDialogVisible.value = true
}


const handleUploadSuccess = (file: any) => {

    const file_url = file.data.uri

    
    console.log(file.data.uri)
    console.log(currentRowId.value)
    console.log(uploadForm.process_status)

    //get row id, file.data.uri assigns to file, and process_status

    // apiContributionUpdateContribute({
    //     id: 2,
    //     uri: file.data.uri,
    //     status: uploadForm.process_status
    // }).then(() => {
    //     ElMessage.success('提交成功')
    //     uploadDialogVisible.value = false
    //     getLists()
    // }).catch((err: any) => {
    //     ElMessage.error(err.message)
    // }) 
}

const handleUploadError = (file: any) => {
    ElMessage.error(file?.name ? `${file.name} 上传失败` : 'Submit failed')
}

const handleExport = async (id: number | any[]) => {

	exportLoading.value = true
	try {
		const result = await apiContributionExport({ id })
		if(result.file){
			window.location.href = result.file
			// ElMessage.success('导出成功，文件正在下载')
		} else {
			ElMessage.error('导出失败，未返回文件地址')
		}
	} catch (error: any) {
		console.error('导出接口报错:', error)
		ElMessage.error('导出失败: ' + (error.message || '请重试'))
	} finally {
		exportLoading.value = false
	}
}

// const handleExport = async (id: number | any[]) => {
// 	exportLoading.value = true
// 	const result = await apiContributionExport({ id })
// 	exportLoading.value = false
// 	if(result.file){
// 		//下载file
// 		window.location.href = result.file
// 	}
//
// }

getLists()
</script>

