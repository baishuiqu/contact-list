<template>
  <div class="container">
    <el-button type="primary" @click="$router.push('/add')">添加联系人</el-button>
    <el-table :data="contacts" style="width: 100%; margin-top: 20px;">
      <el-table-column prop="id" label="ID" width="100" />
      <el-table-column prop="name" label="姓名" />
      <el-table-column prop="phone" label="电话" />
      <el-table-column label="操作" width="200">
        <template #default="scope">
          <el-button type="primary" size="small" @click="$router.push(`/edit/${scope.row.id}`)">编辑</el-button>
          <el-button type="danger" size="small" @click="deleteContact(scope.row.id)">删除</el-button>
        </template>
      </el-table-column>
    </el-table>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { getContacts, deleteContact } from '../api/contact';
import { ElMessage } from 'element-plus';
import { useRouter } from 'vue-router';

const contacts = ref([]);
const router = useRouter();

onMounted(async () => {
  const res = await getContacts();
  contacts.value = res.data;
});

const deleteContact = async (id) => {
  await deleteContact(id);
  ElMessage.success('删除成功');
  const res = await getContacts();
  contacts.value = res.data;
};
</script>