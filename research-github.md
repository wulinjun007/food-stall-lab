# 餐食、净菜与创意摆摊：GitHub 工作流初筛与原榜

检索日：2026-12-13（北京时间）。统一样题：[下载 7 天虚构销售样本 CSV](./synthetic-sales.csv)。输入包含日期、品类、销量、售价、原料、包材、配送、损耗分摊与日固定费用；输出经营复盘、单位贡献和需人工确认的备货清单。通过标准：算术可人工复核、缺失字段明确标注、不自动下单；超时保留已完成结果、重试不重复外部操作须实际测试。

样本核算结果：7 天销量 **210 份**；单价 25 元，单位可变成本 9 + 1 + 2 + 1 = 13 元，单位贡献 **12 元**；日固定费用 360 元，日盈亏平衡销量 **30 份**。7 天收入 **5,250 元**、可变成本 **2,730 元**、贡献总额 **2,520 元**、固定费用 **2,520 元**，两者相抵后为 **0 元**。这是按样本列出的成本计算的模拟结果，不是完整会计净利润或真实经营表现。

本次初筛依据 README 与仓库元数据；另用本地模型和 Agno 做了有限试跑。**没有进行真实交易，也没有验证完整代理交接或故障恢复**；下列是待验证初筛，不是完整的 20 项实测排行。通用框架和本地模型服务只承接部分环节。代码、业务许可、收费、部署环境、实际模型调用位置与外发数据，使用前分别核查。

