<template>
    <div class="home">
        <div id="banner" class="banner">
            <div class="banner-container">
                <!-- 左侧文字区域（保留，小屏垂直居中） -->
                <div class="text-section">
                    <h1 class="main-title">数匠云</h1>
                    <h2 class="sub-title">领先的工程AI算力应用平台</h2>
                    <p class="desc">算力+智能体+大数据</p>
                    <!-- 按钮组 -->
                    <div class="btn-group">
                        <button class="btn primary-btn">一键智写</button>
                        <button class="btn secondary-btn">免费试用</button>
                    </div>
                </div>
            </div>
        </div>
        <section id="stats-section" class="stats-section">
            <div class="stats-container">
                <el-row :gutter="20" class="stats-row" justify="space-around">
                    <!-- 行业经验 -->
                    <el-col :xs="12" :sm="6" class="stats-col">
                        <div class="stats-item">
                            <div class="stats-item-box">
                                <div class="stats-num">
                                    <img src="../assets/img/20year.png" alt="20年行业经验" class="stats-img" />
                                </div>
                                <div class="stats-label">行业经验</div>
                            </div>
                        </div>
                    </el-col>

                    <!-- 覆盖领域 -->
                    <el-col :xs="12" :sm="6" class="stats-col">
                        <div class="stats-item">
                            <div class="stats-item-box">
                                <div class="stats-num">
                                    <img src="../assets/img/30plus.png" alt="30+覆盖领域" class="stats-img" />
                                </div>
                                <div class="stats-label">覆盖领域</div>
                            </div>
                        </div>
                    </el-col>

                    <!-- 训练数据 -->
                    <el-col :xs="12" :sm="6" class="stats-col">
                        <div class="stats-item">
                            <div class="stats-item-box">
                                <div class="stats-num">
                                    <img src="../assets/img/3000plus.png" alt="3000+训练数据" class="stats-img" />
                                </div>
                                <div class="stats-label">训练数据</div>
                            </div>
                        </div>
                    </el-col>

                    <!-- 生成方案 -->
                    <el-col :xs="12" :sm="6" class="stats-col">
                        <div class="stats-item">
                            <div class="stats-item-box">
                                <div class="stats-num">
                                    <img src="../assets/img/2011plus.png" alt="2011+生成方案" class="stats-img" />
                                </div>
                                <div class="stats-label">生成方案</div>
                            </div>
                        </div>
                    </el-col>
                </el-row>
            </div>
        </section>
        <!-- 主要功能区域 -->
        <section id="main-functions" class="main-functions">
            <!-- 标题 -->
            <div class="section-title">
                <h2>主要功能</h2>
                <p class="en-title">MAIN FUNCTIONS</p>
            </div>
            <!-- 功能标签栏 -->
            <div class="tabs" @mouseenter="pauseAutoSwitch" @mouseleave="startAutoSwitch">
                <button v-for="(item, index) in functionList" :key="index"
                    :class="['tab-btn', { active: activeTab === index }]" @click="handleTabClick(index)">
                    {{ item.name }}
                </button>
            </div>

            <!-- 功能内容区（根据activeTab切换） -->
            <div class="function-content" @mouseenter="pauseAutoSwitch" @mouseleave="startAutoSwitch">
                <div class="content-item">
                    <div class="text-part">
                        <h3>{{ functionList[activeTab].title }}</h3>
                        <p class="desc">{{ functionList[activeTab].desc }}</p>
                        <ul class="feature-list">
                            <li v-for="(feature, idx) in functionList[activeTab].features" :key="idx" class="feature">
                                • {{ feature }}
                            </li>
                        </ul>
                        <button class="use-btn">点击使用</button>
                    </div>
                    <div class="image-part">
                        <img :src="functionList[activeTab].imgUrl" :alt="functionList[activeTab].title + '演示'"
                            class="demo-img" />
                    </div>
                </div>
            </div>
        </section>
        <!-- 产品优势区域 -->
        <section id="product-advantages" class="product-advantages">
            <div class="section-title">
                <h2>产品优势</h2>
                <p class="en-title">PRODUCT ADVANTAGES</p>
            </div>

            <el-container class="advantages-wrap">
                <el-row class="advantages-container" :gutter="24" :align="middle">
                    <el-col v-for="(item, index) in advantageList" :key="index" :span="6" :lg="6" :sm="12" :xs="24"
                        class="card-col">
                        <div class="advantage-card">
                            <div class="card-icon">
                                <!-- 默认显示的图标 -->
                                <img :src="item.icon" :alt="item.title" class="icon-img default-icon" />
                                <!-- 悬停时显示的图标 -->
                                <img :src="item.hoverIcon" :alt="item.title" class="icon-img hover-icon" />
                            </div>
                            <h3 class="card-title">{{ item.title }}</h3>
                            <p class="card-desc">{{ item.desc }}</p>
                        </div>
                    </el-col>
                </el-row>
            </el-container>
        </section>
        <!-- 适用行业区域 -->
        <section id="applicable-industries" class="applicable-industries">
            <div class="section-title">
                <h2>适用行业</h2>
                <div class="en-title">APPLICABLE INDUSTRIES</div>
            </div>
            <div class="industries-wrap">
                <div class="industries-container">
                    <div v-for="(item, index) in applicableList" :key="index" class="industry-card"
                        @mouseenter="activeIndustry = index" @mouseleave="activeIndustry = -1">
                        <!-- 背景图 + 白色蒙版 -->
                        <div class="card-bg">
                            <img :src="item.img" :alt="item.name" class="bg-img" />
                            <div class="white-mask" :class="{ active: activeIndustry === index }"></div>
                        </div>
                        <div class="card-name">{{ item.name }}</div>
                    </div>
                </div>
            </div>
        </section>
        <section id="ecosystem-services" class="ecosystem-services">

            <div class="section-title">
                <h2>生态服务</h2>
                <div class="en-title">ECOSYSTEM SERVICES</div>
            </div>

            <div class="ecosystem-services-img">

                <img src="../assets/img/ecosystem.png" :alt="`生态服务示意图`" class="service-img" />
            </div>
        </section>
        <!-- 合作模式区域 -->
        <section id="cooperative-mode" class="cooperative-mode">
            <!-- 标题 -->
            <div class="section-title">
                <h2>合作模式</h2>
                <div class="en-title">COOPERATIVE MODE</div>
            </div>

            <el-container class="mode-wrap">
                <el-row :gutter="12" class="mode-container" :align="middle">
                    <el-col v-for="(item, index) in modeList" :key="index" :span="6" :lg="6" :sm="12" :xs="24"
                        class="mode-col">
                        <div class="c-mode-card">
                            <!-- 卡片图标 -->
                            <div class="card-icon">
                                <img :src="item.icon" :alt="item.title" class="icon-default" />
                                <img :src="item.hoverIcon" :alt="item.title + '悬浮'" class="icon-hover" />
                            </div>
                            <!-- 卡片标题 -->
                            <h3 class="card-title">{{ item.title }}</h3>
                            <!-- 卡片描述 -->
                            <p class="card-desc">{{ item.desc }}</p>
                        </div>
                    </el-col>
                </el-row>
            </el-container>
        </section>
        <section id="news-information" class="news-information">
            <!-- 标题 -->
            <div class="section-title">
                <h2>新闻资讯</h2>
                <p class="en-title">NEWS AND INFORMATION</p>
            </div>
            <el-container class="news-wrap">
                <el-row :gutter="12" class="news-container" :align="middle">
                    <!-- 资讯卡片 -->
                    <el-col v-for="(item, index) in newsList" :key="index" :span="8" :lg="8" :sm="12" :xs="24"
                        class="news-col" @click="goToNews">
                        <div class="news-card">
                            <!-- 日期 -->
                            <div class="news-date">{{ item.date }}</div>
                            <!-- 标题 -->
                            <h3 class="news-title">{{ item.title }}</h3>
                            <!-- 图片 -->
                            <div class="news-img">
                                <img :src="item.img" :alt="item.title" />
                            </div>
                            <!-- 描述 -->
                            <p class="news-desc">{{ item.desc }}</p>
                            <!-- 查看详情 -->
                            <div class="news-more">
                                <div class="news-more-link">了解详情</div>
                                <span class="arrow-r"></span>
                            </div>
                        </div>
                    </el-col>
                </el-row>
            </el-container>
            <div class="news-more-btn" @click="goToNews">
                <div class="news-more-link">查看更多</div>
                <span class="d-arrow-r"></span>
            </div>

        </section>
        <!-- 用户评价区域 -->
        <section id="customer-reviews" class="customer-reviews">
            <!-- 标题 -->
            <div class="section-title">
                <h2>用户评价</h2>
                <p class="en-title">CUSTOMER REVIEWS</p>
            </div>

            <!-- 评价卡片容器 -->
            <el-container class="reviews-wrap">
                <el-row :gutter="24" class="reviews-container">
                    <!-- 评价卡片 -->
                    <el-col v-for="(item, index) in reviewsList" :key="index" :span="8" :lg="8" :sm="12" :xs="24"
                        class="review-col">
                        <div class="review-card">
                            <div class="review-top">
                                <!-- 用户信息 -->
                                <div class="user-info">
                                    <div class="avatar-wrapper">
                                        <el-avatar :src="item.avatar" class="user-avatar" />
                                    </div>
                                    <div class="user-meta">
                                        <h3 class="r-user-name">{{ item.name }}</h3>
                                        <p class="user-job">{{ item.job }}</p>
                                    </div>
                                </div>
                                <div class="review-meta">
                                    <div class="custom-rating">
                                        <img src="../assets/user/star5.png" alt="5星好评" class="star5">
                                    </div>
                                    <p class="review-date">{{ item.date }}</p>
                                </div>
                            </div>
                            <div class="review-tag">{{ item.tag }}</div>
                            <p class="review-content">{{ item.content }}</p>
                        </div>
                    </el-col>
                </el-row>
            </el-container>
        </section>
        <!-- 数据隐私承诺区域 -->
        <section id="data-privacy" class="data-privacy">
            <!-- 标题 -->
            <div class="section-title">
                <h2>数据隐私承诺</h2>
                <p class="en-title">DATA PRIVACY COMMITMENT</p>
            </div>
            <el-container class="privacy-wrap">
                <el-row :gutter="24" class="privacy-container">
                    <!-- 循环渲染承诺卡片 -->
                    <el-col v-for="(item, index) in privacyList" :key="index" :span="8" :lg="8" :sm="12" :xs="24"
                        class="privacy-col">
                        <div class="privacy-card">
                            <!-- 图标+勾选标记 -->
                            <div class="card-icon">
                                <img :src="item.icon" :alt="item.title" class="icon-img" />
                            </div>
                            <!-- 右侧文字内容 -->
                            <div class="card-content">
                                <!-- 标题 -->
                                <h3 class="card-title">{{ item.title }}</h3>
                                <!-- 描述 -->
                                <p class="card-desc">{{ item.desc }}</p>
                            </div>
                        </div>
                    </el-col>
                </el-row>
            </el-container>
        </section>
        <!-- 合作伙伴区域 -->
        <section id="partners" class="partners">
            <!-- 标题 -->
            <div class="section-title">
                <h2>合作伙伴</h2>
                <p class="en-title">PARTNER</p>
            </div>

            <el-container class="partners-wrap">
                <el-row :gutter="20" class="partners-row">
                    <el-col v-for="(item, index) in partnersList" :key="index" :span="4" :lg="4" :sm="8" :xs="12"
                        class="partner-col">
                        <div class="partner-item">
                            <img :src="item.logo" :alt="item.name" class="partner-logo" />
                        </div>
                    </el-col>
                </el-row>
            </el-container>
        </section>
        <section id="experience-section" class="experience-section">
            <!-- 标题 -->
            <h2 class="experience-title">即刻体验，开启智能创作时代</h2>
            <div class="experience-form">
                <el-input v-model="phoneNumber" placeholder="请输入您的手机号" class="experience-input" />
                <el-button type="primary" class="experience-btn" @click="handleSubmit">
                    立即提交
                </el-button>
            </div>
        </section>
        <div class="fixed-sidebar">
            <!-- 电话咨询 -->
            <div class="sidebar-item" @mouseenter="hoverItem = 'phone'" @mouseleave="hoverItem = ''">
                <!-- 图标容器 -->
                <div class="sidebar-icon">
                    <img v-if="hoverItem !== 'phone'" src="../assets/phone.png" alt="电话咨询" class="default-icon">
                    <img v-else src="../assets/phone-f.png" alt="电话咨询" class="hover-icon">
                    <span>电话咨询</span>
                </div>
                <!-- 悬浮提示框 -->
                <div class="sidebar-tooltip" v-if="hoverItem === 'phone'">
                    <div class="tooltip-title">咨询电话</div>
                    <div class="tooltip-content">18625581280</div>
                </div>
            </div>

            <!-- 预约演示 -->
            <div class="sidebar-item" @click="openDialog" @mouseenter="hoverItem = 'demo'" @mouseleave="hoverItem = ''">
                <!-- 图标容器 -->
                <div class="sidebar-icon">
                    <img v-if="hoverItem !== 'demo'" src="../assets/yuyue.png" alt="预约演示" class="default-icon">
                    <img v-else src="../assets/yuyue-f.png" alt="预约演示" class="hover-icon">
                    <span>预约演示</span>
                </div>
                <!-- <div class="sidebar-tooltip" v-if="hoverItem === 'demo'">
                    <div class="tooltip-title">预约演示</div>
                </div> -->
            </div>

            <!-- 微信咨询 -->
            <div class="sidebar-item" @mouseenter="hoverItem = 'wechat'" @mouseleave="hoverItem = ''">
                <!-- 图标容器 -->
                <div class="sidebar-icon">
                    <img v-if="hoverItem !== 'wechat'" src="../assets/erweima.png" alt="微信咨询" class="default-icon">
                    <img v-else src="../assets/erweima-f.png" alt="微信咨询" class="hover-icon">
                    <span>微信咨询</span>
                </div>
                <div class="sidebar-tooltip" v-if="hoverItem === 'wechat'">
                    <!-- 二维码弹窗（hover时显示） -->
                    <div class="qrcode-popup">
                        <img src="../assets/img/erweima.png" alt="微信咨询二维码" class="qrcode-img" />
                    </div>
                </div>
            </div>
        </div>
        <customBox v-model:showDialog="showDialog" />
    </div>
