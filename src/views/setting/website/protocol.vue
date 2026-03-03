<template>
	<div class="xl:flex">
		<el-form :model="formData" label-width="120px">
			<el-card class="!border-none flex-1 xl:mr-4 mb-4" shadow="never">
				<el-tabs v-model="activeName" type="card" class="demo-tabs" @tab-click="handleClick">
<!--					<el-tab-pane label="关于我们" name="first">-->
<!--						<el-tabs v-model="activeAboutTab" :tab-position="tabPosition" class="demo-tabs" >-->
<!--							<el-tab-pane label="中文" name="zh">-->
<!--								<el-row>-->
<!--									<el-col :span="18">-->
<!--										<el-row>-->
<!--											<el-col :span="12">-->
<!--												<el-form-item label="联系电话">-->
<!--													<el-input v-model="formData.phone" />-->
<!--												</el-form-item>-->
<!--												<el-form-item label="邮件">-->
<!--													<el-input v-model="formData.email" />-->
<!--												</el-form-item>-->
<!--											</el-col>-->
<!--											<el-col :span="12">-->
<!--												<el-form-item label="邮编">-->
<!--													<el-input v-model="formData.zip_code" />-->
<!--												</el-form-item>-->
<!--												<el-form-item label="网址">-->
<!--													<el-input v-model="formData.url" />-->
<!--												</el-form-item>-->
<!--											</el-col>-->
<!--										</el-row>-->
<!--										<el-form-item label="地址">-->
<!--											<el-input v-model="formData.address" />-->
<!--										</el-form-item>-->
<!--									</el-col>-->
<!--									<el-col :span="6">-->
<!--										<el-form-item label="图片">-->
<!--											<material-picker v-model="formData.image" />-->
<!--										</el-form-item>-->
<!--									</el-col>-->
<!--								</el-row>-->
<!--								-->
<!--								<el-form-item label="关于我们">-->
<!--									<editor class="mb-10" v-model="formData.about_me" height="700"></editor>-->
<!--								</el-form-item>-->
<!--							</el-tab-pane>-->
<!--							<el-tab-pane label="English" name="en">-->
<!--								<el-row>-->
<!--									<el-col :span="18">-->
<!--										<el-row>-->
<!--											<el-col :span="12">-->
<!--												<el-form-item label="Phone">-->
<!--													<el-input v-model="formData.phone_en" />-->
<!--												</el-form-item>-->
<!--												<el-form-item label="Email">-->
<!--													<el-input v-model="formData.email_en" />-->
<!--												</el-form-item>-->
<!--											</el-col>-->
<!--											<el-col :span="12">-->
<!--												<el-form-item label="ZipCode">-->
<!--													<el-input v-model="formData.zip_code_en" />-->
<!--												</el-form-item>-->
<!--												<el-form-item label="Website">-->
<!--													<el-input v-model="formData.url_en" />-->
<!--												</el-form-item>-->
<!--											</el-col>-->
<!--										</el-row>-->
<!--										<el-form-item label="Address">-->
<!--											<el-input v-model="formData.address_en" />-->
<!--										</el-form-item>-->
<!--									</el-col>-->
<!--									<el-col :span="6">-->
<!--										<el-form-item label="Image">-->
<!--											<material-picker v-model="formData.image_en" />-->
<!--										</el-form-item>-->
<!--									</el-col>-->
<!--								</el-row>-->
<!--								<el-form-item label="AboutMe">-->
<!--									<editor class="mb-10" v-model="formData.about_me_en" height="700"></editor>-->
<!--								</el-form-item>-->
<!--							</el-tab-pane>-->
<!--						</el-tabs>-->
<!--					</el-tab-pane>-->
					<el-tab-pane label="作者指南" name="second">
						<el-tabs v-model="activeAuthorGuideTab" :tab-position="tabPosition" class="demo-tabs">
							<el-tab-pane label="中文" name="zh">
								<el-form-item label="作者指南">
									<editor class="mb-10" v-model="formData.author_guide" height="700"></editor>
								</el-form-item>
							</el-tab-pane>
							<el-tab-pane label="English" name="en">
								<el-form-item label="Author's Guide">
									<editor class="mb-10" v-model="formData.author_guide_en" height="700"></editor>
								</el-form-item>
							</el-tab-pane>
						</el-tabs>
					</el-tab-pane>
					<el-tab-pane label="审稿人指南" name="third">
						<el-tabs v-model="activeReviewerGuideTab" :tab-position="tabPosition" class="demo-tabs">
							<el-tab-pane label="中文" name="zh">
								<el-form-item label="审稿人指南">
									<editor class="mb-10" v-model="formData.reviewer_guide" height="700"></editor>
								</el-form-item>
							</el-tab-pane>
							<el-tab-pane label="English" name="en">
								<el-form-item label="Reviewer's Guide">
									<editor class="mb-10" v-model="formData.reviewer_guide_en" height="700"></editor>
								</el-form-item>
							</el-tab-pane>
						</el-tabs>
						
					</el-tab-pane>
					<el-tab-pane label="开放获取政策" name="fourth">
						<el-tabs v-model="activeOpenPolicyTab" :tab-position="tabPosition" class="demo-tabs">
							<el-tab-pane label="中文" name="zh">
								<el-form-item label="开放获取政策">
									<editor class="mb-10" v-model="formData.open_policy" height="700"></editor>
								</el-form-item>
							</el-tab-pane>
							<el-tab-pane label="English" name="en">
								<el-form-item label="Open Access Policy">
									<editor class="mb-10" v-model="formData.open_policy_en" height="700"></editor>
								</el-form-item>
							</el-tab-pane>
						</el-tabs>
						
					</el-tab-pane>
					<el-tab-pane label="文章处理费用说明" name="fifth">
						<el-tabs v-model="activeFeesTab" :tab-position="tabPosition" class="demo-tabs">
							<el-tab-pane label="中文" name="zh">
								<el-form-item label="文章处理费用说明">
									<editor class="mb-10" v-model="formData.article_processing_fees" height="700"></editor>
								</el-form-item>
							</el-tab-pane>
							<el-tab-pane label="English" name="en">
								<el-form-item label="Article Processing Fees">
									<editor class="mb-10" v-model="formData.article_processing_fees_en" height="700"></editor>
								</el-form-item>
							</el-tab-pane>
						</el-tabs>
					</el-tab-pane>
					<el-tab-pane label="版权转让协议" name="sixth">
						<el-tabs v-model="activeCopyrightTab" :tab-position="tabPosition" class="demo-tabs">
							<el-tab-pane label="中文" name="zh">
								<el-form-item label="版权转让协议">
									<editor class="mb-10" v-model="formData.copyright_transfer_agreement" height="700"></editor>
								</el-form-item>
							</el-tab-pane>
							<el-tab-pane label="English" name="en">
								<el-form-item label="Copyright Transfer Agreement">
									<editor class="mb-10" v-model="formData.copyright_transfer_agreement_en" height="700"></editor>
								</el-form-item>
							</el-tab-pane>
						</el-tabs>
					</el-tab-pane>
					<el-tab-pane label="作者贡献声明" name="seventh">
						<el-tabs v-model="activeContributionTab" :tab-position="tabPosition"  class="demo-tabs">
							<el-tab-pane label="中文" name="zh">
								<el-form-item label="作者贡献声明">
									<editor class="mb-10" v-model="formData.author_contribution_statement" height="700"></editor>
								</el-form-item>
							</el-tab-pane>
							<el-tab-pane label="English" name="en">
								<el-form-item label="Author Contribution Statement">
									<editor class="mb-10" v-model="formData.author_contribution_statement_en" height="700"></editor>
								</el-form-item>
							</el-tab-pane>
						</el-tabs>
					</el-tab-pane>
					<el-tab-pane label="投稿说明" name="eighth">
						<el-tabs v-model="activeContributionTab" :tab-position="tabPosition"  class="demo-tabs">
							<el-tab-pane label="中文" name="zh">
								<el-form-item label="投稿说明">
									<editor class="mb-10" v-model="formData.submission_notice" height="700"></editor>
								</el-form-item>
							</el-tab-pane>
							<el-tab-pane label="English" name="en">
								<el-form-item label="Submission Instructions">
									<editor class="mb-10" v-model="formData.submission_notice_en" height="700"></editor>
								</el-form-item>
							</el-tab-pane>
						</el-tabs>
					</el-tab-pane>
				</el-tabs>
			</el-card>
		</el-form>
		
		
		<!--        <el-card class="!border-none flex-1 xl:mr-4 mb-4" shadow="never">-->
		<!--            <template #header>-->
		<!--                <span class="font-medium">服务协议</span>-->
		<!--            </template>-->
		<!--            <el-form :model="formData" label-width="80px">-->
		<!--                <el-form-item label="协议名称">-->
		<!--                    <el-input v-model="formData.service_title" />-->
		<!--                </el-form-item>-->
		<!--            </el-form>-->
		
		<!--            <editor class="mb-10" v-model="formData.service_content" height="500"></editor>-->
		<!--        </el-card>-->
		<!--        <el-card class="!border-none flex-1 mb-4" shadow="never">-->
		<!--            <template #header>-->
		<!--                <span class="font-medium">隐私协议</span>-->
		<!--            </template>-->
		<!--            <el-form :model="formData" label-width="80px">-->
		<!--                <el-form-item label="协议名称">-->
		<!--                    <el-input v-model="formData.privacy_title" />-->
		<!--                </el-form-item>-->
		<!--            </el-form>-->
		
		<!--            <editor class="mb-10" v-model="formData.privacy_content" height="500"></editor>-->
		<!--        </el-card>-->
	</div>
	<footer-btns v-perms="['setting.web.web_setting/setAgreement']">
		<el-button type="primary" @click="handleProtocolEdit">保存</el-button>
	</footer-btns>
