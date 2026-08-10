# 许可与来源边界

## 结论

Course Producer 是独立原创实现。它研究了 [dontbesilent2025/dbskill](https://github.com/dontbesilent2025/dbskill) 的产品结构，但不复制该仓库的受限内容。

学习科学检查改编自 MIT 许可的
[`mattpocock/skills`](https://github.com/mattpocock/skills/tree/84fdeffd12f2ee307994d1eb6feb48173b6e0502/skills/productivity/teach)
`teach` Skill，固定 commit `84fdeffd12f2ee307994d1eb6feb48173b6e0502`，Copyright
(c) 2026 Matt Pocock。只采用学员起点、检索、间隔、交错和反馈判断，不复制其 HTML
lesson、组件库或学习工作区结构。

知识图查询兼容 [Graphify](https://github.com/Graphify-Labs/graphify/tree/09a34ad87a6c522757da1bfb8c2c209e523a4e55) 的 Apache-2.0 图格式与 CLI，研究固定 commit `09a34ad87a6c522757da1bfb8c2c209e523a4e55`。本仓库不复制或打包 Graphify 代码，只把它作为可选外部查询运行时。

书籍处理模式改编自 MIT 许可的
[`coreyhaines31/makerskills`](https://github.com/coreyhaines31/makerskills/tree/17218de201e94f7aebe8b0ddfb507175caf37343/skills/read-book)
`read-book` Skill，固定 commit `17218de201e94f7aebe8b0ddfb507175caf37343`，Copyright
(c) 2026 Corey Haines。只采用章节笔记、全书摘要、短引文和自测
四种用途分流，并按课程证据链重新设计覆盖状态；不复制上游 Skill、Claude 路径、工具
安装命令或 Second Brain 工作流。

dbskill 当前采用 CC BY-NC 4.0。其“主路由 + 多个细分 Skill + 文件型知识库”的公开结构可用于理解一种架构思路；其具体 `SKILL.md`、知识原子、方法论文档、脚本、图片和文案不进入 Course Producer。

## 来源分层

| 类别 | 可进入本仓库的内容 | 处理规则 |
|---|---|---|
| 用户指定的四个本地课程 Skill | 课程方法、流程、质量标准、命令模式 | 重写并按新边界拆分，保留来源记录 |
| 用户后续提供的课程业务材料 | 仅在用户明确要求沉淀时进入通用知识库 | 默认只用于当前课程项目 |
| dbskill | 架构研究结论 | 只记录“借鉴实现”决策，不复制内容 |
| 已安装伴随 Skills | 调用接口和兼容说明 | 不把伴随 Skill 文件打进本仓库 |
| 平台与 CLI 文档 | 必要命令和验证模式 | 只保留最小、可验证的操作说明 |
| `mattpocock/skills` | MIT 教学判断 | 保留来源与固定 commit，按现有课程阶段改编 |
| `coreyhaines31/makerskills` | MIT 书籍处理模式 | 保留来源与固定 commit，只改编到材料摄取和知识萃取 |

## dbskill 研究结论

截至 2026-07-20 研究上游 `v2.18.0` 时，公开仓库表现为：

- 一个统一入口负责读取上下文与动态路由；
- 多个 Skill 各自完成细分任务；
- `知识库/` 下使用 Markdown、JSONL 和词典；
- 构建工具把 Skills 与它们引用的知识文件打包；
- 用户状态保存在本地文件而不是远程服务。
- 目标澄清、问题约束、文件夹知识治理、分批结构化、交互学习和追加式决策记录分别由独立 Skill 处理。

本项目采用“借鉴局部”的结论：

- 采用主路由、原子 Skill、知识库分层和本地状态的思想；
- 为课程生产重新设计所有职责、协议、文件结构和文本；
- 只把这些 Skill 指向的通用问题映射到课程场景；成果契约、问题契约、材料权威状态和试讲反馈协议均为本项目原创表达；
- 不复制其路由表、知识字段内容、构建代码或发布文案；
- 不把 dbskill 作为运行时依赖。

## 后续发布规则

- 发布前重新核对本仓库全部文件的来源。
- 知识原子必须带 `source` 字段。
- 不能确认再分发权的外部材料，只保留引用或调用说明。
- 本地密钥、token、课程客户材料和真实项目状态不得提交。
- 根级许可证只能覆盖本仓库原创内容，不能改变外部工具或用户材料的原有权利。
