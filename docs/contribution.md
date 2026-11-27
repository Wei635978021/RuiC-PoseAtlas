# 贡献指南

感谢你为 RuiC-PoseAtlas 贡献姿势素材！请按以下步骤操作。

## 一、提交流程

1. Fork 本仓库
2. 新建分支，例如 `add/standing-003`
3. 将图片放入对应分类目录
4. 在 `data/manifest.json` 中追加元数据记录
5. 本地预览确认显示正常（仓库根目录运行 `python3 -m http.server 8000`）
6. 提交 Pull Request，并在描述中说明素材来源与授权情况

## 二、命名规范

- 文件名格式：`分类前缀-三位序号.扩展名`
- 分类前缀：`standing` / `sitting` / `squatting` / `kneeling` / `lying` / `dynamic` / `hands`
- 序号在该分类内顺延，不足三位补零，例如 `sitting-007.jpg`、`dynamic-012.webp`
- 全部使用小写英文、数字与连字符，不要出现空格或中文文件名

## 三、图片要求

| 项目 | 要求 |
| --- | --- |
| 格式 | JPG（照片）/ WebP（优先）/ PNG（仅透明素材） |
| 尺寸 | 长边建议 1200–1600 px，不小于 800 px |
| 体积 | 单张不超过 500 KB |
| 内容 | 姿势完整、焦点清晰，无明显水印与平台角标 |
| 合规 | 不包含侵权、色情、低俗或侵犯他人隐私的内容 |

## 四、manifest 条目示例

```json
{
  "id": "standing-003",
  "title": "侧身回望 · 四分之三侧",
  "path": "assets/poses/standing/standing-003.jpg",
  "category": "standing",
  "viewpoint": "three-quarter",
  "people": 1,
  "tags": ["侧身", "回望", "全身"],
  "placeholder": false,
  "source": "自摄 / 作者署名",
  "license": "CC-BY-SA-4.0",
  "addedAt": "2026-11-27"
}
```

字段完整定义见 [metadata-schema.md](./metadata-schema.md)。

## 五、标签编写建议

- 使用简洁中文名词，2–6 个字为宜，例如 `奔跑`、`叉腰`、`手部`
- 优先复用已有标签，避免近义词重复（如同时出现 `跑` 与 `奔跑`）
- 每张图建议 2–5 个标签，至少包含一个动作描述标签

## 六、替换占位图

仓库初始素材为占位图（`placeholder: true`）。替换真实图片时：

1. 用同名文件覆盖，或删除旧 SVG 后放入新图
2. 更新该条记录的 `path`（如扩展名变化）、`placeholder` 改为 `false`
3. 补全 `source` 字段