</template>

<script setup>
import { onMounted, ref, watch, reactive, onUnmounted } from 'vue';
import { useRoute } from 'vue-router';
import { ElMessage } from 'element-plus'
import mainFu1 from '../assets/img/main-fu1.png';
import mainFu2 from '../assets/img/main-fu2.png';
import mainFu3 from '../assets/img/main-fu3.png';
import mainFu4 from '../assets/img/main-fu4.png';
import mainFu5 from '../assets/img/main-fu5.png';
import icon1 from '../assets/img/product/pd-icon1.png';
import icon2 from '../assets/img/product/pd-icon1-w.png';
import icon3 from '../assets/img/product/pd-icon2.png';
import icon4 from '../assets/img/product/pd-icon2-w.png';
import icon5 from '../assets/img/product/pd-icon3.png';
import icon6 from '../assets/img/product/pd-icon3-w.png';
import icon7 from '../assets/img/product/pd-icon4.png';
import icon8 from '../assets/img/product/pd-icon4-w.png';
import icon9 from '../assets/img/product/pd-icon5.png';
import icon10 from '../assets/img/product/pd-icon5-w.png';
import icon11 from '../assets/img/product/pd-icon6.png';
import icon12 from '../assets/img/product/pd-icon6-w.png';
import icon13 from '../assets/img/product/pd-icon7.png';
import icon14 from '../assets/img/product/pd-icon7-w.png';
import icon15 from '../assets/img/product/pd-icon8.png';
import icon16 from '../assets/img/product/pd-icon8-w.png';


