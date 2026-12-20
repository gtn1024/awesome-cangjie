import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import yaml from 'js-yaml'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const yamlPath = path.join(__dirname, '../projects.yaml')
const jsonPaths = [
  path.join(__dirname, '../public/data/projects.json'),
  path.join(__dirname, '../src/data/projects.json'),
]

// 确保目录存在
for (const jsonPath of jsonPaths) {
  const outputDir = path.dirname(jsonPath)
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true })
  }
}

try {
  // 读取 YAML 文件
  const yamlContent = fs.readFileSync(yamlPath, 'utf8')
  const data = yaml.load(yamlContent)

  // 判断 yaml 中，id 是否唯一
  const cids = new Set()
  for (const item of data.categories) {
    if (cids.has(item.id)) {
      throw new Error(`分类 ID 重复: ${item.id}`)
    }
    cids.add(item.id)
  }
  const pids = new Set()
  for (const item of data.projects) {
    if (pids.has(item.id)) {
      throw new Error(`项目 ID 重复: ${item.id}`)
    }
    pids.add(item.id)
    if (item.package !== undefined) {
      const names = Array.isArray(item.package) ? item.package : [item.package]
      if (!names.length || names.some(name => typeof name !== 'string' || !name || name.trim() !== name)) {
        throw new Error(`项目 ${item.id} 的 package 必须是非空包名或非空包名数组，包名首尾不能有空格`)
      }
      if (new Set(names).size !== names.length) {
        throw new Error(`项目 ${item.id} 的 package 包名重复`)
      }
    }
  }

  // 写入 JSON 文件
  const jsonContent = JSON.stringify(data, null, 2)
  for (const jsonPath of jsonPaths) {
    fs.writeFileSync(jsonPath, jsonContent, 'utf8')
  }
}
catch (error) {
  console.error('转换失败:', error)
  process.exit(1)
}