</template>

<script setup lang="ts" name="webProtocol">
import { getProtocol, setProtocol } from '@/api/setting/website'
import type { TabsPaneContext } from 'element-plus'

const activeName = ref('second')

import type { TabsInstance } from 'element-plus'

const tabPosition = ref<TabsInstance['tabPosition']>('left')
const activeAboutTab = ref('zh')
const activeAuthorGuideTab = ref('zh')
const activeReviewerGuideTab = ref('zh')
const activeOpenPolicyTab = ref('zh')
const activeFeesTab = ref('zh')
const activeCopyrightTab = ref('zh')
const activeContributionTab = ref('zh')
interface formDataObj {
	service_title: string
	service_content: string
	privacy_title: string
	privacy_content: string
	about_me: string
	phone: string
	email: string
	zip_code: string
	url: string
	address: string
	image: string
	phone_en: string
	email_en: string
	zip_code_en: string
	url_en: string
	address_en: string
	image_en: string
	about_me_en: string
	author_guide: string
	author_guide_en: string
	reviewer_guide: string
	reviewer_guide_en: string
	open_policy: string
	open_policy_en: string
	article_processing_fees: string
	article_processing_fees_en: string
	copyright_transfer_agreement: string
	copyright_transfer_agreement_en: string
	author_contribution_statement: string
	author_contribution_statement_en: string
	submission_notice:string
	submission_notice_en:string
}

