<template>
    <div class="header">
        <div class="nav">
            <!-- Logo区域 -->
            <div class="logo">
                <img src="../assets/img/logo@2x.png" alt="数匠云" class="logo-img" />
            </div>
            <!-- 右侧区域：菜单和按钮 -->
            <div class="right-area">
                <ul class="menu">
                    <li v-for="item in menuItems" :key="item.id">
                        <a href="javascript:void(0)" :class="['menu-item', { active: activeMenu === item.id }]"
                            @click="handleMenuClick(item.id, item.sectionId)">
                            {{ item.name }}
                        </a>
                    </li>
                </ul>
                <!-- 按钮区域 -->
                <div class="buttons">
                    <a href="#" class="btn demo-btn" @click="openDialog">预约演示</a>
                    <a href="#" class="btn login-btn">登录</a>
                </div>
            </div>
        </div>
        <customBox v-model:showDialog="showDialog" />
    </div>
    <router-view />
    <!-- Footer区域 -->
    <footer class="footer">>
        <el-row class="footer-container" justify="space-between" :align="middle">
            <!-- 第1列: Logo -->
            <el-col :span="6" :xs="24" :sm="12" :lg="6">
                <div class="footer-logo">
                    <img src="../assets/img/logo-w@2x.png" alt="数匠云Logo" />
                </div>
            </el-col>

            <!-- 第2列: 快捷入口 -->
            <el-col :span="6" :xs="24" :sm="12" :lg="6">
                <div class="nav-column">
                    <h3 class="column-title">快捷入口</h3>
                    <ul class="nav-list">
                        <li class="nav-item">一键智写</li>
                        <li class="nav-item">私有化部署</li>
                    </ul>
                </div>
            </el-col>

            <!-- 第3列: 联系我们 -->
            <el-col :span="6" :xs="24" :sm="12" :lg="6">
                <div class="nav-column">
                    <h3 class="column-title">联系我们</h3>
                    <ul class="nav-list">
                        <li class="nav-item">服务时间：09:00-17:00</li>
                        <li class="nav-item">咨询热线：18625581280</li>
                    </ul>
                </div>
            </el-col>

            <!-- 第4列: 二维码 -->
            <el-col :span="6" :xs="24" :sm="12" :lg="6">
                <div class="footer-qrcode">
                    <p class="qrcode-desc">扫描二维码,关注我们</p>
                    <img src="../assets/img/erweima.png" alt="关注二维码" class="qrcode-img" />
                </div>
            </el-col>
        </el-row>

        <!-- 底部版权  -->
        <el-row class="footer-copyright">
            <el-col :span="24">
                <p>2013-2025 © RedBid All Rights Reserved. 工信部备案号：陕ICP备2025075222号</p>
            </el-col>
        </el-row>
    </footer>
</template>

<script setup>
import { ref } from 'vue';
import customBox from '../components/customBox.vue'
import router from '../router';

const showDialog = ref(false)

// 打开弹窗
const openDialog = () => {
    showDialog.value = true
}

const activeMenu = ref('home'); // 当前激活的菜单项

// 菜单数据
const menuItems = ref([
    { id: 'home', name: '首页', sectionId: 'banner' },
    { id: 'features', name: '主要功能', sectionId: 'main-functions' },
    { id: 'advantages', name: '产品优势', sectionId: 'product-advantages' },
    { id: 'industries', name: '适用行业', sectionId: 'applicable-industries' },
    { id: 'characteristics', name: '产品特点', sectionId: 'cooperative-mode' },
    { id: 'news', name: '新闻资讯', sectionId: 'news-information' }
]);