import applicable1 from '../assets/img/applicable/applicable-1.png';
import applicable2 from '../assets/img/applicable/applicable-2.png';
import applicable3 from '../assets/img/applicable/applicable-3.png';
import applicable4 from '../assets/img/applicable/applicable-4.png';
import applicable5 from '../assets/img/applicable/applicable-5.png';
import applicable6 from '../assets/img/applicable/applicable-6.png';
import applicable7 from '../assets/img/applicable/applicable-7.png';
import applicable8 from '../assets/img/applicable/applicable-8.png';
import applicable9 from '../assets/img/applicable/applicable-9.png';
import applicable10 from '../assets/img/applicable/applicable-10.png';

import micon1 from '../assets/img/mode/mode-icon1.png';
import micon2 from '../assets/img/mode/mode-icon1-w.png';
import micon3 from '../assets/img/mode/mode-icon2.png';
import micon4 from '../assets/img/mode/mode-icon2-w.png';
import micon5 from '../assets/img/mode/mode-icon3.png';
import micon6 from '../assets/img/mode/mode-icon3-w.png';
import micon7 from '../assets/img/mode/mode-icon4.png';
import micon8 from '../assets/img/mode/mode-icon4-w.png';

import newsImg1 from '../assets/img/news1.png'
import avatar1 from '../assets/user/user1.png'
import avatar2 from '../assets/user/user2.png'
import avatar3 from '../assets/user/user3.png'

import data1 from '../assets/img/data/icon1.png';
import data2 from '../assets/img/data/icon2.png';
import data3 from '../assets/img/data/icon3.png';
import data4 from '../assets/img/data/icon4.png';
import data5 from '../assets/img/data/icon5.png';
import data6 from '../assets/img/data/icon6.png';

import partner1 from '../assets/img/partner/icon1.png';
import partner2 from '../assets/img/partner/icon2.png';
import partner3 from '../assets/img/partner/icon3.png';
import partner4 from '../assets/img/partner/icon4.png';
import partner5 from '../assets/img/partner/icon5.png';
import partner6 from '../assets/img/partner/icon6.png';
import partner7 from '../assets/img/partner/icon7.png';
import partner8 from '../assets/img/partner/icon8.png';
import partner9 from '../assets/img/partner/icon9.png';
import partner10 from '../assets/img/partner/icon10.png';
import partner11 from '../assets/img/partner/icon11.png';
import partner12 from '../assets/img/partner/icon12.png';
import { useRouter } from 'vue-router'
import customBox from '../components/customBox.vue'
// 创建路由实例
const router = useRouter()
const route = useRoute();
const nid = route.query.nid
console.log(nid, nid, nid);

