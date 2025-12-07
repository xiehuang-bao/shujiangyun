<template>
    <el-dialog :model-value="showDialog" title="预约演示" @update:model-value="updateShowDialog" center
        class="custom-dialog" @close="handleClose" append-to-body="true">
        <form class="custom-form" @submit.prevent="submitForm">
            <!-- 联系人 -->
            <div class="form-item">
                <label class="form-label">联系人<span class="required-star">*</span></label>
                <input type="text" v-model="form.contact" placeholder="请输入您的名字或公司名称" class="form-input">
            </div>
            <!-- 联系电话 -->
            <div class="form-item">
                <label class="form-label">联系电话<span class="required-star">*</span></label>
                <input type="tel" v-model="form.phone" placeholder="请输入您的联系电话" class="form-input">
            </div>
            <!-- 备注 -->
            <div class="form-item">
                <label class="form-label">备注</label>
                <textarea v-model="form.remark" placeholder="请输入您的需求，我们会尽快与您联系" class="form-textarea"
                    rows="3"></textarea>
            </div>
        </form>
        <template #footer>
            <el-button type="primary" @click="submitForm" class="custom-submit-btn">提交</el-button>
        </template>
    </el-dialog>
</template>
<script setup>
import { reactive, ref } from 'vue'

const props = defineProps({
    showDialog: Boolean
})
const emit = defineEmits(['update:showDialog', 'close'])

const form = reactive({
    contact: '',
    phone: '',
    remark: ''
})

// 关闭弹窗
const handleClose = () => {
    emit('update:showDialog', false)
    emit('close')
}

// 提交表单
const submitForm = () => {
    console.log('表单数据:', form)
    // 这里可以添加提交逻辑
    handleClose()
}
</script>
<style lang="scss">
.custom-dialog {
    display: fixed;
    max-width: 780px;
    padding: 24px 16px;
    z-index: 9999 !important;

    .el-dialog__wrapper {
        overflow: hidden;
    }

    .el-dialog__body {
        margin: 48px 48px 0;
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

        .required-star {
            font-family: PingFangSC, PingFang SC;
            font-weight: 500;
            font-size: 14px;
            color: #FF0000;
            line-height: 20px;
            text-align: left;
            font-style: normal;
        }
    }

    .form-input {
        height: 48px;

        &::placeholder {
            font-family: PingFangSC, PingFang SC;
            font-weight: 400;
            font-size: 14px;
            color: #CCCCCC;
            line-height: 20px;
            text-align: left;
            font-style: normal;
        }
    }

    .form-textarea {
        height: 124px;
        resize: none;

        &::placeholder {
            font-family: PingFangSC, PingFang SC;
            font-weight: 400;
            font-size: 14px;
            color: #CCCCCC;
            line-height: 20px;
            text-align: left;
            font-style: normal;
        }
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
</style>