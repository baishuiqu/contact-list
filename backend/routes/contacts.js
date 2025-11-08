const express = require('express')
const router = express.Router()
const Contact = require('../models/Contact')

// 1. 获取所有联系人
router.get('/', async (req, res) => {
  try {
    const contacts = await Contact.findAll()
    res.json(contacts)
  } catch (err) {
    res.status(500).json({ message: '获取列表失败', error: err.message })
  }
})

// 2. 获取单个联系人（编辑用）
router.get('/:id', async (req, res) => {
  try {
    const contact = await Contact.findByPk(req.params.id)
    if (!contact) {
      return res.status(404).json({ message: '联系人不存在' })
    }
    res.json(contact)
  } catch (err) {
    res.status(500).json({ message: '获取联系人失败', error: err.message })
  }
})

// 3. 添加联系人（核心修复：处理验证错误）
router.post('/', async (req, res) => {
  try {
    // 直接创建（模型的validate会自动验证）
    const newContact = await Contact.create(req.body)
    res.status(201).json(newContact) // 201表示创建成功
  } catch (err) {
    // 捕获模型验证错误（如字段为空、长度不符）
    if (err.name === 'SequelizeValidationError') {
      return res.status(400).json({
        message: '输入数据不符合要求',
        errors: err.errors.map(e => e.message)
      })
    }
    res.status(500).json({ message: '添加失败', error: err.message })
  }
})

// 4. 编辑联系人
router.put('/:id', async (req, res) => {
  try {
    const contact = await Contact.findByPk(req.params.id)
    if (!contact) {
      return res.status(404).json({ message: '联系人不存在' })
    }
    await contact.update(req.body)
    res.json(contact)
  } catch (err) {
    if (err.name === 'SequelizeValidationError') {
      return res.status(400).json({
        message: '输入数据不符合要求',
        errors: err.errors.map(e => e.message)
      })
    }
    res.status(500).json({ message: '编辑失败', error: err.message })
  }
})

// 5. 删除联系人
router.delete('/:id', async (req, res) => {
  try {
    const contact = await Contact.findByPk(req.params.id)
    if (!contact) {
      return res.status(404).json({ message: '联系人不存在' })
    }
    await contact.destroy()
    res.json({ message: '删除成功' })
  } catch (err) {
    res.status(500).json({ message: '删除失败', error: err.message })
  }
})

module.exports = router