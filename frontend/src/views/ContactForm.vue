<template>
  <el-form :model="form" :rules="rules" ref="formRef" label-width="100px" style="max-width: 500px;">
    <el-form-item label="姓名" prop="name">
      <el-input v-model="form.name" placeholder="请输入姓名" />
    </el-form-item>
    <el-form-item label="电话" prop="phone">
      <el-input v-model="form.phone" placeholder="请输入电话" />
    </el-form-item>
    <el-form-item>
      <el-button type="primary" @click="submitForm">提交</el-button>
      <el-button @click="$router.push('/')">取消</el-button>
    </el-form-item>
  </el-form>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { ElMessage } from 'element-plus'
import axios from 'axios'
import { useRoute, useRouter } from 'vue-router'

const formRef = ref(null)
const route = useRoute()
const router = useRouter()
const isEdit = !!route.params.id // 更可靠的编辑状态判断
const form = ref({
  name: '',
  phone: ''
})

// 表单验证规则
const rules = {
  name: [
    { required: true, message: '请输入姓名', trigger: 'blur' },
    { min: 1, max: 20, message: '姓名长度1-20字符', trigger: 'blur' }
  ],
  phone: [
    { required: true, message: '请输入电话', trigger: 'blur' },
    { min: 11, max: 11, message: '请输入11位手机号', trigger: 'blur' } // 简单验证
  ]
}

// 编辑时获取联系人信息
const fetchContact = async () => {
  try {
    const res = await axios.get(`http://localhost:3000/contacts/${route.params.id}`)
    form.value = res.data
  } catch (error) {
    console.error('获取联系人失败:', error.response?.data || error.message)
    ElMessage.error('加载联系人信息失败')
  }
}

// 提交表单（核心修复：确保请求体正确，错误信息详细）
const submitForm = async () => {
  // 先验证表单
  if (!await formRef.value.validate()) return

  try {
    if (isEdit) {
      // 编辑：PUT请求
      await axios.put(`http://localhost:3000/contacts/${route.params.id}`, form.value)
      ElMessage.success('编辑成功')
    } else {
      // 添加：POST请求（确保数据格式正确）
      await axios.post('http://localhost:3000/contacts', {
        name: form.value.name.trim(), // 去除空格
        phone: form.value.phone.trim()
      })
      ElMessage.success('添加成功')
    }
    router.push('/') // 跳转回列表页
  } catch (error) {
    // 打印后端返回的具体错误（关键排查点）
    console.error('提交失败:', error.response?.data || error.message)
    ElMessage.error(isEdit ? '编辑失败' : '添加失败')
  }
}

// 编辑页加载时获取数据
onMounted(() => {
  if (isEdit) {
    fetchContact()
  }
})
</script>