// 处理菜单点击
const handleMenuClick = (menuId, sectionId) => {
    // 更新激活的菜单项
    activeMenu.value = menuId;
    console.log(sectionId);
    router.push({
        path: '/home', // 首页路由路径
        query: { nid: sectionId }
    });
    // 平滑滚动到对应区域
    if (sectionId) {
        const element = document.getElementById(sectionId);
        if (element) {
            element.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    }
};


</script>

<style scoped lang="scss">
.header {
    position: fixed;
    top: 0;
    left: 0;
    z-index: 1000;
    width: 100%;
    height: 64px;
    background-color: #fff;
    border-bottom: 1px solid #eee;

    .nav {
        box-sizing: border-box;
        width: 1200px;
        height: 100%;
        margin: 0 auto;
        display: flex;
        padding: 0 20px;
        align-items: center;
        justify-content: space-between;
        padding: 0 20px;

        .logo {
            display: flex;
            align-items: center;
            gap: 8px;
            cursor: pointer;

            .logo-img {
                width: 127px;
                height: 35px;
            }

            .logo-text {
                font-size: 18px;
                font-weight: bold;
                color: #333;
            }
        }

        /* 右侧区域：菜单和按钮 */
        .right-area {
            display: flex;
            align-items: center;
            gap: 20px;
        }

        /* 导航菜单：桌面端水平排列 */
        .menu {
            display: flex;
            align-items: center;
            gap: 24px;
            margin: 0 20px;
            padding: 0;
            list-style: none;
        }

        .menu-item {
            color: #222222;
            text-decoration: none;
            font-size: 14px;
            font-weight: 400;
            padding: 4px 0;
            transition: color 0.2s;
        }

        .menu-item:hover {
            color: #8E5AFF;
            font-weight: 500;
        }

        .menu-item.active {
            color: #8E5AFF;
            font-weight: 500;
            position: relative;
        }

        .menu-item.active::after {
            content: '';
            position: absolute;
            bottom: -8px;
            left: 0;
            width: 100%;
            height: 2px;
            background: linear-gradient(270deg, #A374F8 0%, #8E5AFF 100%);
            border-radius: 1px;
        }

        .buttons {
            display: flex;
            gap: 12px;

            .btn {
                text-decoration: none;
                font-size: 14px;
                padding: 8px 16px;
                border-radius: 4px;
                transition: all 0.2s;
            }

            .demo-btn {
                background: linear-gradient(270deg, #A374F8 0%, #8E5AFF 100%);
                color: #fff;
                border-radius: 18px;

                &:hover {
                    background: linear-gradient(270deg, #8E5AFF 0%, #753AFF 100%);
                }
            }

            .login-btn {
                color: #8E5AFF;

                &:hover {
                    background-color: #f5faff;
                }
            }
        }

    }

    .custom-dialog {
        max-width: 780px;
    }

    .custom-form {
        margin: 0 32px;

        .form-item {
            margin-bottom: 16px;
        }

        .form-label {
            display: block;
            margin-bottom: 8px;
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

            &::placeholder {
                color: #ccc;
            }
        }

        .form-textarea {
            resize: none;
        }
    }

    /* 提交按钮样式 */
    .custom-submit-btn {
        background: linear-gradient(270deg, #A374F8 0%, #8E5AFF 100%);
        color: #fff;
        border: none;
        border-radius: 4px;
        padding: 8px 16px;
        font-size: 14px;
        width: 120px;
        cursor: pointer;

        &:hover {
            opacity: 0.9;
        }
    }
}

.footer {
    background-color: #2d1b5a;
    color: #fff;
    padding: 40px 0 20px;

    .footer-container {
        max-width: 1200px;
        margin: 0 auto;
        padding: 0 20px;
    }

    .footer-logo {
        padding-top: 8px;

        img {
            height: 40px;
            width: auto;
        }
    }

    // 导航区
    .footer-nav {
        display: flex;
        justify-content: flex-start;

        gap: 80px;
    }

    .nav-column {
        text-align: left;
    }

    .column-title {
        font-size: 16px;
        font-weight: 600;
        margin-bottom: 16px;
        color: rgba(255, 255, 255, 0.9);
    }

    .nav-list {
        list-style: none;
        padding: 0;
        margin: 0;
    }

    .nav-item {
        font-size: 14px;
        color: rgba(255, 255, 255, 0.7);
        margin-bottom: 8px;
        cursor: pointer;

        &:hover {
            color: rgba(255, 255, 255, 0.9);
        }
    }

    .qrcode-desc {
        font-size: 14px;
        color: rgba(255, 255, 255, 0.7);
        margin-bottom: 8px;
    }

    .qrcode-img {
        width: 80px; // 二维码尺寸
        height: 80px;
        object-fit: contain;
        background-color: #fff;
        padding: 4px;
        border-radius: 4px;
    }

    .footer1-column {
        margin-top: 20px;
    }

    .footer-qrcode {
        display: flex;
        align-items: center;
        justify-content: flex-start;
        gap: 12px;
    }

    // 版权区域
    .footer-copyright {
        max-width: 1200px;
        margin: 30px auto 0;
        padding: 0 20px;
        font-size: 12px;
        color: rgba(255, 255, 255, 0.5);
        text-align: center;
        padding-top: 20px;
    }

}

@media (max-width: 1200px) {
    .header .nav {
        width: 100%;

        .menu {
            gap: 16px;
        }

        .menu-item {
            font-size: 13px;
        }
    }
}

@media (max-width: 768px) {
    .header .nav {
        width: 100%;

        .menu {
            gap: 12px;
            display: none;
        }
    }
}
</style>
