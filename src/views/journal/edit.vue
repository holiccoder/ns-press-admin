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
					<el-col :span="18">
						<el-form-item label="标题" prop="title">
							<el-input v-model="formData.title" clearable placeholder="请输入标题" />
						</el-form-item>
                        <el-form-item label="刊首字母" prop="initials">
							<el-input v-model="formData.initials" clearable placeholder="请输入刊首字母" />
						</el-form-item>
						<el-form-item label="ISSN" prop="issn">
							<el-input v-model="formData.issn" clearable placeholder="请输入ISSN" />
						</el-form-item>
						<el-row>
							<el-col :span="8">
								<el-form-item label="出版频率" prop="frequency">
									<el-input v-model="formData.frequency" clearable placeholder="请输入出版频率" />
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
								<el-form-item label="显示状态" prop="status">
									<el-radio-group v-model="formData.status" placeholder="请选择显示状态">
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
					</el-col>
					<el-col :span="6">
						<el-form-item label="封面" prop="cover_image">
							<material-picker v-model="formData.cover_image" />
						</el-form-item>
					</el-col>
				</el-row>
				<el-form-item label="编委团队" prop="team">
					<div>
						<div>
							<div v-for="(item, index) in formData.team" :key="index" style="background-color: #f6f6f6;border-radius: 5px;margin-top: 10px;padding: 10px;line-height: 20px">
								<div style="display: flex;position: relative">
									<div style="width: 60px;text-align: right">职位：</div>
									<el-input v-model="formData.team[index].job" style="width: 280px;margin-right: 10px" clearable placeholder="请输入职位" />
									<el-button v-if="formData.team.length > 1" style="position: absolute;right: -15px;top: -15px" type="danger" size="small" @click="deleteJob(index)" :icon="Close" circle />
									<el-tooltip
										class="box-item"
										effect="dark"
										content="添加人员"
										placement="top"
									>
										<el-button type="primary" @click="addMember(index)" :icon="UserFilled" circle />
									</el-tooltip>
								</div>
								<div v-for="(ite,idx) in item.member" :key="idx">
									<div style="display: flex;width: 100%;margin-top: 5px">
										<div style="width: 60px;text-align: right">成员{{ idx+1 }}：</div>
										<el-input v-model="formData.team[index].member[idx].name" style="width: 200px;margin-right: 5px" clearable placeholder="请输入姓名" />
										<el-input v-model="formData.team[index].member[idx].title" style="width: 450px;margin-right: 5px" clearable placeholder="请输入职称" />
										<el-input v-model="formData.team[index].member[idx].region" style="width: 200px;margin-right: 5px" clearable placeholder="请输入国家/地区" />
										<el-tooltip
											class="box-item"
											effect="dark"
											content="删除成人员"
											placement="top"
										>
											<el-button v-if="formData.team[index].member.length > 1" style="margin-left: 5px" type="danger" @click="deleteMember(index,idx)" :icon="Minus" circle plain />
										</el-tooltip>
									</div>
								</div>
							</div>
						</div>
						<div style="margin-top: 5px">
							<el-button type="primary" @click="addJob">新增职位</el-button>
						</div>
					</div>
				</el-form-item>
				
				
				<el-form-item label="期刊简介" prop="introduction">
					<el-input class="flex-1" v-model="formData.introduction" type="textarea" rows="4" clearable
					          placeholder="请输入期刊简介" />
				</el-form-item>
				<el-form-item label="收稿范围" prop="scope">
					<el-input v-model="formData.scope" clearable placeholder="请输入收稿范围,使用英文状态下的‘,’分割" />
				</el-form-item>
				<el-form-item label="期刊政策" prop="policy">
					<editor class="flex-1" v-model="formData.policy" :height="500" />
				</el-form-item>
				<el-form-item label="作者须知" prop="author_notice">
					<editor class="flex-1" v-model="formData.author_notice" :height="500" />
				</el-form-item>
				
			</el-form>
		</popup>
	</div>
</template>

<script lang="ts" setup name="journalEdit">
import type { FormInstance } from 'element-plus'
import Popup from '@/components/popup/index.vue'
import { apiJournalAdd, apiJournalEdit, apiJournalDetail } from '@/api/journal'
import { timeFormat } from '@/utils/util'
import type { PropType } from 'vue'
import { Close, Delete, Minus, Plus, UserFilled } from '@element-plus/icons-vue'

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
	return mode.value == 'edit' ? '编辑期刊' : '新增期刊'
})

// 表单数据
const formData = reactive({
	id: '',
	cover_image: '',
	title: '',
	issn: '',
	frequency: '',
	initials: '',
	status: 1,
	introduction: '',
	scope: '',
	policy: '',
	author_notice: '',
	lang: '中文',
	team: [
		{
			job:'主编',
			member:[
				{
					name:'',
					title:'',
					region:''
				}
			]
		}
	]
})


// 表单验证
const formRules = reactive<any>({
	cover_image: [{
		required: true,
		message: '请选择封面',
		trigger: ['blur']
	}],
	title: [{
		required: true,
		message: '请输入标题',
		trigger: ['blur']
	}],
    initials: [{
		required: true,
		message: '请输入刊首字母',
		trigger: ['blur']
	}],
	issn: [{
		required: true,
		message: '请输入ISSN',
		trigger: ['blur']
	}],
	frequency: [{
		required: true,
		message: '请输入出版频率',
		trigger: ['blur']
	}],
	introduction: [{
		required: true,
		message: '请输入期刊简介',
		trigger: ['blur']
	}],
	scope: [{
		required: true,
		message: '请输入收稿范围',
		trigger: ['blur']
	}],
	policy: [{
		required: true,
		message: '请输入期刊政策',
		trigger: ['blur']
	}],
	author_notice: [{
		required: true,
		message: '请输入作者须知',
		trigger: ['blur']
	}],
	lang: [{
		required: true,
		message: '请选择语言',
		trigger: ['blur']
	}],
	team: [{
		required: true,
		message: '请输入编委团队',
		trigger: ['blur']
	}]
})

const addJob = () => {
	formData.team.push(
		{
			job:'',
			member:[
				{
					name:'',
					title:'',
					region:''
				}
			]
		}
	)
}
const deleteJob = (index) => {
	formData.team.splice(index,1)
}

const addMember = (index) => {
	formData.team[index].member.push(
		{
			name:'',
			title:'',
			region:''
		}
	)
}

const deleteMember = (index,idx) => {
	formData.team[index].member.splice(idx,1)
}

// 获取详情
const setFormData = async (data: Record<any, any>) => {
	for (const key in formData) {
		if (data[key] != null && data[key] != undefined) {
			//@ts-ignore
			formData[key] = data[key]
		}
	}
	
	//@ts-ignore
	formData.create_time = timeFormat(formData.create_time, 'yyyy-mm-dd hh:MM:ss')
}

const getDetail = async (row: Record<string, any>) => {
	const data = await apiJournalDetail({
		id: row.id
	})
	setFormData(data)
}


// 提交按钮
const handleSubmit = async () => {
	await formRef.value?.validate()
	const data = { ...formData }
	mode.value == 'edit'
		? await apiJournalEdit(data)
		: await apiJournalAdd(data)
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
