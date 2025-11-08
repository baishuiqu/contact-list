<template>
  <div>
    <el-button type="primary" @click="$router.push('/add')">添加联系人</el-button>
    <el-table :data="contacts" border style="width: 100%; margin-top: 20px;">
      <el-table-column prop="id" label="ID" width="80" />
      <el-table-column prop="name" label="姓名" width="200" />
      <el-table-column prop="phone" label="电话" />
      <el-table-column label="操作" width="250">
        <template #default="scope">
          <el-button type="warning" size="small" @click="$router.push(`/edit/${scope.row.id}`)">编辑</el-button>
          <el-button type="danger" size="small" @click="deleteContact(scope.row.id)">删除</el-button>
        </template>
      </el-table-column>
    </el-table>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { ElMessage } from 'element-plus'
import axios from 'axios'

const contacts = ref([])

// 获取联系人列表（增强错误信息）
const fetchContacts = async () => {
  try {
    const res = await axios.get('http://localhost:3000/contacts')
    contacts.value = res.data
  } catch (error) {
    // 打印详细错误（方便排查）
    console.error('获取列表失败:', error.response?.data || error.message)
    ElMessage.error('获取联系人失败，请检查后端服务')
  }
}

// 删除联系人
const deleteContact = async (id) => {
  try {
    await axios.delete(`http://localhost:3000/contacts/${id}`)
    ElMessage.success('删除成功')
    fetchContacts() // 重新加载列表
  } catch (error) {
    console.error('删除失败:', error.response?.data || error.message)
    ElMessage.error('删除失败')
  }
}

// 页面加载时获取列表
onMounted(fetchContacts)
</script>