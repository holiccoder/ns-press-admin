<template>
	<div class="edit-popup">
		<popup
			ref="popupRef"
			:title="popupTitle"
			:async="true"
			width="1200px"
			@confirm="handleSubmit"
			@close="handleClose"
		>
			<el-form ref="formRef" :model="formData" label-width="90px" :rules="formRules">
				
				<el-row>
					<el-col :span="16">
						<el-form-item label="标题" prop="title">
							<el-input v-model="formData.title" clearable placeholder="请输入标题" />
						</el-form-item>
						<el-form-item label="ISSN" prop="ISSN">
							<el-input v-model="formData.ISSN" clearable placeholder="请输入ISSN" />
						</el-form-item>
					</el-col>
					<el-col :span="8">
						<el-row>
							<el-col :span="12">
								<el-form-item label="封面" prop="cover_image">
									<material-picker v-model="formData.cover_image" />
								</el-form-item>
							</el-col>
							<el-col :span="12">
								<el-form-item label="内容(pdf)" prop="content">
									<material-picker type="file" v-model="formData.content" />
								</el-form-item>
							</el-col>
						</el-row>
					</el-col>
				</el-row>
				<el-row>
					<el-col :span="8">
						<el-form-item label="作者" prop="author">
							<el-input v-model="formData.author" clearable placeholder="请输入作者" />
						</el-form-item>
					</el-col>
					<el-col :span="8">
						<el-form-item label="语言" prop="lang">
							<el-radio-group v-model="formData.lang" placeholder="请选择语言">
								<el-radio
									v-for="(item, index) in dictData.language"
									:key="index"
									:label="item.value"
								>
									{{ item.name }}
								</el-radio>
							</el-radio-group>
						</el-form-item>
					</el-col>
					<el-col :span="8">
						<el-form-item label="是否显示" prop="status">
							<el-radio-group v-model="formData.status" placeholder="请选择是否显示">
								<el-radio
									v-for="(item, index) in dictData.show_status"
									:key="index"
									:label="parseInt(item.value)"
								>
									{{ item.name }}
								</el-radio>
							</el-radio-group>
						</el-form-item>
					</el-col>
				</el-row>
				<el-form-item label="图书简介" prop="introduction">
					<el-input class="flex-1" v-model="formData.introduction" type="textarea" rows="4" clearable
					          placeholder="请输入图书简介" />
				</el-form-item>
				
				<el-form-item label="目录" prop="catalogue">
					<editor class="flex-1" v-model="formData.catalogue" :height="500" />
				</el-form-item>
				<el-form-item label="作者信息" prop="author_info">
					<editor class="flex-1" v-model="formData.author_info" :height="500" />
				</el-form-item>
				
				
			</el-form>
		</popup>
	</div>
</template>

<script lang="ts" setup name="booksEdit">
import type { FormInstance } from 'element-plus'
import Popup from '@/components/popup/index.vue'
import { apiBooksAdd, apiBooksEdit, apiBooksDetail } from '@/api/books'
import { timeFormat } from '@/utils/util'
import type { PropType } from 'vue'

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


// 弹窗标题
const popupTitle = computed(() => {
	return mode.value == 'edit' ? '编辑图书' : '新增图书'
})

// 表单数据
const formData = reactive({
	id: '',
	title: '',
	ISSN: '',
	author: '',
	lang: '中文',
	cover_image: '',
	status: 1,
	catalogue: '',
	author_info: '',
	content: '',
	introduction: ''
})


// 表单验证
const formRules = reactive<any>({
	title: [{
		required: true,
		message: '请输入标题',
		trigger: ['blur']
	}],
	ISSN: [{
		required: true,
		message: '请输入ISSN',
		trigger: ['blur']
	}],
	author: [{
		required: true,
		message: '请输入作者',
		trigger: ['blur']
	}],
	lang: [{
		required: true,
		message: '请选择语言',
		trigger: ['blur']
	}],
	cover_image: [{
		required: true,
		message: '请选择封面',
		trigger: ['blur']
	}],
	catalogue: [{
		required: true,
		message: '请输入目录',
		trigger: ['blur']
	}],
	author_info: [{
		required: true,
		message: '请输入作者信息',
		trigger: ['blur']
	}],
	content: [{
		required: true,
		message: '请选择内容(pdf)',
		trigger: ['blur']
	}],
	introduction: [{
		required: true,
		message: '请输入图书简介',
		trigger: ['blur']
	}]
})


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
	const data = await apiBooksDetail({
		id: row.id
	})
	setFormData(data)
}


// 提交按钮
const handleSubmit = async () => {
	await formRef.value?.validate()
	const data = { ...formData }
	mode.value == 'edit'
		? await apiBooksEdit(data)
		: await apiBooksAdd(data)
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