onMounted(() => {
    if (nid) {
        scrollToAnchor(nid);
    }
    startAutoSwitch();
});
onUnmounted(() => {
    if (carouselTimer) clearInterval(carouselTimer);
});
const scrollToAnchor = (nid) => {
    setTimeout(() => {
        const targetElement = document.getElementById(nid);
        if (targetElement) {
            targetElement.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    }, 100);
};
// 定义跳转方法
const goToNews = () => {
    router.push('news')
}

const functionList = ref([
    {
        name: '施工方案编制',
        title: '施工方案编制',
        desc: '覆盖危大工程等70+专业领域，基于50万+优质工程方案数据深度训练，支持个性化编排与智能审查，自动生成施工部署、进度计划、资源配置、计算书等，一键输出标准化文档，提升效率90%以上，精准适配多场景合规需求。',
        features: [
            '施工方案',
            '施组设计',
            '技术交底',
            '内容编排',
            '方案审查'
        ],
        imgUrl: mainFu1
    },
    {
        name: '标书解析生成',
        title: '标书解析生成',
        desc: '智能解析招标公告核心要求，自动匹配资质、业绩、技术方案等关键模块，支持一键生成投标文件，内置合规检查机制，规避废标风险，适配多行业标书格式，大幅缩短编制周期。',
        features: [
            '招标解析',
            '标书生成',
            '合规检查',
            '模块匹配',
            '格式适配'
        ],
        imgUrl: mainFu2
    },
    {
        name: 'CAD图纸解析',
        title: 'CAD图纸解析',
        desc: '支持DWG/DXF等主流CAD格式解析，自动识别构件尺寸、工程量、图纸信息，生成数字化清单，关联施工方案与算量数据，减少人工录入错误，提升图纸处理效率。',
        features: [
            'CAD格式兼容',
            '构件识别',
            '工程量统计',
            '数据关联',
        ],
        imgUrl: mainFu3
    },
    {
        name: '方案/标书/合同审查',
        title: '多文档智能审查',
        desc: '基于合规数据库与行业标准，自动审查方案、标书、合同中的漏洞、冲突、不合规内容，提供修改建议，支持自定义审查规则，确保文档合规性与专业性。',
        features: [
            '方案审查',
            '标书审查',
            '合同审查',
            '合规校验',
            '自定义规则'
        ],
        imgUrl: mainFu4
    },
    {
        name: '知识库/图库/资信库',
        title: '三大资源库',
        desc: '整合海量工程知识库、图纸图库、企业资信库，支持关键词检索、分类筛选，资源实时更新，可直接引用到方案/标书中，减少重复工作，提升文档质量。',
        features: [
            '知识库',
            '图纸图库',
            '资信库',
            '快速检索',
            '实时更新',
            '直接引用'
        ],
        imgUrl: mainFu5
    }
]);
const activeTab = ref(0);
let carouselTimer = null;
const handleTabClick = (index) => {
    activeTab.value = index;
    startAutoSwitch();
};
// 启动自动切换（保持不变）
const startAutoSwitch = () => {
    if (carouselTimer) clearInterval(carouselTimer); // 先清除旧定时器，避免叠加
    carouselTimer = setInterval(() => {
        switchToNextTab();
    }, 3000);
};

// 切换到下一个Tab（保持不变）
const switchToNextTab = () => {
    activeTab.value = (activeTab.value + 1) % functionList.value.length;
};

// 新增：暂停自动切换（清除定时器）
const pauseAutoSwitch = () => {
    if (carouselTimer) {
        clearInterval(carouselTimer);
        carouselTimer = null; // 清空定时器变量，避免重复清除
    }
};


// 产品优势数据
const advantageList = ref([
    {
        icon: icon1,
        hoverIcon: icon2,
        title: '全流程智能化',
        desc: '从图组解析、方案生成到标书编制与审查，覆盖工程全生命周期，实现设计-施工-管理数据闭环。'
    },
    {
        icon: icon3,
        hoverIcon: icon4,
        title: '多行业深适配',
        desc: '支持建筑、水利、电力等20+行业领域，内置50万+专业工程模板与合规模板，精准匹配行业规范。'
    },
    {
        icon: icon5,
        hoverIcon: icon6,
        title: '风险防控体系',
        desc: '集成施工方案合规性校验、标书逻辑核查、合同条款风险识别，提前规避诉讼与履约隐患。'
    },
    {
        icon: icon7,
        hoverIcon: icon8,
        title: '安全自主可控',
        desc: 'D5私有化本地部署，底层大模型、数据训练、应用客户端、完全自研，自主可控，支持国产化及信创要求，掌握核心技术，无后顾之忧。'
    },
    {
        icon: icon9,
        hoverIcon: icon10,
        title: '多模态智能引擎',
        desc: '融合第四代大模型与分布式计算架构，支持超长篇文生成（5-50万字）及图纸/文本混合解析。'
    },
    {
        icon: icon11,
        hoverIcon: icon12,
        title: '行业案例数据训练',
        desc: '基于50万+工程方案与国家/地方规范深度训练，持续优化模型专业合规性适配度，覆盖复杂工程场景需求。'
    },
    {
        icon: icon13,
        hoverIcon: icon14,
        title: '专家级辅助决策',
        desc: '整合行业专家知识库与案例库，支持施工难题、标书优化、合同修订等场景的智能建议。'
    },
    {
        icon: icon15,
        hoverIcon: icon16,
        title: '个性化定制能力',
        desc: '支持自定义方案内容编排、图组/标书解析规则、审查维度等，适配企业个性化管理需求与投标策略。'
    }
]);
// 行业数据
const applicableList = ref([
    { name: '工程', img: applicable1 },
    { name: '建筑', img: applicable2 },
    { name: '水利', img: applicable3 },
    { name: '电力', img: applicable4 },
    { name: '工业', img: applicable5 },
    { name: '能源', img: applicable6 },
    { name: '市政', img: applicable7 },
    { name: '交通', img: applicable8 },
    { name: '环保', img: applicable9 },
    { name: '医疗', img: applicable10 }
]);
const activeIndustry = ref(-1);

// 合作模式数据
const modeList = ref([
    {
        icon: micon1,
        hoverIcon: micon2,
        title: '资源共创型合作',
        desc: '模式说明与价值：联合行业协会、高校共建行业知识库与案例库，共享AI训练数据，加速技术迭代，推动行业标准化与智能化升级。'
    },
    {
        icon: micon3,
        hoverIcon: micon4,
        title: '定制联合开发',
        desc: '模式说明与价值：基于私有化部署与定制开发，适配企业内部流程与规范，满足复杂业务场景需求，保障数据主权与系统灵活性。'
    },
    {
        icon: micon5,
        hoverIcon: micon6,
        title: '生态共建型合作',
        desc: '模式说明与价值：可与工程软件开发、BIM平台等第三方深度集成，构建覆盖设计-施工-管理的数字化生态，打造数据壁垒，提升跨系统协同效率。'
    },
    {
        icon: micon7,
        hoverIcon: micon8,
        title: '多用户多企业模式',
        desc: '模式说明与价值：采用多租户架构，支持多企业独立管理用户与数据空间，兼顾中小微轻量需求与大型集团多项目协同，实现资源复用与数据安全。'
    }
]);
// 新闻资讯数据
const newsList = ref([
    {
        date: '2025.11.14',
        title: '郑州市智慧交通建设项目公开招标，助力城市数字化转型',
        img: newsImg1,
        desc: '为加快推进新型智慧城市建设，提升城市交通治理能力，郑州市交通运输局于今日正式发布《2025年智慧交通综合管理平台建设项目公开招标公告》...为加快推进新型智慧城市建设，提升城市交通治理能力，郑州市交通运输局于今日正式发布《2025年智慧交通综合管理平台建设项目公开招标公告》...'
    },
    {
        date: '2025.11.14',
        title: '郑州市智慧交通建设项目公开招标，助力城市数字化转型',
        img: newsImg1,
        desc: '为加快推进新型智慧城市建设，提升城市交通治理能力，郑州市交通运输局于今日正式发布《2025年智慧交通综合管理平台建设项目公开招标公告》...为加快推进新型智慧城市建设，提升城市交通治理能力，郑州市交通运输局于今日正式发布《2025年智慧交通综合管理平台建设项目公开招标公告》...'
    },
    {
        date: '2025.11.14',
        title: '郑州市智慧交通建设项目公开招标，助力城市数字化转型',
        img: newsImg1,
        desc: '为加快推进新型智慧城市建设，提升城市交通治理能力，郑州市交通运输局于今日正式发布《2025年智慧交通综合管理平台建设项目公开招标公告》...为加快推进新型智慧城市建设，提升城市交通治理能力，郑州市交通运输局于今日正式发布《2025年智慧交通综合管理平台建设项目公开招标公告》...'
    }
]);

// 用户评价数据
const reviewsList = ref([
    {
        avatar: avatar1,
        name: '王总',
        job: '建筑公司总经理',
        rating: 5, // 5星评分
        date: '2025.10.14',
        tag: '成本降低70%',
        content: '对于我们这种小公司来说，专业的标书编写人员成本太高。有了数匠云，我们也能快速生成专业级的投标文件，大大提升了中标率，真正帮助我们在竞争中获得优势。'
    },
    {
        avatar: avatar2,
        name: '张总工',
        job: '工程项目经理',
        rating: 5,
        date: '2025.11.13',
        tag: '流程效率翻倍',
        content: '作为一名建筑项目经理，使用数匠云系统后，我对其高效与易用印象深刻。丰富的模板和灵活的自定义选项，让施工方案编写更加快捷，有效优化资源配置，提升管理效率，真正考虑到了施工现场实际需求。'
    },
    {
        avatar: avatar3,
        name: '薛总',
        job: '大型工程公司负责人',
        rating: 5,
        date: '2025.11.26',
        tag: '速度提升60%',
        content: '在尝试多款软件后，数匠云在CAD处理上表现突出，智能识别精准，能快速提取构件信息，大幅节省读图时间；界面友好、操作简便，新手也能快速上手，有效提升效率、减少错误，强烈推荐给工程专业人士。'
    }
]);

// 数据隐私承诺数据
const privacyList = ref([
    {
        icon: data1,
        title: '基础安全',
        desc: '防SQL注入、防XSS攻击、防CSRF攻击等'
    },
    {
        icon: data2,
        title: '传输安全',
        desc: 'SSL加密传输'
    },
    {
        icon: data3,
        title: '数据安全',
        desc: '重要数据RSA非对称及MD5加密处理'
    },
    {
        icon: data4,
        title: '权限安全',
        desc: '按角色及人员划分权限'
    },
    {
        icon: data5,
        title: '物理安全',
        desc: '高性能云服务器、或本地私有部署'
    },
    {
        icon: data6,
        title: '容灾保障',
        desc: '自动定时备份、支持异地备份、完善灾难恢复保障措施'
    }
]);
// 合作伙伴数据
const partnersList = ref([
    { name: 'deepseek', logo: partner1 },
    { name: '通义千问', logo: partner2 },
    { name: 'OpenAI', logo: partner3 },
    { name: '阿里云', logo: partner4 },
    { name: '腾讯云', logo: partner5 },
    { name: '百度智能云', logo: partner6 },
    { name: '豆包', logo: partner7 },
    { name: '华为云', logo: partner8 },
    { name: '字节跳动', logo: partner9 },
    { name: 'nvidia', logo: partner10 },
    { name: '扣子', logo: partner11 },
    { name: '智谱', logo: partner12 }
]);

// 手机号输入框数据
const phoneNumber = ref('');

// 提交按钮点击事件
const handleSubmit = () => {
    if (!phoneNumber.value) {
        ElMessage.warning('请输入手机号');
        return;
    }
    ElMessage.success('提交成功！');
};

// 控制悬浮提示框显示
const hoverItem = ref('');
const showDialog = ref(false)

// 打开弹窗
const openDialog = () => {
    showDialog.value = true
}
</script>

<style scoped lang="scss">
// 标题样式
.section-title {
    text-align: center;
    padding: 0 20px;
    padding-bottom: 60px;

    h2 {
        font-size: 32px;
        font-weight: 600;
        color: #333;
        position: relative;
        display: inline-block;

        &::after {
            content: '';
            position: absolute;
            bottom: -2px;
            left: 50%;
            transform: translateX(-50%);
            width: 128px;
            height: 8px;
            background: rgba(142, 90, 255, 0.3);
        }
    }

    .en-title {
        margin-top: 3px;
        font-family: PingFangSC, PingFang SC;
        font-weight: 500;
        font-size: 20px;
        color: rgba(#351071, 0.1);
        line-height: 28px;
        letter-spacing: 3px;
        text-align: center;
        font-style: normal;
        text-transform: uppercase;
    }
}

.home {
    box-sizing: border-box;
    height: 100%;
    margin: 0 auto;

    align-items: center;
    justify-content: space-between;
}

.banner {
    width: 100%;
    height: 540px;
    background: url('../assets/img/banner@2x.png') no-repeat center/cover;
    background-color: #f8f5ff;
    margin-top: 64px;
    position: relative;

    .banner-container {
        max-width: 1200px;
        height: 100%;
        margin: 0 auto;
        display: flex;
        align-items: center;
        justify-content: flex-start;
        gap: 40px;
        background-size: auto 80%;
    }

    .text-section {
        max-width: 100%;

        .main-title {
            font-family: PingFangSC, PingFang SC;
            font-size: 48px;
            font-weight: 500;
            color: #222222;
            line-height: 67px;
            text-align: left;
            margin-bottom: 0px;
            font-style: normal;
        }

        .sub-title {
            font-family: PingFangSC, PingFang SC;
            font-size: 48px;
            font-weight: 500;
            color: #222;
            line-height: 67px;
            text-align: left;
            margin-bottom: 26px;
        }

        .desc {
            font-size: 24px;
            color: #222222;
            line-height: 33px;
            font-family: PingFangSC, PingFang SC;
            font-weight: 400;
            margin-bottom: 40px;
            text-align: left;
            font-style: normal;
        }

        .btn-group {
            display: flex;
            gap: 18px;

            .btn {
                padding: 12px 28px;
                border-radius: 23px;
                cursor: pointer;
                transition: all 0.2s;
                border: none;
                width: 162px;
                height: 44px;

                font-family: PingFangSC, PingFang SC;
                font-style: normal;
                font-weight: 400;
                font-size: 16px;

                &.primary-btn {
                    background-color: #8E5AFF;
                    color: #ffffff;
                    font-weight: 400;

                    &:hover {
                        background-color: #6a51e6;
                    }
                }

                &.secondary-btn {
                    background-color: transparent;
                    color: #7b61ff;
                    border: 1px solid #7b61ff;

                    &:hover {
                        background-color: #f5f3ff;
                    }
                }
            }
        }
    }
}

.stats-section {
    padding: 68px 0;
    background-color: #fff;
    padding-bottom: 68px;

    .stats-container {
        max-width: 1200px;
        margin: 0 auto;
    }

    .stats-row {
        display: flex;
        justify-content: center;
        align-items: center;
        width: 100%;
    }

    .stats-col {
        display: flex;
        justify-content: center;
    }

    .stats-item {
        margin: 0 auto;

        .stats-item-box {
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            text-align: left;
            padding: 20px 10px;
            width: 100%;
            transition: transform 0.3s ease;
        }

        &:hover {
            transform: translateY(-5px);

        }
    }

    .stats-num {
        margin-bottom: 12px;
    }

    .stats-img {
        height: 60px;
        width: auto;
        object-fit: contain;
    }

    /* 数据标签文字 */
    .stats-label {
        height: 22px;
        font-family: PingFangSC, PingFang SC;
        font-weight: 400;
        font-size: 16px;
        color: #999999;
        line-height: 22px;
        text-align: left;
        font-style: normal;
    }
}

.main-functions {
    background: url('../assets/mf-bg.png') no-repeat center/cover;
    position: relative;
    overflow: hidden;
    padding: 68px 0;

    // 标签栏样式
    .tabs {
        display: flex;
        justify-content: center;
        gap: 20px;
        flex-wrap: wrap;
        margin-bottom: 50px;
        position: relative;
        z-index: 1;

        .tab-btn {
            width: 200px;
            height: 40px;
            padding: 8px 24px;
            border-radius: 8px;
            border: 1px solid #8E5AFF;
            color: #7b61ff;
            background-color: rgb(249, 248, 255);
            font-size: 16px;
            cursor: pointer;
            transition: all 0.2s;

            &.active {
                background: linear-gradient(270deg, #B795F4 0%, #8E5AFF 100%);
                color: #FFFFFF;
                border: none;
            }

            &:hover:not(.active) {
                color: #8E5AFF;
                border: 1px solid #8E5AFF;
            }
        }
    }

    .function-content {
        max-width: 1200px;
        margin: 0 auto;
        position: relative;
        z-index: 1;
    }

    .content-item {
        display: flex;
        align-items: center;
        justify-content: center;
        max-width: 100%;
        gap: 40px;
    }

    .text-part {
        padding: 0 20px;
        flex: 1;
        max-width: 500px;
        display: flex;
        flex-direction: column;
        gap: 20px;

        h3 {
            font-size: 22px;
            font-weight: 600;
            color: #333;
            margin: 0;
        }

        .desc {
            font-family: PingFangSC, PingFang SC;
            font-weight: 400;
            font-size: 14px;
            color: #666666;
            line-height: 28px;
            text-align: left;
            font-style: normal;

        }

        .feature-list {
            width: 60%;
            font-family: PingFangSC, PingFang SC;
            font-weight: 400;
            font-size: 14px;
            color: #666666;
            line-height: 28px;
            text-align: left;
            font-style: normal;

            list-style: none;
            padding: 0;
            margin-bottom: 30px;
            display: flex;
            flex-wrap: wrap;
            gap: 20px;

            .feature {
                position: relative;
                position: relative;

                box-sizing: border-box;
            }
        }

        .use-btn {
            max-width: 120px;
            height: 36px;
            background: #8E5AFF;
            color: #fff;
            border: none;
            border-radius: 8px;
            font-size: 16px;
            cursor: pointer;
            transition: background-color 0.2s;
            margin-top: 10px;

            &:hover {
                background-color: #6a51e6;
            }
        }
    }

    .image-part {
        flex: 1;
        display: flex;
        justify-content: flex-end;
        max-width: 550px;

        .demo-img {
            width: 100%;
            height: auto;
            object-fit: contain;
        }
    }
}

.product-advantages {
    background-color: #fff;
    padding: 68px 0;

    .advantages-wrap {
        max-width: 1200px;
        margin: 0 auto;
    }

    .advantages-container {
        max-width: 1200px;
        margin: 0 auto;
    }

    .card-col {
        display: flex;
        justify-content: center;
        margin-bottom: 24px;
    }

    .advantage-card {
        width: 100%;
        min-height: 280px;
        background: rgba(142, 90, 255, 0.05);
        box-shadow: 0px 2px 5px 2px rgba(34, 34, 34, 0.08);
        border-radius: 14px;
        border: 1px solid #eee;
        padding: 48px 20px 50px;
        text-align: center;
        transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        cursor: pointer;

        .card-icon {
            width: 64px;
            height: 64px;
            margin: 0 auto 40px;
            display: flex;
            align-items: center;
            justify-content: center;
            border-radius: 6px;
            position: relative;

            .icon-img {
                width: 64px;
                height: 64px;
                object-fit: contain;
                position: absolute;
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%);
            }

            .hover-icon {
                opacity: 0;
            }
        }

        .card-title {
            font-family: PingFangSC, PingFang SC;
            font-weight: 500;
            font-size: 20px;
            color: #222222;
            line-height: 28px;
            text-align: center;
            font-style: normal;
            margin-bottom: 23px;
        }

        .card-desc {
            font-family: PingFangSC, PingFang SC;
            font-weight: 400;
            font-size: 14px;
            color: #666666;
            line-height: 22px;
            text-align: left;
            font-style: normal;
        }
    }

    .advantage-card:hover {
        transform: translateY(-4px);
        box-shadow: 0px 2px 5px 2px rgba(34, 34, 34, 0.08);
        background: linear-gradient(270deg, #B795F4 0%, #8E5AFF 100%);

        .card-title,
        .card-desc {
            color: #fff;
        }

        .card-icon {
            border-color: rgba(255, 255, 255, 0);
            background-color: rgba(255, 255, 255, 0);

            .default-icon {
                opacity: 0;
            }

            .hover-icon {
                opacity: 1;
            }
        }
    }
}

.applicable-industries {
    background: #F9F8FF;
    padding: 68px 0;

    .industries-wrap {
        max-width: 1200px;
        margin: 0 auto;
        box-sizing: border-box;
    }


    .industries-container {
        display: flex;
        flex-wrap: wrap;
        gap: 20px;
        margin: 0 auto;
        width: 100%;
        justify-content: center;
    }

    .industry-card {
        flex: 0 1 calc((100% - 4 * 20px) / 5);
        max-width: calc((100% - 4 * 20px) / 5);
        min-width: 180px;
        height: 280px;
        border-radius: 8px;
        overflow: hidden;
        position: relative;
        cursor: pointer;
        box-sizing: border-box;
        transition: box-shadow 0.3s ease;
    }

    .card-bg {
        width: 100%;
        height: 100%;
        position: relative;
        z-index: 0;

        .bg-img {
            width: 100%;
            height: 100%;
            object-fit: cover;
            transition: transform 0.5s ease;
        }

        .white-mask {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background-color: rgba(255, 255, 255, 0.5);
            transition: background-color 0.3s ease; // 明确过渡属性，优化性能
            z-index: 1;
        }

        .white-mask.active {
            background-color: rgba(255, 255, 255, 0.2);
        }
    }


    .card-name {
        position: absolute;
        bottom: 0;
        left: 0;
        height: 44px;
        font-family: PingFangSC, PingFang SC;
        font-weight: 500;
        font-size: 20px;
        color: #FFFFFF;
        line-height: 28px;
        font-style: normal;
        width: 100%;
        padding: 8px 0;
        background-color: rgba(0, 0, 0, 0.5);
        text-align: center;
        z-index: 2;
        box-sizing: border-box;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
    }

    .industry-card:hover .bg-img {
        transform: scale(1.05);
    }

    .industry-card {
        transition: box-shadow 0.3s ease;
    }

    .industry-card:hover {
        box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
    }
}

.ecosystem-services {
    background-color: #fff;
    text-align: center;
    padding: 68px 0;

    .ecosystem-services-img {
        max-width: 1200px;
        margin: 0 auto;
    }

    .service-img {
        width: 100%;
        height: auto;
        object-fit: contain;
        border-radius: 8px;

    }
}

.cooperative-mode {
    background: #F9F8FF;
    text-align: center;
    padding: 68px 0;

    .mode-wrap {
        max-width: 1200px;
        margin: 0 auto;
    }

    .mode-container {
        width: 100%;
        align-items: stretch;
    }

    .c-mode-card {
        background-clip: border-box;
        position: relative;
        border-radius: 14px;
        overflow: hidden;
        width: 100%;
        min-height: 290px;
        padding: 42px 30px 28px;
        overflow: hidden;
        background: url('../assets/img/mode/mode-bg-w.png') no-repeat center center / cover;
        text-align: left;
        cursor: pointer;

        .card-icon {
            width: 42px;
            height: 42px;
            margin-bottom: 20px;
            display: flex;
            align-items: center;
            justify-content: center;
            border-radius: 6px;
            position: relative;
            z-index: 1;

            .icon-default {
                position: absolute;
                width: 42px;
                height: 42px;
                object-fit: contain;
            }

            .icon-hover {
                position: absolute;
                width: 42px;
                height: 42px;
                object-fit: contain;
                opacity: 0;
            }

        }

        .card-title {
            font-size: 18px;
            font-weight: 600;
            color: #333;
            margin-bottom: 12px;
        }

        .card-desc {
            font-size: 14px;
            color: #666;
            line-height: 1.7;
        }
    }

    .c-mode-card.active,
    .c-mode-card:hover {
        background: url('../assets/img/mode/mode-bg.png') no-repeat center center / cover;
        background-clip: padding-box;
        color: #fff;

        .card-title,
        .card-desc {
            color: #fff;
        }

        .icon-default {
            opacity: 0;

        }

        .icon-hover {
            opacity: 1;
        }
    }
}

.news-information {
    background-color: #fff;
    text-align: center;
    padding: 68px 0;

    .news-wrap {
        max-width: 1200px;
        margin: 0 auto;
    }

    .news-card {
        box-sizing: border-box;
        min-height: 523px;
        padding: 30px;
        border-radius: 8px;
        text-align: left;
        cursor: pointer;
        background: url('../assets/img/new-bg-w.png') no-repeat;
        background-size: cover;
        background-position: center center;
        background-clip: padding-box;
        overflow: hidden;
        text-align: left;

        .news-date {
            height: 20px;
            font-family: PingFangSC, PingFang SC;
            font-weight: 400;
            font-size: 14px;
            color: #222222;
            line-height: 20px;
            font-style: normal;
            margin-bottom: 14px;
        }

        .news-title {
            width: 326px;
            height: 54px;
            font-family: PingFangSC, PingFang SC;
            font-weight: 500;
            font-size: 20px;
            color: #222222;
            line-height: 27px;
            text-align: left;
            font-style: normal;
        }

        // 图片容器
        .news-img {
            width: 100%;
            height: 180px;
            overflow: hidden;
            border-radius: 4px;
            margin: 16px 0;

            img {
                width: 100%;
                height: 100%;
                object-fit: cover;
                transition: transform 0.3s ease;
            }
        }

        // 描述
        .news-desc {
            width: 326px;
            height: 111px;
            font-family: PingFangSC, PingFang SC;
            font-weight: 400;
            font-size: 14px;
            color: #666666;
            line-height: 22px;
            text-align: left;
            font-style: normal;
            overflow: hidden;
            text-overflow: ellipsis;
            display: -webkit-box;
            -webkit-box-orient: vertical;
            -webkit-line-clamp: 5;
            /* 限制显示5行（22×5=110px，匹配盒子高度） */
            word-wrap: break-word;
            margin-bottom: 26px;
        }

        .news-more {
            display: flex;
            align-items: center;
            gap: 4px;
            font-size: 14px;
        }

        .news-more-link {
            font-family: PingFangSC, PingFang SC;
            font-weight: 400;
            font-size: 14px;
            color: #8E5AFF;
            line-height: 20px;
            font-style: normal;
            cursor: pointer;
        }

        .arrow-r {
            width: 12px;
            height: 12px;
            background-image: url("../assets/right-arrow-f.png");
            background-size: 100% 100%;
            background-repeat: no-repeat;
            background-position: center;
            display: inline-block;
        }

    }

    .news-card.active,
    .news-card:hover {
        background-image: url('../assets/img/news-bg.png');
        background-size: cover;
        background-position: center center;
        background-repeat: no-repeat;
        background-clip: padding-box;

        .news-date,
        .news-title,
        .news-desc {
            color: #fff;
        }

        .news-img img {
            transform: scale(1.05);
        }

        .arrow-r {
            background-image: url("../assets/right-arrow.png");
        }

        .news-more-link {
            color: #fff;
        }
    }

    .news-more-btn {
        width: 136px;
        height: 36px;
        background: #8E5AFF;
        color: #FFFFFF;
        font-size: 14px;
        line-height: 36px;
        text-align: center;
        border-radius: 4px;
        margin: 20px auto 0;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 4px;

        &:hover {
            background: #753AFF;
        }
    }

    .news-more-link {
        font-family: PingFangSC, PingFang SC;
        font-weight: 400;
    }

    .d-arrow-r {
        width: 12px;
        height: 12px;
        background-image: url("../assets/d-arrow-r.png");
        background-size: 100% 100%;
        background-repeat: no-repeat;
        background-position: center;
        display: inline-block;
    }
}

.customer-reviews {
    background: #F9F8FF;
    text-align: center;
    padding: 68px 0;

    .reviews-wrap {
        max-width: 1200px;
        margin: 0 auto;
    }

    .review-card {
        box-sizing: border-box;
        width: 100%;
        min-height: 280px;
        padding: 24px 20px;
        border: 1px solid #eee;
        border-radius: 12px;
        background-color: #fff;
        text-align: left;
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.02);
    }

    .review-top {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        margin-bottom: 16px;
    }

    .user-info {
        display: flex;
        align-items: center;

        .user-avatar {
            width: 44px;
            height: 44px;
            border-radius: 2px;
            margin-top: 6px;
            background-color: #FFFFFF;
        }

        .user-meta {
            margin-left: 4px;
        }

        .r-user-name {
            font-weight: 500;
            font-size: 20px;
            color: #222222;
            text-align: left;
            font-style: normal;
            margin: 0 0 4px 0;
            font-family: PingFangSC, PingFang SC;
            line-height: 28px;
        }

        .user-job {
            font-family: PingFangSC, PingFang SC;
            font-weight: 400;
            font-size: 14px;
            color: #666666;
            text-align: left;
            font-style: normal;
            line-height: 22px;
        }
    }

    .review-meta {
        display: flex;
        flex-direction: column;
        align-items: flex-end;
        text-align: right;

        .custom-rating {
            margin-top: 5px;
            margin-bottom: 10px;

            .star5 {
                width: 96px;
                height: auto;
            }
        }

        .review-date {
            font-family: PingFangSC, PingFang SC;
            font-weight: 400;
            font-size: 14px;
            color: #999999;
            margin: 0;
        }
    }

    .review-tag {
        font-family: PingFangSC, PingFang SC;
        font-weight: 500;
        font-size: 16px;
        color: #FFFFFF;
        line-height: 22px;
        text-align: center;
        font-style: normal;

        display: flex;
        height: 48px;
        padding: 8px 24px;
        background: linear-gradient(270deg, #B795F4 0%, #8E5AFF 100%);
        border-radius: 14px;
        align-items: center;
        justify-content: center;
    }

    .review-content {
        font-family: PingFangSC, PingFang SC;
        font-weight: 400;
        font-size: 14px;
        color: #666666;
        line-height: 22px;
        text-align: left;
        font-style: normal;
        margin-top: 16px;
    }
}

.data-privacy {
    background-color: #fff;
    text-align: center;
    padding: 68px 0;

    .privacy-wrap {
        max-width: 1200px;
        margin: 0 auto;
    }

    .privacy-col {
        margin-bottom: 24px;
    }

    .privacy-card {
        display: flex;
        align-items: center;
        gap: 16px;
        box-sizing: border-box;
        width: 100%;
        padding: 20px;
        min-height: 128px;
        height: 128px;
        align-items: center;
        box-shadow: 0px 2px 5px 2px rgba(34, 34, 34, 0.08);
        border-radius: 8px;
        background-color: #fff;
        text-align: left;
        transition: all 0.3s ease;
    }

    .card-icon {
        position: relative;
        width: 50px;
        height: 50px;
        flex-shrink: 0;
        margin-bottom: 0;

        .icon-img {
            width: 100%;
            height: 100%;
            object-fit: contain;
        }
    }

    .card-content {
        flex: 1;
        text-align: left;
    }

    // 卡片标题
    .card-title {
        font-size: 16px;
        font-weight: 600;
        color: #333;
        margin-bottom: 8px;
    }

    .card-desc {
        font-size: 14px;
        color: #666;
        line-height: 1.6;
    }
}

.partners {
    background: #F9F8FF;
    text-align: center;
    padding: 68px 0;

    .partners-wrap {
        max-width: 1200px;
        margin: 0 auto;
    }

    .partner-item {
        box-sizing: border-box;
        width: 100%;
        height: 73px; // 统一卡片高度，让logo垂直居中
        padding: 0 16px;
        background-color: #fff;
        box-shadow: 0px 2px 5px 2px rgba(34, 34, 34, 0.08);
        margin-bottom: 20px;
        border-radius: 8px;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: all 0.3s ease;
        overflow: hidden; // 防止图片溢出容器

        &:hover {
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
            border-color: #f0e9ff;
        }
    }

    .partner-logo {
        max-width: 100%;
        max-height: 60px;
        width: auto;
        height: auto;
        object-fit: contain;
    }

}

.experience-section {
    background-image: url('../assets/img/phone-bg.png');
    background-size: cover;
    background-position: center;
    background-repeat: no-repeat;
    text-align: center;
    position: relative;
    overflow: hidden;
    padding: 68px 0;

    .experience-title {
        font-size: 24px;
        color: #fff;
        margin-bottom: 32px;
        font-weight: 500;
        position: relative;
        z-index: 1;
    }

    .experience-form {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 0;
        max-width: 500px;
        margin: 0 auto;
        position: relative;
        z-index: 1;
    }

    // 输入框样式
    .experience-input {
        max-width: 562px;
        height: 46px;
        border-radius: 4px 0 0 4px;
        border-right: none;

        :deep(.el-input__inner) {
            border-radius: 4px 0 0 4px;
            border-right: none;
        }
    }

    // 提交按钮样式
    .experience-btn {
        border-radius: 4px;
        margin-left: 10px;
        padding: 12px 18px;
        height: 46px;
        max-width: 100px;
        background-color: rgba(255, 255, 255, 0);
        border-color: #fff;

        font-family: PingFangSC, PingFang SC;
        font-weight: 400;
        font-size: 16px;
        color: #FFFFFF;
        line-height: 22px;

        &:hover {
            background-color: #f5f0ff;
            border-color: #f5f0ff;
            color: #7b61ff;
        }
    }

}

/* 右侧固定悬浮栏容器 */
.fixed-sidebar {
    position: fixed;
    top: 70%;
    right: 20px;
    width: 86px;
    height: 294px;
    background: #FFFFFF;
    box-shadow: 0px 0px 10px 2px rgba(142, 90, 255, 0.1);
    border-radius: 14px;
    transform: translateY(-50%);
    display: flex;
    flex-direction: column;
    justify-content: space-around;
    align-items: center;
    padding: 10px 0;
    z-index: 100 !important;

    /* 单个操作项 */
    .sidebar-item {
        position: relative;
        width: 56px;
        height: 56px;
        background-color: #fff;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        transition: all 0.3s ease;

        &:hover {
            transform: translateX(-4px);
        }
    }

    .sidebar-icon {
        width: 28px;
        height: 28px;
        display: flex;
        align-items: center;
        flex-direction: column;
        gap: 10px;
        justify-content: center;

        img {
            width: 100%;
            height: 100%;
            object-fit: contain;
            transition: filter 0.3s ease;
        }

        span {
            font-size: 12px;
            font-weight: 500;
            color: #666;
            transition: color 0.3s ease;
            white-space: nowrap;
        }
    }

    /* 悬浮提示框（默认隐藏） */
    .sidebar-tooltip {
        position: absolute;
        right: 100px;
        top: 50%;
        transform: translateY(-50%) translateX(10px);
        background-color: #fff;
        border-radius: 6px;
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
        padding: 12px 16px;
        min-width: 140px;
        text-align: center;
        display: none;

        &::after {
            content: '';
            position: absolute;
            right: -6px;
            top: 50%;
            transform: translateY(-50%);
            border-width: 6px 0 6px 6px;
            border-style: solid;
            border-color: transparent transparent transparent #fff;
        }
    }

    /* hover 时显示提示框 */
    .sidebar-item:hover .sidebar-tooltip {
        display: block;
    }

    /* 提示框标题 */
    .tooltip-title {
        font-size: 14px;
        font-weight: 500;
        color: #333;
        margin-bottom: 4px;
    }

    /* 提示框内容（电话） */
    .tooltip-content {
        font-size: 14px;
        font-weight: 500;
        color: #8E5AFF;
    }

    /* 二维码弹窗（微信咨询） */
    .qrcode-popup {
        margin-top: 8px;
        padding: 8px;
        background-color: #fff;

        .qrcode-img {
            width: 100px;
            height: 100px;
            object-fit: contain;
        }
    }
}

.custom-dialog {
    max-width: 780px;
    padding: 24px 16px;
    z-index: 9999 !important;

    .el-dialog__body {
        margin-top: 48px;
    }

    .el-dialog__footer {
        padding-top: 0 !important;
    }
}

.custom-form {
    .form-item {
        margin-bottom: 24px !important;
    }

    .form-label {
        display: block;
        margin-bottom: 12px !important;
        font-size: 14px;
        color: #333;
    }

    .form-input {
        height: 48px;
    }

    .form-textarea {
        height: 124px;
    }

    .form-input,
    .form-textarea {
        width: 100%;
        padding: 8px 12px;
        border: 1px solid #ddd;
        border-radius: 4px;
        box-sizing: border-box;
        font-size: 14px;
        color: #666;
    }
}

.custom-submit-btn {
    background: linear-gradient(270deg, #A374F8 0%, #8E5AFF 100%);
    color: #fff;
    border: none;
    border-radius: 4px;
    padding: 8px 16px;
    font-size: 14px;
    width: 120px;
    min-height: 42px;
    cursor: pointer;
}

// 断点1：1200px以下（适配平板）
@media (max-width: 1024px) {
    .banner .banner-container {
        width: 100%;
        background-size: auto 70%;
    }

    .text-section {

        .main-title,
        .sub-title {
            font-size: 42px;
        }
    }

    .stats-container {
        width: 100%;
    }

    .industry-card {
        flex: 0 1 calc((100% - 2 * 20px) / 3); // 3列=2个间距，计算方式：(总宽-间距总和)/列数
        max-width: calc((100% - 2 * 20px) / 3); // 同步限制最大宽度
        min-width: 160px; // 适配3列的最小宽度
    }
}

// 小于768px时的样式
@media (max-width: 768px) {
    .banner {
        background: none;
        background-size: cover;
    }

    .banner .banner-container {
        display: flex;
        justify-content: center; // 水平居中
        align-items: center; // 垂直居中
        flex-direction: column;
        width: 100%;
        padding: 0 15px;
    }

    .text-section {
        flex: none;
        max-width: 100%;
        text-align: center;

        .main-title {
            font-size: 32px !important;
            line-height: 45px !important;
            text-align: center;
        }

        .sub-title {
            font-size: 32px !important;
            line-height: 45px !important;
            text-align: center;
            margin-bottom: 15px;
        }

        .desc {
            font-size: 16px;
            text-align: center;
            margin-bottom: 30px;
        }

        .btn-group {
            display: flex;
            flex-direction: column;
            gap: 15px;
            width: 100%;
            max-width: 500px;
            margin: 0 auto;

            .btn {
                padding: 12px 20px;
                font-size: 16px;
                width: 100%;
                border-radius: 8px;
            }
        }
    }

    .main-functions {
        width: 100%;
        min-height: 766px;
        background-color: #f8f5ff;
        position: relative;
        background: url('../assets/img/main-bg.png') no-repeat center/cover;
    }

    .section-title h2 {
        font-size: 28px;
    }

    .tabs {
        gap: 12px;
        margin-bottom: 30px;

        .tab-btn {
            padding: 6px 20px;
            font-size: 12px;
        }
    }

    .content-item {
        flex-direction: column;
        gap: 20px;
        text-align: center;
    }

    .text-part {
        max-width: 100%;
        align-items: center;
        text-align: center;

        .feature-list {
            text-align: left;
            display: inline-block;
        }

        .use-btn {
            width: 100%;
            max-width: 200px;
        }
    }

    .image-part {
        justify-content: center;
        width: 100%;
        max-width: 400px;
        align-self: auto;
    }

    .industry-card {
        flex: 0 1 calc((100% - 1 * 20px) / 2); // 2列=1个间距
        max-width: calc((100% - 1 * 20px) / 2);
        min-width: 140px;
    }

    .fixed-sidebar {
        display: none;
    }
}
</style>