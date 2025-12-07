<template>
    <div class="new">
        <div class="banner">
            <div class="banner-container">
                <div class="text-section">
                    <h1 class="main-title">新闻动态</h1>
                    <h2 class="sub-title">了解行业最新消息，助您高效应对 复杂工程</h2>
                </div>
            </div>
        </div>
        <!-- 新闻页列表区域 -->
        <section class="news-page">
            <div class="news-tabs">
                <div class="tab-item" :class="{ active: activeTab === 'policy' }" @click="handleTabClick('policy')">
                    政策法规
                </div>
                <div class="tab-item" :class="{ active: activeTab === 'dynamic' }" @click="handleTabClick('dynamic')">
                    行业动态
                </div>
                <div class="tab-item" :class="{ active: activeTab === 'guide' }" @click="handleTabClick('guide')">
                    行业指南
                </div>
                <div class="tab-item" :class="{ active: activeTab === 'case' }" @click="handleTabClick('case')">
                    行业案例
                </div>
                <div class="tab-item" :class="{ active: activeTab === 'international' }"
                    @click="handleTabClick('international')">
                    国际资讯
                </div>
            </div>
            <div class="new-container">
                <div class="news-list">
                    <div class="news-item" v-for="(item, index) in newsList" :key="index">
                        <!-- 新闻图片 -->
                        <div class="news-img" @click="gotodetail(item)">
                            <img :src="item.picture" :alt="item.title" />
                        </div>
                        <!-- 新闻内容 -->
                        <div class="news-content">
                            <h3 class="news-title" @click="gotodetail(item)">{{ item.title }}</h3>
                            <p class="news-date">
                                {{ dayjs(item.update_time * 1000).format('YYYY-MM-DD HH:mm:ss') }}
                            </p>
                            <p class="news-desc" @click="gotodetail(item)">{{ item.content }}</p>
                            <a href="javascript:;" class="news-btn" @click="gotodetail(item)">
                                <div class="news-more-link">了解详情</div>
                                <span class="d-arrow-r"></span>
                            </a>

                        </div>
                    </div>
                </div>
            </div>
        </section>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import axios from 'axios';
import dayjs from 'dayjs';
import { useRouter } from 'vue-router';
const router = useRouter();
const activeTab = ref('policy');
// 新闻数据
const newsList = ref([]);
// 标签类型映射
const tabTypeMap = {
    'policy': '1',      // 政策法规 - 1
    'dynamic': '2',     // 行业动态 - 2
    'guide': '3',       // 行业指南 - 3
    'case': '4',        // 行业案例 - 4
    'international': '5' // 国际资讯 - 5
};
// 点击标签处理函数
const handleTabClick = async (tab) => {
    activeTab.value = tab;
    await fetchNewsData();
};
const fetchNewsData = async () => {
    try {
        // 根据当前激活的标签获取对应的type参数
        const type = tabTypeMap[activeTab.value];
        // 发起请求
        const response = await axios.get('https://51.plus/api/Home/get_news', {
            params: {
                type: type
            },
        });
        console.log(response);

        if (response.data && response.data.data) {
            newsList.value = response.data.data
            console.log(newsList.value);
        } else {
            newsList.value = [];
        }
    } catch (error) {
        console.error('获取新闻数据失败:', error);
        newsList.value = [];
    }
};
const gotodetail = (item) => {
    router.push({
        path: '/detail',
        query: {
            img: item.picture,
            title: item.title,
            data: item.update_time,
            content: item.content
        }
    });
};
onMounted(() => {
    fetchNewsData();
    window.scrollTo(0, 0)
});
</script>

<style scoped lang="scss">
.banner {
    width: 100%;
    height: 540px;
    margin-top: 64px;
    background: url('../assets/news/news-bg.png') no-repeat center/cover;
    background-color: #f8f5ff;
    position: relative;

    .banner-container {
        max-width: 1200px;
        height: 100%;
        margin: 0 auto;
        display: flex;
        align-items: center;
        justify-content: flex-start;
        /* 桌面端文字靠左 */
        gap: 40px;
        background-size: auto 80%;
        /* 背景图高度80%容器，宽度自适应 */
    }

    // 文字区域（桌面端样式）
    .text-section {
        margin-left: 20px;

        .main-title {
            font-family: PingFangSC, PingFang SC;
            font-size: 48px;
            font-weight: 500;
            color: #222;
            line-height: 67px;
            text-align: left;
        }

        .sub-title {
            width: 510px;
            height: 96px;
            font-family: PingFangSC, PingFang SC;
            font-weight: 400;
            font-size: 34px;
            color: #222222;
            line-height: 48px;
            text-align: left;
            font-style: normal;
        }
    }
}

