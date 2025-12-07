<template>
    <!-- 新闻详情页 -->
    <section class="news-detail-page">
        <!-- 左上角标签导航 -->
        <div class="detail-breadcrumb">
            <a href="/news" class="crumb-item">政策法规</a>
            <span class="crumb-separator">></span>
            <span class="crumb-item">资讯详情</span>
        </div>
        <!-- 新闻标题+时间 -->
        <div class="detail-header">
            <h1 class="detail-title">{{ title }}</h1>
            <p class="detail-time"> {{ dayjs(data * 1000).format('YYYY-MM-DD HH:mm:ss') }}</p>
        </div>
        <!-- 新闻内容（含图片） -->
        <div class="detail-content" v-html="md.render(content)">
        </div>
    </section>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import dayjs from 'dayjs';
import markdownit from 'markdown-it'
import { useRoute } from 'vue-router';
// 接收路由参数
const route = useRoute();
// const img = route.query.img;
const title = route.query.title;
const data = route.query.data;
const content = route.query.content;
const md = markdownit()
console.log(title, data, content);


onMounted(() => {
});


onMounted(() => {
    window.scrollTo(0, 0)
});
</script>

<style scoped lang="scss">
.news-detail-page {
    max-width: 1000px;
    margin: 64px auto;
    padding: 40px 20px;
}

.detail-breadcrumb {
    font-size: 14px;
    color: #999;
    margin-bottom: 24px;

    .crumb-item {
        color: #8E5AFF;
        text-decoration: none;

        &:hover {
            text-decoration: underline;
        }
    }

    .crumb-separator {
        margin: 0 8px;
        color: #ccc;
    }
}

// 标题+时间区域
.detail-header {
    text-align: center;
    margin-bottom: 32px;

    .detail-title {
        margin-bottom: 16px;
        height: 27px;
        font-family: PingFangSC, PingFang SC;
        font-weight: 500;
        font-size: 20px;
        color: #222222;
        line-height: 27px;
        text-align: center;
        font-style: normal;
    }

    .detail-time {
        font-weight: 400;
        font-size: 14px;
        color: #666666;
        line-height: 20px;
        text-align: center;
        font-style: normal;
    }
}

// 加载中样式
.loading {
    text-align: center;
    padding: 80px 0;
    color: #8E5AFF;
}

// 无数据样式
.no-data {
    text-align: center;
    padding: 80px 0;
    color: #999;
}

.detail-content {
    font-weight: 400;
    font-size: 14px;
    color: #666666;
    line-height: 26px;
    text-align: left;
    font-style: normal;

    p {
        margin-bottom: 20px;
    }

    :deep(img) {
        max-width: 561px !important;
        height: auto !important;
        margin: 32px auto !important;
        display: block !important;
    }
}

.detail-content {
    font-weight: 400;
    font-size: 14px;
    color: #666666;
    line-height: 26px;
    text-align: left;
    font-style: normal;

    p {
        margin-bottom: 20px;

        :deep(img) {
            max-width: 561px;
            height: auto;
            margin: 32px auto;
            display: block;
        }
    }
}

.news-pic {
    display: block;
    max-width: 561px;
    height: auto;
    margin: 32px auto;
}

// 响应式适配
@media (max-width: 768px) {
    .news-detail-page {
        padding: 30px 16px;
    }

    .detail-title {
        font-size: 20px;
    }

    .detail-content {
        font-size: 14px;
        line-height: 1.8;
    }
}
</style>