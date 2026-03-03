<template>
	<div class="edit-popup">
		<popup
			ref="popupRef"
			:title="popupTitle"
			:async="true"
			width="800px"
			@confirm="handleSubmit"
			@close="handleClose"
			cancelButtonText=""
		>
			<el-form ref="formRef" :model="formData" label-width="90px" :rules="formRules">
<!--				<el-form-item label="期刊id" prop="journal_id">-->
<!--					<el-input v-model="formData.journal_id" clearable placeholder="请输入期刊id" />-->
<!--				</el-form-item>-->
				<el-form-item label="期刊名称" prop="journal_name">
					<el-input v-model="formData.journal_name" readonly clearable placeholder="请输入期刊名称" />
				</el-form-item>
				<el-form-item label="姓名" prop="name">
					<el-input v-model="formData.name" readonly clearable placeholder="请输入姓名" />
				</el-form-item>
				<el-form-item label="手机号" prop="mobile">
					<el-input v-model="formData.mobile" readonly clearable placeholder="请输入手机号" />
				</el-form-item>
				<el-form-item label="邮箱" prop="email">
					<el-input v-model="formData.email" readonly clearable placeholder="请输入邮箱" />
				</el-form-item>
				<el-form-item label="文档" prop="file">
<!--					<material-picker type="file" v-model="formData.file" />-->
					<div style="display: flex">
<!--						<el-input v-model="formData.file" style="width: 80%;margin-right: 10px" readonly clearable />-->
						<el-button type="primary" @click="downloadFile(formData.file)" >下载</el-button>
					</div>
				</el-form-item>

                <el-form-item label="文档上传">
					<Upload
						:type="'file'"
						:multiple="false"
						:limit="1"
						@success="handleUploadSuccess"
						@error="handleUploadError"
					>
						<el-button type="primary">
							{{ "选择编辑的文件进行上传" }}
						</el-button>
					</Upload>
				</el-form-item>

				<el-form-item label="简介" prop="Introduction">
					<el-input type="textarea" rows="5" readonly v-model="formData.Introduction" clearable placeholder="请输入简介" />
				</el-form-item>
				<el-form-item label="是否处理" prop="status">
					<el-radio-group v-model="formData.status" placeholder="请选择是否处理">
						<el-radio
							v-for="(item, index) in dictData.ProcessingStatus"
							:key="index"
							:label="parseInt(item.value)"
						>
							{{ item.name }}
						</el-radio>
					</el-radio-group>
				</el-form-item>
			</el-form>
		</popup>
	</div>
</template>

<script lang="ts" setup name="contributionEdit">
import type { FormInstance } from 'element-plus'
import Popup from '@/components/popup/index.vue'
import { apiContributionAdd, apiContributionEdit, apiContributionDetail } from '@/api/contribution'
import { timeFormat } from '@/utils/util'
import type { PropType } from 'vue'
import Upload from '@/components/upload/index.vue'

defineProps({
	dictData: {
		type: Object as PropType<Record<string, any[]>>,
		default: () => ({})
	}
})
const emit = defineEmits(['success', 'close'])
const formRef = shallowRef<FormInstance>()
const popupRef = shallowRef<InstanceType<typeof Popup>>()
const mode = ref('add')

const handleUploadSuccess = (file: any) => {
    const file_url = file.data.uri
    setFormData({updated_file: file_url})
}

const handleUploadError = (file: any) => {
    console.error(file?.name ? `${file.name} 上传失败` : 'Submit failed')
}

// 弹窗标题
const popupTitle = computed(() => {
	return mode.value == 'edit' ? '编辑投稿' : '新增投稿'
})

// 表单数据
const formData = reactive({
	id: '',
	journal_id: '',
	journal_name: '',
	name: '',
	mobile: '',
	email: '',
	file: '',
    updated_file: '',
    process_status: 0,
	Introduction: '',
	status:0
})


// 表单验证
const formRules = reactive<any>({
	journal_id: [{
		required: true,
		message: '请输入期刊id',
		trigger: ['blur']
	}],
	journal_name: [{
		required: true,
		message: '请输入期刊名称',
		trigger: ['blur']
	}],
	name: [{
		required: true,
		message: '请输入姓名',
		trigger: ['blur']
	}],
	mobile: [{
		required: true,
		message: '请输入手机号',
		trigger: ['blur']
	}],
	email: [{
		required: true,
		message: '请输入邮箱',
		trigger: ['blur']
	}],
	file: [{
		required: true,
		message: '请选择文档',
		trigger: ['blur']
	}],
	Introduction: [{
		required: true,
		message: '请输入简介',
		trigger: ['blur']
	}]
})

const downloadFile = (fileUrl) => {
	// 创建一个隐藏的<a>元素用于触发下载
	const link = document.createElement('a')
	link.href = fileUrl
	// 添加download属性强制下载而不是在浏览器中打开
	link.download = '' // 空值表示使用服务器提供的文件名
	link.target = '_blank'
	link.style.display = 'none'
	
	// 添加到DOM中并触发点击事件
	document.body.appendChild(link)
	link.click()
	// 清理DOM
	document.body.removeChild(link)
}

// 获取详情
const setFormData = async (data: Record<any, any>) => {
	for (const key in formData) {
		if (data[key] != null && data[key] != undefined) {
			//@ts-ignore
			formData[key] = data[key]
		}
	}
}

const getDetail = async (row: Record<string, any>) => {
	const data = await apiContributionDetail({
		id: row.id
	})
	setFormData(data)
}


// 提交按钮
const handleSubmit = async () => {
	await formRef.value?.validate()
	const data = { ...formData }
	mode.value == 'edit'
		? await apiContributionEdit(data)
		: await apiContributionAdd(data)
	popupRef.value?.close()
	emit('success')
}

//打开弹窗
const open = (type = 'add') => {
	mode.value = type
	popupRef.value?.open()
}

// 关闭回调
const handleClose = () => {
	emit('close')
}


defineExpose({
	open,
	setFormData,
	getDetail
})
</script>
