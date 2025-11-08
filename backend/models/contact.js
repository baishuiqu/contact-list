const { DataTypes } = require('sequelize')
const sequelize = require('../config/db')

// 定义联系人模型（与前端提交的字段严格匹配）
const Contact = sequelize.define('Contact', {
  // id会自动生成（自增主键），无需手动定义
  name: {
    type: DataTypes.STRING(20), // 限制长度
    allowNull: false, // 不允许为空（与前端验证对应）
    validate: {
      notEmpty: true // 不允许空字符串
    }
  },
  phone: {
    type: DataTypes.STRING(11), // 限制为11位（手机号）
    allowNull: false,
    validate: {
      notEmpty: true,
      len: [11, 11] // 强制11位（与前端验证对应）
    }
  }
}, {
  // 表名固定为contacts（避免sequelize自动加复数）
  tableName: 'contacts',
  timestamps: true // 自动添加createdAt和updatedAt字段
})

// 同步模型到数据库（如果表不存在则创建）
Contact.sync({ alter: true }) // alter: true 自动更新表结构
  .then(() => console.log('✅ contacts表同步成功'))
  .catch(err => console.error('❌ 表同步失败:', err.message))

module.exports = Contact