.news-page {
    max-width: 1200px;
    margin: 0 auto;
    padding: 40px 0;
}

.news-tabs {
    display: flex;
    flex-wrap: wrap;
    gap: 20px;
    margin-bottom: 32px;
    justify-content: center;
}

.tab-item {
    font-family: PingFangSC, PingFang SC;
    font-weight: 400;
    font-size: 22px;
    color: #222222;
    line-height: 30px;
    text-align: left;
    font-style: normal;
    padding: 12px 20px;
    background: rgba(142, 90, 255, 0.05);
    border-radius: 8px;


    cursor: pointer;
    transition: all 0.3s ease;

    // &:hover {
    //     border-color: #8E5AFF;
    //     color: #8E5AFF;
    // }

    &.active {
        color: #FFFFFF;
        background: linear-gradient(270deg, #B795F4 0%, #8E5AFF 100%);
    }
}

// 新闻列表
.news-list {
    display: flex;
    flex-direction: column;
    padding: 0 20px;
    gap: 24px;
}

.news-container {
    max-width: 1200px;
    margin: 0 auto;
}

// 单条新闻项（左图右文）
.news-item {
    display: flex;
    justify-content: center;
    flex-wrap: wrap;
    padding-bottom: 24px;
    border-bottom: 1px solid #eee;
    transition: transform 0.3s ease;
    align-items: stretch;
    max-width: 100%;
    gap: 54px;

    // 新闻图片
    .news-img {
        width: 100%;
        max-width: 430px;
        max-height: 249px;
        flex-shrink: 0;
        border-radius: 8px;
        overflow: hidden;
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);

        img {
            width: 100%;
            height: 100%;
            object-fit: cover;
            transition: transform 0.5s ease;
        }

        &:hover img {
            transform: scale(1.05);
        }
    }

    // 新闻内容区
    .news-content {
        flex: 1;
        display: flex;
        flex-direction: column;
        min-height: 249px;
        min-width: 300px;
        height: 100%;

        .news-title {
            font-size: 18px;
            font-weight: 600;
            color: #333;
            margin: 0;
            line-height: 1.4;
            transition: color 0.3s ease;

            &:hover {
                color: #8E5AFF;
            }
        }

        .news-date {
            font-size: 14px;
            color: #999;
            margin: 12px 0 9px;
            font-family: PingFangSC, PingFang SC;
        }

        .news-desc {
            font-size: 14px;
            color: #666;
            line-height: 1.7;
            margin-bottom: 16px;
            display: -webkit-box;
            -webkit-line-clamp: 4;
            -webkit-box-orient: vertical;
            overflow: hidden;
        }

        .news-btn {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            padding: 6px 16px;
            background-color: #8E5AFF;
            color: #fff;
            border-radius: 4px;
            font-size: 14px;
            text-decoration: none;
            transition: all 0.3s ease;
            align-self: flex-start;
            margin-top: auto;

            &:hover {
                background-color: #7b48e0;
                transform: translateX(3px);
            }
        }

        .news-more-link {
            font-family: PingFangSC, PingFang SC;
            font-weight: 400;
            display: inline-block;
        }

        .d-arrow-r {
            width: 12px;
            height: 12px;
            background-image: url("../assets/right-arrow.png");
            background-size: 100% 100%;
            background-repeat: no-repeat;
            background-position: center;
            display: inline-block;
            margin-left: 4px;
            flex-shrink: 0;
        }
    }

    &:last-child {
        border-bottom: none;
    }
}

@media (max-width: 1024px) {
    .banner {
        height: auto;
        min-height: 400px;
        padding: 60px 20px;

        .banner-container {
            justify-content: center;
            text-align: center;
            gap: 20px;
        }

        .text-section {
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            text-align: center;
            width: 100%;

            .main-title {
                text-align: center;
                font-size: 40px;
                line-height: 1.3;
            }

            .sub-title {
                text-align: center;
                width: 100%;
                max-width: 600px;
                height: auto;
                font-size: 28px;
                line-height: 1.4;
                margin: 0 auto;
            }
        }
    }

    .news-item {
        .news-img {
            max-width: 350px;
            height: 220px;
        }

        .news-content {
            min-height: 220px;
        }
    }
}

@media (max-width: 768px) {
    .news-item {
        flex-direction: column;

        .news-img {
            max-width: 100%;
            height: 200px;
        }

        .news-content {
            min-height: auto;
            min-width: auto;
            padding-left: 0;
        }
    }
}
</style>