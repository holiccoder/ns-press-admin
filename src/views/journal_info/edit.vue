<template>
	<div class="edit-popup">
		<popup
			ref="popupRef"
			:title="popupTitle"
			:async="true"
			width="1000px"
			@confirm="handleSubmit"
			@close="handleClose"
		>
			<el-form ref="formRef" :model="formData" label-width="90px" :rules="formRules">
				
				
				<el-row>
					<el-col :span="12">
						<el-form-item label="期刊" prop="journal_id">
							<el-select
								v-model="formData.journal_id"
								filterable
								remote
								reserve-keyword
								placeholder="输入期刊名称搜索"
								:remote-method="remoteMethod"
								:loading="journalLoading"
								class="w-[280px]"
							>
								<el-option
									v-for="item in journalLists"
									:key="item.id"
									:label="item.title"
									:value="item.id"
								/>
							</el-select>
						</el-form-item>
						<el-form-item label="年份" prop="year">
							<el-input v-model="formData.year" clearable placeholder="请输入年份" />
						</el-form-item>
						<el-form-item label="作者" prop="author">
							<el-input v-model="formData.author" clearable placeholder="请输入作者" />
						</el-form-item>
					</el-col>
					<el-col :span="12">
						<el-form-item label="标题" prop="title">
							<el-input v-model="formData.title" clearable placeholder="请输入标题" />
						</el-form-item>
						<el-form-item label="期数" prop="periods">
							<el-input v-model="formData.periods" type="number" clearable placeholder="请输入期数" />
						</el-form-item>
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
				
				<el-form-item label="地址" prop="address">
					<el-input v-model="formData.address" clearable placeholder="请输入地址" />
				</el-form-item>
				<el-form-item label="摘要" prop="abstract">
					<el-input class="flex-1" v-model="formData.abstract" type="textarea" rows="4" clearable
					          placeholder="请输入摘要" />
				</el-form-item>
                <el-form-item label="简介" prop="description">
					<el-input class="flex-1" v-model="formData.description" type="textarea" rows="4" clearable
					          placeholder="请输入简介" />
				</el-form-item>
				<el-form-item label="关键词" prop="keywords">
					<el-input v-model="formData.keywords" clearable placeholder="请输入关键词" />
				</el-form-item>
				<el-form-item label="参考文献" prop="references">
					<div>
						<div v-for="(item,index) in formData.references" :key="index" style="margin-bottom: 5px">
							<el-input v-model="formData.references[index]" style="width: 750px" clearable placeholder="请输入参考文献" />
							<el-button v-if="formData.references.length > 1" style="margin-left: 5px" type="danger" @click="deleteReferences(index)" :icon="Minus" circle plain />
						</div>
					</div>
					<div style="width: 100%;margin-top: 10px">
						<el-button type="primary" @click="addReferences" :icon="Plus" circle />
					</div>
				</el-form-item>
				<el-form-item label="内容(pdf)" prop="content">
					<material-picker type="file" v-model="formData.content" />
				</el-form-item>
				
			</el-form>
		</popup>
	</div>
</template>

<script lang="ts" setup name="journalInfoEdit">
import type { FormInstance } from 'element-plus'
import Popup from '@/components/popup/index.vue'
import { apiJournalInfoAdd, apiJournalInfoEdit, apiJournalInfoDetail } from '@/api/journal_info'
import { timeFormat } from '@/utils/util'
import type { PropType } from 'vue'
import { apiJournalLists } from '@/api/journal'
import { Minus, Plus, UserFilled } from '@element-plus/icons-vue'
import { de } from 'element-plus/es/locales.mjs'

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

const journalLists = ref([])
const journalLoading = ref(false)

// 弹窗标题
const popupTitle = computed(() => {
	return mode.value == 'edit' ? '编辑期刊内容' : '新增期刊内容'
})

// 表单数据
const formData = reactive({
	id: '',
	journal_id: '',
	year: '',
	periods: '',
    description:'',
	title: '',
	author: '',
	address: '',
	abstract: '',
	keywords: '',
	references: [''],
	content: '',
	status: 1
})


// 表单验证
const formRules = reactive<any>({
	journal_id: [{
		required: true,
		message: '请输入期刊id',
		trigger: ['blur']
	}],
    description: [{
		required: false,
		message: '请输入期刊描述',
		trigger: ['blur']
	}],
	year: [{
		required: true,
		message: '请选择年份',
		trigger: ['blur']
	}],
	periods: [{
		required: true,
		message: '请输入期数',
		trigger: ['blur']
	}],
	title: [{
		required: true,
		message: '请输入标题',
		trigger: ['blur']
	}],
	author: [{
		required: true,
		message: '请输入作者',
		trigger: ['blur']
	}],
	address: [{
		required: true,
		message: '请输入地址',
		trigger: ['blur']
	}],
	abstract: [{
		required: true,
		message: '请输入摘要',
		trigger: ['blur']
	}],
	keywords: [{
		required: true,
		message: '请输入关键词',
		trigger: ['blur']
	}],
	references: [{
		required: true,
		message: '请输入参考文献',
		trigger: ['blur']
	}],
	content: [{
		required: true,
		message: '请选择内容(pdf)',
		trigger: ['blur']
	}]
})
const addReferences = () => {
	formData.references.push('')
}
const deleteReferences = (index) => {
	formData.references.splice(index,1)
}
const handGetJournalLists = async (name='') => {
	const data = await apiJournalLists({ name:name })
	journalLists.value = data.lists
	journalLoading.value = false
}

const remoteMethod = (query: string) => {
	query = query?query:''
	journalLoading.value = true
	handGetJournalLists(query)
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
	const data = await apiJournalInfoDetail({
		id: row.id
	})
	setFormData(data)
}


// 提交按钮
const handleSubmit = async () => {
	await formRef.value?.validate()
	const data = { ...formData }
	mode.value == 'edit'
		? await apiJournalInfoEdit(data)
		: await apiJournalInfoAdd(data)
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


handGetJournalLists()
defineExpose({
	open,
	setFormData,
	getDetail
})
</script>
