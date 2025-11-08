const { Sequelize } = require('sequelize')

// 数据库配置（请替换为你的MySQL信息）
const sequelize = new Sequelize(
  'contacts_db',    // 数据库名（必须已创建）
  'root',           // 用户名
  '040708',         // 你的MySQL密码（之前确认的密码）
  {
    host: 'localhost',
    port: 3306,      // 明确指定端口（默认3306，防止端口冲突）
    dialect: 'mysql',
    logging: false   // 关闭SQL日志（减少干扰）
  }
)

// 测试连接（输出详细错误）
sequelize.authenticate()
  .then(() => console.log('✅ 数据库连接成功'))
  .catch(err => {
    console.error('❌ 数据库连接失败:', err.message)
    console.error('请检查：1. MySQL是否启动 2. 密码是否正确 3. 数据库是否存在')
  })

module.exports = sequelize