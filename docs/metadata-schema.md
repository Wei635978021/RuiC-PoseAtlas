# manifest 元数据结构说明

清单文件位于 `data/manifest.json`，网站启动时读取该文件渲染全部内容。

## 顶层字段

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `schemaVersion` | number | 清单结构版本，当前为 `1` |
| `updatedAt` | string | 清单最近更新日期，格式 `YYYY-MM-DD` |
| `categories` | object | 分类键与中文标签、素材目录的映射 |
| `categories` | object | 分类键与中文标签、素材目录的映射 |
| `viewpoints` | object | 视角键与中文标签的映射 |
| `poses` | array | 姿势记录列表，每项为一个 pose 对象 |

## pose 对象字段

| 字段 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `id` | string | 是 | 全局唯一编号，与文件名保持一致，如 `standing-001` |
| `title` | string | 是 | 展示名称，建议包含动作与视角，如 `自然站立 · 正面` |
| `path` |string | 是 | 图片相对仓库根目录的路径 |
| `path` | string | 是 | 图片相对仓库根目录的路径 |
| `category` | string | 是 | 分类键，必须存在于顶层 `categories` |
| `viewpoint` | string | 是 | 视角键，必须存在于顶层 `viewpoints` |
| `people` | number | 是 | 画面人数，单人填 `1`，双人填 `2`，多人填 `3` 或更大值 |
| `tags` | string[] | 是 | 标签数组，2–5 个中文短词 |
| `placeholder` | boolean | 是 | 是否为占位示意图；真实素材填 `false` |
| `source` | string | 否 | 素材来源或作者署名，未知可留空 |
| `license` | string | 是 | 素材许可协议，固定填 `CC-BY-SA-4.0` |
| `addedAt` | string | 是 | 添加日期，格式 `YYYY-MM-DD` |

## 枚举值

### category（分类）

| 键 | 中文 | 目录 |
| --- | --- | --- |
| `standing` | 站姿 | 资产目录 |
| `sitting` | 坐姿 | 资产目录 |
| `squatting` | 蹲姿 | 资产目录 |
| `kneeling` | 跪姿 | 资产目录 |
| `lying` | 卧姿 | 资产目录 |
| `dynamic` | 动态 | 资产目录 |
| `hands` | 手部 | 资产目录 |

### viewpoint（视角）

| 键 | 中文 |
| --- | --- |
| `front` | 正面 |
| `side` | 侧面 |
| `back` | 背面 |
| `three-quarter` | 四分之三侧 |
| `top` | 俯视 |

## 校验要点

提交前请确认：

- JSON 语法合法（无尾逗号、引号配对正确）
- 所有 `id` 唯一，所有 `path` 指向的文件真实存在
- `category` 与 `viewpoint` 均使用枚举键，不要直接写中文
- 日期使用 `YYYY-MM-DD` 格式
