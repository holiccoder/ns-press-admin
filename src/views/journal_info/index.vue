<template>
	<div>
		<el-card class="!border-none mb-4" shadow="never">
			<el-form
				class="mb-[-16px]"
				:model="queryParams"
				inline
			>
				<el-form-item label="期刊" prop="journal_id">
					<el-select
						v-model="queryParams.journal_id"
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
					<el-input class="w-[280px]" v-model="queryParams.year" clearable placeholder="请输入年份" />
				</el-form-item>
				
				<el-form-item label="期数" prop="periods">
					<el-input class="w-[280px]" type="number" v-model="queryParams.periods" clearable placeholder="请输入期数" />
				</el-form-item>
				<el-form-item label="标题" prop="title">
					<el-input class="w-[280px]" v-model="queryParams.title" clearable placeholder="请输入标题" />
				</el-form-item>
				
				<el-form-item label="作者" prop="author">
					<el-input class="w-[280px]" v-model="queryParams.author" clearable placeholder="请输入作者" />
				</el-form-item>
<!--				<el-form-item label="关键词" prop="keywords">-->
<!--					<el-input class="w-[280px]" v-model="queryParams.keywords" clearable placeholder="请输入关键词" />-->
<!--				</el-form-item>-->
				<el-form-item label="是否显示" prop="status" class="w-[280px]">
					<el-select  v-model="queryParams.status" clearable placeholder="请选择是否显示">
						<el-option label="全部" value=""></el-option>
						<el-option
							v-for="(item, index) in dictData.show_status"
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
			<el-button v-perms="['journal.journal_info/add']" type="primary" @click="handleAdd">
				<template #icon>
					<icon name="el-icon-Plus" />
				</template>
				新增
			</el-button>
			<el-button
				v-perms="['journal.journal_info/delete']"
				:disabled="!selectData.length"
				@click="handleDelete(selectData)"
			>
				删除
			</el-button>
			<div class="mt-4">
				<el-table :data="pager.lists" @selection-change="handleSelectionChange">
					<el-table-column type="selection" width="55" />
					<el-table-column label="期刊" width="300" prop="Journal.title" show-overflow-tooltip />
					<el-table-column label="年份" prop="year"/>
					<el-table-column label="期数" prop="periods" show-overflow-tooltip />
					<el-table-column label="标题" width="400" prop="title" show-overflow-tooltip />
					<el-table-column label="作者" prop="author" show-overflow-tooltip />
<!--					<el-table-column label="地址" prop="address" show-overflow-tooltip />-->
<!--					<el-table-column label="摘要" prop="abstract" show-overflow-tooltip />-->
<!--					<el-table-column label="关键词" prop="keywords" show-overflow-tooltip />-->
<!--					<el-table-column label="参考文献" prop="references" show-overflow-tooltip />-->
<!--					<el-table-column label="内容(pdf)" prop="content">-->
<!--						<template #default="{ row }">-->
<!--							<el-image style="width:50px;height:50px;" :src="row.content" />-->
<!--						</template>-->
<!--					</el-table-column>-->
					<el-table-column label="是否显示" prop="status">
						<template #default="{ row }">
							<dict-value :options="dictData.show_status" :value="row.status" />
						</template>
					</el-table-column>
					<el-table-column width="200" label="创建时间" prop="create_time" show-overflow-tooltip />
					
					<el-table-column label="操作" width="120" fixed="right">
						<template #default="{ row }">
							<el-button
								v-perms="['journal.journal_info/edit']"
								type="primary"
								link
								@click="handleEdit(row)"
							>
								编辑
							</el-button>
							<el-button
								v-perms="['journal.journal_info/delete']"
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
	</div>
</template>

<script lang="ts" setup name="journalInfoLists">
import { usePaging } from '@/hooks/usePaging'
import { useDictData } from '@/hooks/useDictOptions'
import { apiJournalInfoLists, apiJournalInfoDelete } from '@/api/journal_info'
import { timeFormat } from '@/utils/util'
import feedback from '@/utils/feedback'
import EditPopup from './edit.vue'
import { apiJournalLists } from '@/api/journal'

const editRef = shallowRef<InstanceType<typeof EditPopup>>()
// 是否显示编辑框
const showEdit = ref(false)


// 查询条件
const queryParams = reactive({
	journal_id: '',
	year: '',
	periods: '',
	title: '',
	author: '',
	keywords: '',
	status: ''
})

const journalLists = ref([])
const journalLoading = ref(false)

// 选中数据
const selectData = ref<any[]>([])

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

// 表格选择后回调事件
const handleSelectionChange = (val: any[]) => {
	selectData.value = val.map(({ id }) => id)
}

// 获取字典数据
const { dictData } = useDictData('show_status')

// 分页相关
const { pager, getLists, resetParams, resetPage } = usePaging({
	fetchFun: apiJournalInfoLists,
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
	await apiJournalInfoDelete({ id })
	getLists()
}

getLists()
handGetJournalLists()
</script>