候选取自仓库搜索与已知项目的 README 复核。实际查询包括英文 `restaurant point of sale`、`topic:ai-agent`，以及中文 `餐饮 管理`、`本地 智能体 工作流`；后两项分别按 Star 降序查看前 10。中文结果中 [fuint](https://github.com/fushengqian/fuint) 和 [fuintCatering](https://github.com/fushengqian/fuintCatering) 提供本土餐饮收银候选，但尚未验证能否免费部署、是否适合摆摊或 AI 协作，未纳入上方代理初筛。排除已归档且未提供持续维护证据的 Flowise、AutoGen 和 TaskWeaver，补入只覆盖局部阶段的框架。候选并非覆盖全部 GitHub 项目。

评分：各项 0–10，顺序为业务适配（40%）、本地与远程协同（30%）、追踪与恢复（20%）、维护与许可（10%）；总分是加权和。公开资料不足按保守值估计；评分是研究者初筛判断，不表示已逐项实测或授权可商用。维护及许可项综合最近提交与 README、许可证可辨识程度，许可相容性需要逐项目复核。分值采用研究者主观估计：0 表示无可见关联或能力，10 表示资料显示较完整且较适合；中间分仅用于初筛，并非客观测量，也不能由本文证据独立精确复算。加权总分保留一位小数后同分按抓取时 Star 排序。README Blob SHA 用于固定所见文档版本，commit SHA 用于检出；两者不相同。

| 排名 | 项目 | 业务 / 协同 / 恢复 / 维护 | 初筛总分 | 状态 |
|---:|---|---|---:|---|
| 1 | [n8n-io/n8n](https://github.com/n8n-io/n8n) | 7 / 8 / 8 / 7 | 7.5 | README 可见；未试跑 |
| 2 | [langgenius/dify](https://github.com/langgenius/dify) | 7 / 8 / 7 / 7 | 7.3 | README 可见；未试跑 |
| 3 | [agno-agi/agno](https://github.com/agno-agi/agno) | 6 / 7 / 9 / 8 | 7.1 | 有限试跑；交接未完成 |
| 4 | [langflow-ai/langflow](https://github.com/langflow-ai/langflow) | 6 / 8 / 6 / 8 | 6.8 | README 可见；未试跑 |
| 5 | [langchain-ai/langgraph](https://github.com/langchain-ai/langgraph) | 5 / 7 / 9 / 8 | 6.7 | README 可见；未试跑 |
| 6 | [activepieces/activepieces](https://github.com/activepieces/activepieces) | 7 / 7 / 6 / 6 | 6.7 | README 可见；未试跑 |
| 7 | [Mintplex-Labs/anything-llm](https://github.com/Mintplex-Labs/anything-llm) | 6 / 8 / 5 / 8 | 6.6 | README 可见；未试跑 |
| 8 | [LibreChat-AI/LibreChat](https://github.com/LibreChat-AI/LibreChat) | 5 / 8 / 7 / 8 | 6.6 | README 可见；未试跑 |
| 9 | [crewAIInc/crewAI](https://github.com/crewAIInc/crewAI) | 5 / 7 / 7 / 8 | 6.3 | README 可见；未试跑 |
| 10 | [iOfficeAI/AionUi](https://github.com/iOfficeAI/AionUi) | 5 / 8 / 5 / 8 | 6.2 | README 可见；未试跑 |
| 11 | [node-red/node-red](https://github.com/node-red/node-red) | 6 / 5 / 6 / 8 | 5.9 | README 可见；未试跑 |
| 12 | [run-llama/llama_index](https://github.com/run-llama/llama_index) | 5 / 6 / 6 / 8 | 5.8 | README 可见；未试跑 |
| 13 | [OpenBMB/ChatDev](https://github.com/OpenBMB/ChatDev) | 5 / 6 / 6 / 8 | 5.8 | README 可见；未试跑 |
| 14 | [deepset-ai/haystack](https://github.com/deepset-ai/haystack) | 5 / 6 / 6 / 8 | 5.8 | README 可见；未试跑 |
| 15 | [lobehub/lobehub](https://github.com/lobehub/lobehub) | 5 / 7 / 5 / 6 | 5.7 | README 可见；未试跑 |
| 16 | [open-webui/open-webui](https://github.com/open-webui/open-webui) | 4 / 8 / 5 / 6 | 5.6 | README 可见；未试跑 |
| 17 | [camel-ai/camel](https://github.com/camel-ai/camel) | 4 / 6 / 6 / 8 | 5.4 | README 可见；未试跑 |
| 18 | [microsoft/semantic-kernel](https://github.com/microsoft/semantic-kernel) | 4 / 6 / 5 / 8 | 5.2 | README 可见；未试跑 |
| 19 | [OpenHands/OpenHands](https://github.com/OpenHands/OpenHands) | 3 / 7 / 5 / 8 | 5.1 | README 可见；未试跑 |
| 20 | [ollama/ollama](https://github.com/ollama/ollama) | 3 / 8 / 3 / 8 | 5.0 | 本地推理试跑；非编排验证 |

## 逐项机制示意与复现入口

下列图均为根据 README 用中文重绘的**机制示意**，不是官方界面截图。除后文所述本地模型与 Agno 的有限试跑外，演示任务及失败恢复分支尚未完成验证；检出命令只取得指定代码，并不等于安装完成或通过测试。随后打开该项目 README 按当前环境安装，输入统一样本，逐项人工核验算术、模型位置与异常恢复。所有仓库均未接入真实订单。20 个固定提交均通过 GitHub API 读取到 README 且 Blob SHA 与记录一致；20 个远端中 19 个在当前环境 `git ls-remote` 成功，Ollama 因环境中的镜像重写返回 403，故其检出命令目前未能在本环境验证。

### 1. [n8n-io/n8n](https://github.com/n8n-io/n8n)

**机制示意：** `脱敏销售 CSV → 表单与 CSV 进入工作流，人工复核日报 → 人工核对 → 复盘／备货草稿`

依据：[固定版本 README](https://github.com/n8n-io/n8n/blob/62f9362faa80d5e1bc160641f6c78eebc75050ef/README.md)（README 文件 Blob SHA `2d2053d58750e70ca43f946ab75a6ec5d532f87c`）；仓库默认分支提交 `62f9362faa80d5e1bc160641f6c78eebc75050ef`；许可识别 `NOASSERTION`。本地部署和多供应商由 README 可见；跨模型交接、重试幂等未核验。证据等级：源码或文档可见；实际效果、运行时间与人工修改量未验证。

```bash
git clone https://github.com/n8n-io/n8n.git
cd n8n
git checkout 62f9362faa80d5e1bc160641f6c78eebc75050ef
```

试跑输入与通过条件：按 README 安装后输入统一样题，执行“表单与 CSV 进入工作流，人工复核日报”，核对合计、缺失字段与人工批准；本地／远程模型和超时后恢复是否支持以实际测试为准。

### 2. [langgenius/dify](https://github.com/langgenius/dify)

**机制示意：** `脱敏销售 CSV → 将售卖记录送入可视化 AI 工作流并生成建议 → 人工核对 → 复盘／备货草稿`

依据：[固定版本 README](https://github.com/langgenius/dify/blob/1e17da8bd1b4d160431a9d9cee933c7acf0b91d5/README.md)（README 文件 Blob SHA `1f2414728c9837eb0248680e1d1443c7b94a304d`）；仓库默认分支提交 `1e17da8bd1b4d160431a9d9cee933c7acf0b91d5`；许可识别 `NOASSERTION`。README 可见自托管；本地远程混用和故障恢复需验证。证据等级：源码或文档可见；实际效果、运行时间与人工修改量未验证。

```bash
git clone https://github.com/langgenius/dify.git
cd dify
git checkout 1e17da8bd1b4d160431a9d9cee933c7acf0b91d5
```

试跑输入与通过条件：按 README 安装后输入统一样题，执行“将售卖记录送入可视化 AI 工作流并生成建议”，核对合计、缺失字段与人工批准；本地／远程模型和超时后恢复是否支持以实际测试为准。

### 3. [agno-agi/agno](https://github.com/agno-agi/agno)

**机制示意：** `脱敏销售 CSV → 按角色组织代理，保留暂停和恢复状态 → 人工核对 → 复盘／备货草稿`

依据：[固定版本 README](https://github.com/agno-agi/agno/blob/e699dd45f12f5f54b4570b9571e353c45611db53/README.md)（README 文件 Blob SHA `5d0d4b7a149df35a1cbbe6c3cb6db51022f04405`）；仓库默认分支提交 `e699dd45f12f5f54b4570b9571e353c45611db53`；许可识别 `Apache-2.0`。README 声称团队、工作流、恢复及审批；本案例进行了限时尝试，完整交接未完成，详见试跑记录。证据等级：源码或文档可见、实测受限。

```bash
git clone https://github.com/agno-agi/agno.git
cd agno
git checkout e699dd45f12f5f54b4570b9571e353c45611db53
```

试跑输入与通过条件：按 README 安装后输入统一样题，执行“按角色组织代理，保留暂停和恢复状态”，核对合计、缺失字段与人工批准；本地／远程模型和超时后恢复是否支持以实际测试为准。

### 4. [langflow-ai/langflow](https://github.com/langflow-ai/langflow)

**机制示意：** `脱敏销售 CSV → 图形工作流组合采购分析与多代理 → 人工核对 → 复盘／备货草稿`

依据：[固定版本 README](https://github.com/langflow-ai/langflow/blob/cd11f71272941a78ba40f7139026988d90a47eaf/README.md)（README 文件 Blob SHA `0ccd11106f26fd7ba76807e9fe870c4a8f700088`）；仓库默认分支提交 `cd11f71272941a78ba40f7139026988d90a47eaf`；许可识别 `MIT`。README 声称多代理与本地安装；错误恢复待验证。证据等级：源码或文档可见；实际效果、运行时间与人工修改量未验证。

```bash
git clone https://github.com/langflow-ai/langflow.git
cd langflow
git checkout cd11f71272941a78ba40f7139026988d90a47eaf
```

试跑输入与通过条件：按 README 安装后输入统一样题，执行“图形工作流组合采购分析与多代理”，核对合计、缺失字段与人工批准；本地／远程模型和超时后恢复是否支持以实际测试为准。

### 5. [langchain-ai/langgraph](https://github.com/langchain-ai/langgraph)

**机制示意：** `脱敏销售 CSV → 给每个处理阶段持久状态、失败恢复 → 人工核对 → 复盘／备货草稿`

依据：[固定版本 README](https://github.com/langchain-ai/langgraph/blob/288f4046d72b2af31b1c5a9b3b8f5ce6a97ed0db/README.md)（README 文件 Blob SHA `97c31e9cb4d8fe56be8d768ce3eb5e22400e897e`）；仓库默认分支提交 `288f4046d72b2af31b1c5a9b3b8f5ce6a97ed0db`；许可识别 `MIT`。README 介绍有状态流程；需要开发，非开箱餐饮产品。证据等级：源码或文档可见；实际效果、运行时间与人工修改量未验证。

```bash
git clone https://github.com/langchain-ai/langgraph.git
cd langgraph
git checkout 288f4046d72b2af31b1c5a9b3b8f5ce6a97ed0db
```

试跑输入与通过条件：按 README 安装后输入统一样题，执行“给每个处理阶段持久状态、失败恢复”，核对合计、缺失字段与人工批准；本地／远程模型和超时后恢复是否支持以实际测试为准。

### 6. [activepieces/activepieces](https://github.com/activepieces/activepieces)

**机制示意：** `脱敏销售 CSV → 表单触发数据整理并在关键处等人工批准 → 人工核对 → 复盘／备货草稿`

依据：[固定版本 README](https://github.com/activepieces/activepieces/blob/33e195969a6b7176762880d9706a4a51d302a4d0/README.md)（README 文件 Blob SHA `a0b8adff34d2909d02480a2ed61a13b4e87a2ce4`）；仓库默认分支提交 `33e195969a6b7176762880d9706a4a51d302a4d0`；许可识别 `NOASSERTION`。README 声称支持人工批准与自托管；模型路由待核验。证据等级：源码或文档可见；实际效果、运行时间与人工修改量未验证。

```bash
git clone https://github.com/activepieces/activepieces.git
cd activepieces
git checkout 33e195969a6b7176762880d9706a4a51d302a4d0
```

试跑输入与通过条件：按 README 安装后输入统一样题，执行“表单触发数据整理并在关键处等人工批准”，核对合计、缺失字段与人工批准；本地／远程模型和超时后恢复是否支持以实际测试为准。

### 7. [Mintplex-Labs/anything-llm](https://github.com/Mintplex-Labs/anything-llm)

**机制示意：** `脱敏销售 CSV → 本地资料与模型生成复盘并按规则选择模型 → 人工核对 → 复盘／备货草稿`

依据：[固定版本 README](https://github.com/Mintplex-Labs/anything-llm/blob/53ac2230e3c7d90cc66c7cb31a61bab70862bda9/README.md)（README 文件 Blob SHA `f157522ae41a6ecfc99a4fd7ed466c7bfebc04f5`）；仓库默认分支提交 `53ac2230e3c7d90cc66c7cb31a61bab70862bda9`；许可识别 `MIT`。README 声称本地模型和动态模型路由；实际交接与恢复待验证。证据等级：源码或文档可见；实际效果、运行时间与人工修改量未验证。

```bash
git clone https://github.com/Mintplex-Labs/anything-llm.git
cd anything-llm
git checkout 53ac2230e3c7d90cc66c7cb31a61bab70862bda9
```

试跑输入与通过条件：按 README 安装后输入统一样题，执行“本地资料与模型生成复盘并按规则选择模型”，核对合计、缺失字段与人工批准；本地／远程模型和超时后恢复是否支持以实际测试为准。

### 8. [LibreChat-AI/LibreChat](https://github.com/LibreChat-AI/LibreChat)

**机制示意：** `脱敏销售 CSV → 统一对话入口协调分析代理并复核输出 → 人工核对 → 复盘／备货草稿`

依据：[固定版本 README](https://github.com/LibreChat-AI/LibreChat/blob/bb784041205eae78eeb96060e8bd9ef45b3cb63a/README.md)（README 文件 Blob SHA `a3a13963d8044a77ce81c4a55aa57420b691aff9`）；仓库默认分支提交 `bb784041205eae78eeb96060e8bd9ef45b3cb63a`；许可识别 `MIT`。README 声称可保存恢复响应和子代理；具体配置待核验。证据等级：源码或文档可见；实际效果、运行时间与人工修改量未验证。

```bash
git clone https://github.com/LibreChat-AI/LibreChat.git
cd LibreChat
git checkout bb784041205eae78eeb96060e8bd9ef45b3cb63a
```

试跑输入与通过条件：按 README 安装后输入统一样题，执行“统一对话入口协调分析代理并复核输出”，核对合计、缺失字段与人工批准；本地／远程模型和超时后恢复是否支持以实际测试为准。

### 9. [crewAIInc/crewAI](https://github.com/crewAIInc/crewAI)

**机制示意：** `脱敏销售 CSV → 安排数据分析、反证和复核角色交接 → 人工核对 → 复盘／备货草稿`

依据：[固定版本 README](https://github.com/crewAIInc/crewAI/blob/a3bed5bab0c9905644b5e0bd63b1ab06cf0bb150/README.md)（README 文件 Blob SHA `7c049f36e74f8af344ff4c06b6450bc10c7934b2`）；仓库默认分支提交 `a3bed5bab0c9905644b5e0bd63b1ab06cf0bb150`；许可识别 `MIT`。README 描述 Crews 和 Flows；需要自行构建并验证数据保存。证据等级：源码或文档可见；实际效果、运行时间与人工修改量未验证。

```bash
git clone https://github.com/crewAIInc/crewAI.git
cd crewAI
git checkout a3bed5bab0c9905644b5e0bd63b1ab06cf0bb150
```

试跑输入与通过条件：按 README 安装后输入统一样题，执行“安排数据分析、反证和复核角色交接”，核对合计、缺失字段与人工批准；本地／远程模型和超时后恢复是否支持以实际测试为准。

### 10. [iOfficeAI/AionUi](https://github.com/iOfficeAI/AionUi)

**机制示意：** `脱敏销售 CSV → 桌面统一入口连接多个代理处理经营任务 → 人工核对 → 复盘／备货草稿`

依据：[固定版本 README](https://github.com/iOfficeAI/AionUi/blob/e108b6b56b1a6eb99a00904878d0582f657b2908/readme.md)（README 文件 Blob SHA `1e31587438425666af2ef7b7d11ef12ebd8455bd`）；仓库默认分支提交 `e108b6b56b1a6eb99a00904878d0582f657b2908`；许可识别 `Apache-2.0`。README 声称多代理和多模型；本地推理、代理交接及恢复需验证。证据等级：源码或文档可见；实际效果、运行时间与人工修改量未验证。

```bash
git clone https://github.com/iOfficeAI/AionUi.git
cd AionUi
git checkout e108b6b56b1a6eb99a00904878d0582f657b2908
```

试跑输入与通过条件：按 README 安装后输入统一样题，执行“桌面统一入口连接多个代理处理经营任务”，核对合计、缺失字段与人工批准；本地／远程模型和超时后恢复是否支持以实际测试为准。

### 11. [node-red/node-red](https://github.com/node-red/node-red)

**机制示意：** `脱敏销售 CSV → 采集 CSV 并连接已有人工处理与告警 → 人工核对 → 复盘／备货草稿`

依据：[固定版本 README](https://github.com/node-red/node-red/blob/192187747d34042c9405b30bf093bca0c03706f1/README.md)（README 文件 Blob SHA `1293e94d8503d6734c251cc2962524ffb4b291fd`）；仓库默认分支提交 `192187747d34042c9405b30bf093bca0c03706f1`；许可识别 `Apache-2.0`。通用事件编排，连接模型需要自行配置；不保证智能体协作。证据等级：源码或文档可见；实际效果、运行时间与人工修改量未验证。

```bash
git clone https://github.com/node-red/node-red.git
cd node-red
git checkout 192187747d34042c9405b30bf093bca0c03706f1
```

试跑输入与通过条件：按 README 安装后输入统一样题，执行“采集 CSV 并连接已有人工处理与告警”，核对合计、缺失字段与人工批准；本地／远程模型和超时后恢复是否支持以实际测试为准。

### 12. [run-llama/llama_index](https://github.com/run-llama/llama_index)

**机制示意：** `脱敏销售 CSV → 把进货票据整理成可检索资料 → 人工核对 → 复盘／备货草稿`

依据：[固定版本 README](https://github.com/run-llama/llama_index/blob/abf5e30743f8c2c46fce69c9a935091e10423fb9/README.md)（README 文件 Blob SHA `572527a8f5293bcf001366da01e51549280ff2e0`）；仓库默认分支提交 `abf5e30743f8c2c46fce69c9a935091e10423fb9`；许可识别 `MIT`。文档处理框架，模型位置、交接与恢复由实现决定。证据等级：源码或文档可见；实际效果、运行时间与人工修改量未验证。

```bash
git clone https://github.com/run-llama/llama_index.git
cd llama_index
git checkout abf5e30743f8c2c46fce69c9a935091e10423fb9
```

试跑输入与通过条件：按 README 安装后输入统一样题，执行“把进货票据整理成可检索资料”，核对合计、缺失字段与人工批准；本地／远程模型和超时后恢复是否支持以实际测试为准。

### 13. [OpenBMB/ChatDev](https://github.com/OpenBMB/ChatDev)

**机制示意：** `脱敏销售 CSV → 以可视化多代理流程组织各步骤 → 人工核对 → 复盘／备货草稿`

依据：[固定版本 README](https://github.com/OpenBMB/ChatDev/blob/464a681ba7bda869db97a50c5fa707c9a0fb57a0/README.md)（README 文件 Blob SHA `f10600b131738b13df6fd6d1fdbd6c6df3644d1f`）；仓库默认分支提交 `464a681ba7bda869db97a50c5fa707c9a0fb57a0`；许可识别 `Apache-2.0`。README 介绍多代理平台；超时恢复和数据位置待核验。证据等级：源码或文档可见；实际效果、运行时间与人工修改量未验证。

```bash
git clone https://github.com/OpenBMB/ChatDev.git
cd ChatDev
git checkout 464a681ba7bda869db97a50c5fa707c9a0fb57a0
```

试跑输入与通过条件：按 README 安装后输入统一样题，执行“以可视化多代理流程组织各步骤”，核对合计、缺失字段与人工批准；本地／远程模型和超时后恢复是否支持以实际测试为准。

### 14. [deepset-ai/haystack](https://github.com/deepset-ai/haystack)

**机制示意：** `脱敏销售 CSV → 处理资料检索、过滤和输出结构化日报 → 人工核对 → 复盘／备货草稿`

依据：[固定版本 README](https://github.com/deepset-ai/haystack/blob/ec258fcb9d152cf5cc2fd0e3ce19c053dfd8ec72/README.md)（README 文件 Blob SHA `cca2f55ddc31e5ea498dbcc5c73c93cb3141dd81`）；仓库默认分支提交 `ec258fcb9d152cf5cc2fd0e3ce19c053dfd8ec72`；许可识别 `Apache-2.0`。README 描述 pipeline 和 agent；非桌面现成餐饮工作台。证据等级：源码或文档可见；实际效果、运行时间与人工修改量未验证。

```bash
git clone https://github.com/deepset-ai/haystack.git
cd haystack
git checkout ec258fcb9d152cf5cc2fd0e3ce19c053dfd8ec72
```

试跑输入与通过条件：按 README 安装后输入统一样题，执行“处理资料检索、过滤和输出结构化日报”，核对合计、缺失字段与人工批准；本地／远程模型和超时后恢复是否支持以实际测试为准。

### 15. [lobehub/lobehub](https://github.com/lobehub/lobehub)

**机制示意：** `脱敏销售 CSV → 从对话入口组织代理与资料 → 人工核对 → 复盘／备货草稿`

依据：[固定版本 README](https://github.com/lobehub/lobehub/blob/fa0fea793190b6d62bc6468342f55a050e6042f7/README.md)（README 文件 Blob SHA `a07b440485e6721235edf71d7e809a0f241d31f4`）；仓库默认分支提交 `fa0fea793190b6d62bc6468342f55a050e6042f7`；许可识别 `NOASSERTION`。README 声称代理与自托管；许可证限制、具体恢复能力须核对。证据等级：源码或文档可见；实际效果、运行时间与人工修改量未验证。

```bash
git clone https://github.com/lobehub/lobehub.git
cd lobehub
git checkout fa0fea793190b6d62bc6468342f55a050e6042f7
```

试跑输入与通过条件：按 README 安装后输入统一样题，执行“从对话入口组织代理与资料”，核对合计、缺失字段与人工批准；本地／远程模型和超时后恢复是否支持以实际测试为准。

### 16. [open-webui/open-webui](https://github.com/open-webui/open-webui)

**机制示意：** `脱敏销售 CSV → 统一访问 Ollama 与远程 API 进行对照 → 人工核对 → 复盘／备货草稿`

依据：[固定版本 README](https://github.com/open-webui/open-webui/blob/f8e9e6cef585b4bb83029d717ac4bef47ddb2a28/README.md)（README 文件 Blob SHA `f2262f90c1de38190e3399919f162d53527a576a`）；仓库默认分支提交 `f8e9e6cef585b4bb83029d717ac4bef47ddb2a28`；许可识别 `NOASSERTION`。README 确认本地前端与提供商；多代理交接和持久化恢复待验证。证据等级：源码或文档可见；实际效果、运行时间与人工修改量未验证。

```bash
git clone https://github.com/open-webui/open-webui.git
cd open-webui
git checkout f8e9e6cef585b4bb83029d717ac4bef47ddb2a28
```

试跑输入与通过条件：按 README 安装后输入统一样题，执行“统一访问 Ollama 与远程 API 进行对照”，核对合计、缺失字段与人工批准；本地／远程模型和超时后恢复是否支持以实际测试为准。

### 17. [camel-ai/camel](https://github.com/camel-ai/camel)

**机制示意：** `脱敏销售 CSV → 建立多个角色互相审阅的试验 → 人工核对 → 复盘／备货草稿`

依据：[固定版本 README](https://github.com/camel-ai/camel/blob/39675915b77b6004aebc7272eac05b86ac37c65a/README.md)（README 文件 Blob SHA `92076babf5e2e66552069caea60ce56363823d1d`）；仓库默认分支提交 `39675915b77b6004aebc7272eac05b86ac37c65a`；许可识别 `Apache-2.0`。多代理开发框架；本地部署和失败恢复需另行验证。证据等级：源码或文档可见；实际效果、运行时间与人工修改量未验证。

```bash
git clone https://github.com/camel-ai/camel.git
cd camel
git checkout 39675915b77b6004aebc7272eac05b86ac37c65a
```

试跑输入与通过条件：按 README 安装后输入统一样题，执行“建立多个角色互相审阅的试验”，核对合计、缺失字段与人工批准；本地／远程模型和超时后恢复是否支持以实际测试为准。

### 18. [microsoft/semantic-kernel](https://github.com/microsoft/semantic-kernel)

**机制示意：** `脱敏销售 CSV → 以插件组合代理和经营数据处理 → 人工核对 → 复盘／备货草稿`

依据：[固定版本 README](https://github.com/microsoft/semantic-kernel/blob/6a592c298bfb1d6ea46e9ad485bc53ac874c83b8/README.md)（README 文件 Blob SHA `03d3bd61c758c5d3fbdc83dd36bc317bb7c63d9f`）；仓库默认分支提交 `6a592c298bfb1d6ea46e9ad485bc53ac874c83b8`；许可识别 `MIT`。多代理编排 SDK；非成品工作台，运行与恢复待实现。证据等级：源码或文档可见；实际效果、运行时间与人工修改量未验证。

```bash
git clone https://github.com/microsoft/semantic-kernel.git
cd semantic-kernel
git checkout 6a592c298bfb1d6ea46e9ad485bc53ac874c83b8
```

试跑输入与通过条件：按 README 安装后输入统一样题，执行“以插件组合代理和经营数据处理”，核对合计、缺失字段与人工批准；本地／远程模型和超时后恢复是否支持以实际测试为准。

### 19. [OpenHands/OpenHands](https://github.com/OpenHands/OpenHands)

**机制示意：** `脱敏销售 CSV → 使用编程代理生成或修复工作台代码 → 人工核对 → 复盘／备货草稿`

依据：[固定版本 README](https://github.com/OpenHands/OpenHands/blob/720355c9b4bab9f5b9ffad5f133d886819f193c8/README.md)（README 文件 Blob SHA `bae2ad91476706138bb927f3207d627cda42864c`）；仓库默认分支提交 `720355c9b4bab9f5b9ffad5f133d886819f193c8`；许可识别 `MIT`。README 定位开发者控制中心；不是现成经营工作台。证据等级：源码或文档可见；实际效果、运行时间与人工修改量未验证。

```bash
git clone https://github.com/OpenHands/OpenHands.git
cd OpenHands
git checkout 720355c9b4bab9f5b9ffad5f133d886819f193c8
```

试跑输入与通过条件：按 README 安装后输入统一样题，执行“使用编程代理生成或修复工作台代码”，核对合计、缺失字段与人工批准；本地／远程模型和超时后恢复是否支持以实际测试为准。

### 20. [ollama/ollama](https://github.com/ollama/ollama)

**机制示意：** `脱敏销售 CSV → 运行本地模型作为基线和本地推理服务 → 人工核对 → 复盘／备货草稿`

依据：[固定版本 README](https://github.com/ollama/ollama/blob/0befa6ed6d8915a24ea23879090bb3cceb0ae1e8/README.md)（README 文件 Blob SHA `2a7dd787dc04fad1536797c7a64f9c3d85fa0782`）；仓库默认分支提交 `0befa6ed6d8915a24ea23879090bb3cceb0ae1e8`；许可识别 `MIT`。README 可见本地模型；不是多代理工作台，不提供完整流程。证据等级：源码或文档可见；实际效果、运行时间与人工修改量未验证。

```bash
git clone https://github.com/ollama/ollama.git
cd ollama
git checkout 0befa6ed6d8915a24ea23879090bb3cceb0ae1e8
```

试跑输入与通过条件：按 README 安装后输入统一样题，执行“运行本地模型作为基线和本地推理服务”，核对合计、缺失字段与人工批准；本地／远程模型和超时后恢复是否支持以实际测试为准。

## 同一样本的本地试跑记录

- **单模型基线：部分通过。** 本机 Ollama `qwen3:4b` 读取上方 CSV，实际耗时 109.11 秒；总销量 210、收入 5,250、可变成本 2,730、单位贡献 12、固定费用 2,520、结余 0 与日盈亏平衡 30 份，均与人工复算一致。输出额外包含思考文本，没有严格满足“仅 JSON”格式要求；人工只核对，未修改输出。时间包含本机共享服务排队，不是模型速度的可靠基准。[结构化试跑记录](./trial-baseline.json)。
- **Agno 3.3.3：实测受限。** 在独立 Python 虚拟环境中运行 Agno 两角色脚本，模型均设为本地 `qwen3:4b`，由 Python 将分析员文本传给复核员。90 秒内第一段输出在 token 上限处截断，复核员未返回；按上限停止了本次客户端。**不能认定完整交接通过**，也没有测试持久恢复。其他 Ollama 会话未停止。
- **n8n 与 Dify：未试跑。** 本轮计划使用 Docker，但本机 Docker daemon 未运行。n8n 另有 Node/npm 运行方式，本机虽有 Node，但本轮没有继续安装测试；不能说 n8n 本身不可运行。
- **远程模型调用、完整多代理交接、超时/退回后产物保留和重复执行保护均未验证。** 没有发生外部交易；未新增付费。

## 分支演示：待实测

正常：`样本 → 字段校验 → 模型生成草稿 → 人工复核 → 存档`

超时：`任务执行 → 超时 → 保存已成功产物 → 检查任务 ID → 人工决定重试`。是否支持检查点取决于项目与配置。

人工退回：`输出复核 → 写入修改意见 → 保留旧版本 → 重新生成 → 再次审批`。是否支持版本保存取决于项目与配置。

## 餐饮 POS GitHub 原始前 20 榜

GitHub API，检索词 `restaurant point of sale`，仓库搜索、Stars 降序、前 20，不限语言，抓取于 2026-12-13；[查看动态原榜](https://github.com/search?q=restaurant+point+of+sale&type=repositories&s=stars&o=desc)。这份原榜与上方业务适配度初筛不是同一个排名。Star 只能反映受关注程度，不代表质量或中国经营合规。

| 星标原榜 | 仓库 | Stars | 简介与用途 |
|---:|---|---:|---|
| 1 | [FreeOpenSourcePOS/FloCafe](https://github.com/FreeOpenSourcePOS/FloCafe) | 233 | Free, open-source, offline-first Point of Sale (POS) for cafes, restaurants, and food businesses. |
| 2 | [BloomTech-Labs/CS10-restaurant-pos](https://github.com/BloomTech-Labs/CS10-restaurant-pos) | 151 | Main Course is a restaurant Point of Sale System built with MongoDB, React, Node, and Express |
| 3 | [mtottrup/restaurant-pos-gas](https://github.com/mtottrup/restaurant-pos-gas) | 101 | Basic Point of Sale that reads and writes to Google Sheets |
| 4 | [dipenparmar12/POS](https://github.com/dipenparmar12/POS) | 88 | POS Restaurant Management System, PHP laravel Based Quick and Easy Restaurant POS Software for Dine-In Restaurants, Cafe, Bakery, ..Point of Sale System for Desktop, Tablet and Mobile (Web Browser) |
| 5 | [fat-tire/floreantpos](https://github.com/fat-tire/floreantpos) | 64 | A free open-source point-of-sale application for restaurants (and potentially more)  UPDATED FROM SVN SOURCE ->  7-3-22 (the rest is up to you...) |
| 6 | [anggaprytn/Restaurant_Client](https://github.com/anggaprytn/Restaurant_Client) | 53 | Frontend for Mobile Apps Restaurant Point of Sale - React Native |
| 7 | [BethMassi/MyRestaurant](https://github.com/BethMassi/MyRestaurant) | 51 | .NET MAUI demo app for a restaurant with customer facing website (Blazor) and business apps for point of sale (mobile) and inventory (desktop) |
| 8 | [Valetnina/POS-PointOfSalesTeamProject](https://github.com/Valetnina/POS-PointOfSalesTeamProject) | 46 | POS Point Of Sales - FastFood Restaurant |
| 9 | [MasizoleSukwana/Restaurant-Menu-POS](https://github.com/MasizoleSukwana/Restaurant-Menu-POS) | 39 | This repository is for a proposed Point of Sale system that might be beneficial in the hospitality space, particularly in restaurants. |
| 10 | [surgeharb/smart-pos](https://github.com/surgeharb/smart-pos) | 30 | Point of Sale (POS) System for Restaurants and Shops, including accounting, advanced analytics, orders, items, inventory management, delivery, online digital menu and catalog, reservations, etc.. |
| 11 | [kiranshahi/Restaurant-Point-of-Sale-POS-System](https://github.com/kiranshahi/Restaurant-Point-of-Sale-POS-System) | 29 | (Any PR is welcome) Restaurant Point of Sale (POS) System is basically a management system for resturent, where a system user can add, update and delete item from menu and generate bills. |
| 12 | [ravindu2012/retail-smart-erp](https://github.com/ravindu2012/retail-smart-erp) | 29 | Multi-tenant SaaS Point of Sale system - Retail, Restaurant, Supermarket, Auto Service & Dealership |
| 13 | [AkashHirumal/MOS_Burgers](https://github.com/AkashHirumal/MOS_Burgers) | 28 | MOS Burger POS System is a web-based Point of Sale application designed to streamline restaurant operations with efficiency functionality and user-friendly design. |
| 14 | [sivadass/react-point-of-sale](https://github.com/sivadass/react-point-of-sale) | 25 | :star2: React JS powered point of sale application for small businesses like Restaurants, Bakeries, Grocery Shops or Fashion Stores |
| 15 | [k0litha/Restaurent-POS-System](https://github.com/k0litha/Restaurent-POS-System) | 22 | A point of sale system for a restaurant, developed using C# and .NET Framework. |
| 16 | [Richmond-Nunoo/restaurant-ui](https://github.com/Richmond-Nunoo/restaurant-ui) | 22 | Crafted with Flutter, this is a restaurant point of sale UI optimized for the Windows platform only. |
| 17 | [merizrizal/restotech-standard-version](https://github.com/merizrizal/restotech-standard-version) | 22 | A standard version of Restotech, a restaurant management and Point of Sale (POS) system for small to medium-sized food businesses. |
| 18 | [anchorglobaltech/Restaurant-Point-Of-Sale](https://github.com/anchorglobaltech/Restaurant-Point-Of-Sale) | 21 | Restaurant point of sale (POS System) is a simple basic POS project developed using Windows Forms C# which has basic CRUD functionality and can be further extended to create full-phase POS desktop software. |
| 19 | [sellrika/sellrika](https://github.com/sellrika/sellrika) | 16 | Point of sale and online store in one app, for shops, cafés and restaurants. Source-available, self-hostable. |
| 20 | [kyunghoon5/venuetappos-desktop](https://github.com/kyunghoon5/venuetappos-desktop) | 15 | Professional POS System for Karaoke, Restaurants & Retail - Multi-tenant cloud-based point of sale with Stripe integration |

原榜适用性：POS 可借鉴点单、菜单、库存、销售记录；这些项目多数不是 AI 工作流，不能据此推断其拥有本地／远程模型、多代理协作或恢复机制。仓库的收费、许可、中文和本地合规支持各不相同。

## 已知缺口

- 同一样本已做本地单模型基线，但前三名尚无完整运行记录及跨模型交接／故障恢复测试。Ollama 仓库远端检测在本环境遇到镜像 403，须修正 Git 网络配置后重新验证。
- 未获取每个项目的真实界面截图；文中的箭头只是机制示意。
- 无法据此认定前 20 是全网最适合项目；缺少语义检索和完整业务实践检验。
- 检出命令只是取得源码；本地运行可能需要 Node、Python、Docker、模型或外部 API。