const formData = ref<formDataObj>({
	service_title: '',
	service_content: '',
	privacy_title: '',
	privacy_content: '',
	about_me: '',
	phone: '',
	email: '',
	zip_code: '',
	url: '',
	address: '',
	image: '',
	phone_en: '',
	email_en: '',
	zip_code_en: '',
	url_en: '',
	address_en: '',
	image_en: '',
	about_me_en: '',
	author_guide: '',
	author_guide_en: '',
	reviewer_guide: '',
	reviewer_guide_en: '',
	open_policy: '',
	open_policy_en: '',
	article_processing_fees: '',
	article_processing_fees_en: '',
	copyright_transfer_agreement: '',
	copyright_transfer_agreement_en: '',
	author_contribution_statement: '',
	author_contribution_statement_en: '',
	submission_notice: '',
	submission_notice_en: ''
})

const handleClick = (tab: TabsPaneContext, event: Event) => {
	console.log(tab, event)
}
const protocolGet = async () => {
	const res = await getProtocol()
	//将res中的值全部转换成字符串
	const convertedData = Object.keys(res).reduce((acc, key) => {
		acc[key] = String(res[key] || '')
		return acc
	}, {} as formDataObj)
    formData.value = convertedData
}

const handleProtocolEdit = async (): Promise<void> => {
	await setProtocol({ ...formData.value })
	await protocolGet()
}
protocolGet()
</script>
