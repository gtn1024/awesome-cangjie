# Awesome Cangjie [![Awesome](https://awesome.re/badge.svg)](https://github.com/sindresorhus/awesome)

精选的仓颉框架、库、软件和资源列表。

[English](README-en.md) | 中文

---

## Contents

- [Projects](#projects)
  - [仓颉开源](#仓颉开源)
  - [AI](#ai)
  - [数据集合](#数据集合)
  - [压缩工具](#压缩工具)
  - [并发编程](#并发编程)
  - [配置管理](#配置管理)
  - [数据库](#数据库)
  - [分布式系统](#分布式系统)
  - [文档处理](#文档处理)
  - [eBPF](#ebpf)
  - [命令行工具](#命令行工具)
  - [开发工具](#开发工具)
  - [编辑器](#编辑器)
  - [图形界面](#图形界面)
  - [任务调度](#任务调度)
  - [日志管理](#日志管理)
  - [其他](#其他)
  - [网络编程](#网络编程)
  - [可观测性](#可观测性)
  - [科学计算](#科学计算)
  - [安全加密](#安全加密)
  - [测试](#测试)
  - [文本处理](#文本处理)
  - [Web 开发](#web-开发)
- [Resources](#resources)

## Projects

### 仓颉开源

- [仓颉编译器](https://gitcode.com/Cangjie/cangjie_compiler) *(Official)* - 仓颉编译器源码及 cjdb 调试工具。
- [仓颉运行时](https://gitcode.com/Cangjie/cangjie_runtime) *(Official)* - 仓颉编程语言运行时与标准库。
- [仓颉扩展库](https://gitcode.com/Cangjie/cangjie_stdx) *(Official)* - 仓颉编程语言提供了 stdx 模块，该模块提供了网络、安全等领域的通用能力。
- [仓颉命令行工具](https://gitcode.com/Cangjie/cangjie_tools) *(Official)* - 仓颉编程语言命令行工具，包括仓颉包管理工具、仓颉格式化工具、仓颉多语言桥接工具及仓颉语言服务。
- [仓颉测试](https://gitcode.com/Cangjie/cangjie_test) *(Official)* - 仓颉编程语言测试用例。

### AI

- [CangjieMagic](https://gitcode.com/Cangjie-TPC/CangjieMagic) - LLM Agent 开发框架基于仓颉编程语言构建，主要特性包括：Agent DSL、支持MCP协议、支持模块化调用、支持智能任务规划。
- [CangChain](https://gitcode.com/Cangjie-TPC/CangChain) - 基于仓颉的多智能体协同框架。
- [cjh](https://atomgit.com/qq8864/cjh) - 用仓颉从零实现的终端编码代理（Coding Agent Harness）：静态单二进制零依赖，含 TUI 与内置 Web 界面、工具调用与审批、插件信任链。
- [Metis-agent](https://github.com/l3gi0nXXXX/Metis-agent) - 基于 magic-cli 和 CangjieMagic 构建的仓颉个人 AI 助手。
- [mcp-cj](https://atomgit.com/ystyle/mcp-cj) - 实现模型上下文协议（MCP）的客户端和服务端框架。
- [a2a-cj](https://atomgit.com/ystyle/a2a-cj) - 实现 Agent2Agent 协议，让不同智能体通过客户端和服务端通信。
- [acp-cj](https://atomgit.com/ystyle/acp-cj) - 通过 Agent Client Protocol 连接代码编辑器与编程智能体。
- [atelier](https://atomgit.com/ystyle/atelier) - 用纯仓颉构建智能体，管理模型调用和工具执行。
- [llm-api](https://atomgit.com/ystyle/llm-api) - 用统一接口调用 OpenAI 兼容服务、Anthropic 和 Ollama。

### 数据集合

- [deque4cj](https://gitcode.com/SIGCANGJIE/deque4cj) - deque4cj是一个用 Cangjie 语言实现的高效双端队列（Deque）库，支持灵活的元素插入、删除和动态容量管理。
- [cjgrapht](https://gitcode.com/Cangjie-SIG/cjgrapht) - 图论数据结构和算法库，提供多种图结构实现及常用图算法。
- [f_bloom](https://gitcode.com/Cangjie-TPC/fountain/tree/master/f_bloom) - 用布隆过滤器判断元素是否可能存在于集合中。
- [graph-cj](https://atomgit.com/ystyle/graph-cj) - 用泛型表示和操作图数据结构。
- [sortedcontainers4cj](https://gitcode.com/cj-awesome/sortedcontainers4cj) - 移植自 Python Sorted Containers 的有序容器库。
- [priorityqueue4cj](https://atomgit.com/hebowen/priorityqueue4cj) - 支持在元素入队后动态调整优先级的队列。

### 压缩工具

- [zip4cj](https://gitcode.com/Cangjie-TPC/zip4cj) - 用于创建和解压 ZIP 压缩格式的库。
- [f_zip](https://gitcode.com/Cangjie-TPC/fountain/tree/master/f_zip) - 读写 ZIP 和 ZIP64 归档，支持流式写入和 Deflate 压缩。
- [zlib4cj](https://gitcode.com/Cangjie-TPC/zlib4cj) - 压缩和解压 zlib、DEFLATE 和 gzip 格式的数据。
- [tar-cj](https://gitcode.com/ystyle/tar-cj) - 移植自 Go archive/tar 的 TAR 归档读写库。
- [zip-cj](https://atomgit.com/ystyle/zip-cj) - 读写 ZIP 和 ZIP64 归档，支持 Store 和 Deflate 两种方式。

### 并发编程

- [f_rx](https://gitcode.com/Cangjie-TPC/fountain/tree/master/f_rx) - 用可观察序列和观察者构建响应式数据流。
- [f_concurrent](https://gitcode.com/Cangjie-TPC/fountain/tree/master/f_concurrent) - 提供并发集合、限流和负载均衡算法。
- [cactor](https://gitcode.com/Cangjie-SIG/cactor) - 用 Actor 模型构建消息驱动的并发应用。
- [pool4cj](https://gitcode.com/ZhaoJun-zfh/pool4cj) - 用协程池管理并发任务的执行。

### 配置管理

- [cangjie_toml](https://gitcode.com/PermissionDog/cangjie_toml) - 仓颉的 TOML 解析器。
- [soulsoft_serialization](https://gitcode.com/soulsoft/spire/tree/main/soulsoft_serialization) - 通过 @Serialization 宏生成 JSON 读写代码，支持流式处理和自定义转换器。
- [soulsoft_serialization_json](https://gitcode.com/soulsoft/soulsoft_serialization_json) - 通过 build.cj 为已注册的类型生成 JSON 读写代码，无需修改业务模型或实现专用接口。
- [soulsoft_extensions_configuration](https://gitcode.com/soulsoft/spire/tree/main/soulsoft_extensions_configuration) - 通过统一接口读取 JSON 文件、环境变量、命令行参数和内存字典中的配置。
- [cjjson](https://gitcode.com/Cangjie-TPC/cangjieJSON) - 仓颉的 JSON 序列化/反序列化库。
- [CJson](https://gitcode.com/Cangjie-TPC/CJson) - JSON 序列化/反序列化工具。
- [ini4cj](https://gitcode.com/Cangjie-TPC/ini4cj) - INI 文件解析器。
- [toml4cj](https://gitcode.com/Cangjie-TPC/toml4cj) - TOML 格式解析。
- [xmlstream](https://gitcode.com/Cangjie-TPC/xml_stream) - XML 序列化反序列化库，提供与 XML 操作相关的 STAX 风格接口，符合 XML 1.0 规范，并支持命名空间。
- [xml-ffi](https://gitcode.com/Cangjie-TPC/xml-ffi) - XML 格式解析库，支持 XML DOM 和 XML SAX 解析模式。
- [yaml4cj](https://gitcode.com/Cangjie-TPC/yaml4cj) - 快速可靠地解析和生成 YAML 数据，支持 YAML 1.1 和 1.2 的大部分内容。
- [f_xml](https://gitcode.com/Cangjie-TPC/fountain/tree/master/f_xml) - 解析和生成 XML 1.0 文档，支持流式事件与 DOM 树两种处理方式。
- [gjson-cj](https://atomgit.com/ystyle/gjson-cj) - 通过路径表达式查询和提取 JSON 数据。

### 数据库

- [mysqlclient4cj](https://gitcode.com/Cangjie-SIG/mysql-driver) - 仓颉原生 MySQL 客户端驱动，支持 TIDB、OceanBase 等。
- [opengauss-driver](https://gitcode.com/Cangjie-TPC/opengauss-driver) - openGauss 和 PostgreSQL 客户端驱动。
- [redis-sdk](https://gitcode.com/Cangjie-TPC/redis-sdk) - Redis 客户端 SDK，由仓颉语言实现。兼容 Jedis API。支持 RESP2 和 RESP3 协议。
- [mysql_connector](https://gitcode.com/soulsoft/mysql) - 基于仓颉 CDBC 接口的 MySQL 驱动，支持预处理语句、事务、TLS 和连接池。
- [sqlsharp](https://gitcode.com/soulsoft/sqlsharp) - 一款灵感来自 C# 的 ADO.NET + Dapper 设计的 ORM。
- [simplekv](https://gitcode.com/Cangjie-SIG/simplekv) - 用 Cangjie 语言实现的高效、简洁的键值存储库，支持快速的数据查找、插入、删除，并具备排序数据获取、范围扫描、并发安全等高级功能，适用于需要高性能数据存储的场景。
- [f_store](https://gitcode.com/Cangjie-TPC/fountain/tree/master/f_store) - 基于 LSM 树的键值存储引擎，使用预写日志记录数据变更。
- [Fountain Hydra](https://gitcode.com/Cangjie-TPC/fountain/tree/master/f_hydra) - 基于 f_store 的向量存储，可嵌入应用进程或作为 JSON-RPC 服务运行。
- [Fountain DBM](https://gitcode.com/Cangjie-TPC/fountain/tree/master/fdbm) - 数据库中间件及配套驱动，支持分库路由、读写分离和自定义 ID 生成器。
- [sqlite_driver](https://gitcode.com/ZhaoJun-zfh/sqlite-driver) - 实现 std.database.sql 接口的纯仓颉 SQLite 驱动。
- [postgres_driver](https://gitcode.com/ZhaoJun-zfh/postgres-driver) - 实现 PostgreSQL v3 协议的纯仓颉驱动，兼容 openGauss。
- [Refine](https://atomgit.com/ystyle/refine) - 通过宏在编译期检查查询条件并生成 SQL 和对象映射代码的 ORM。
- [sqlserver-driver](https://gitcode.com/ZhaoJun-zfh/sqlserver-driver) - 通过标准库的 std.database.sql 接口连接 SQL Server。
- [mysql-driver](https://gitcode.com/ZhaoJun-zfh/mysql-driver) - 用纯仓颉实现 MySQL 和 MariaDB 协议，接入标准库 SQL 接口。
- [badger-storm](https://atomgit.com/ystyle/badger-storm) - 纯仓颉实现的嵌入式 JSON 文档数据库，支持定义文档结构。
- [holt-cj](https://atomgit.com/ystyle/holt-cj) - 在应用内嵌入图数据库，存储节点及其关系。
- [tsdb-cj](https://atomgit.com/ystyle/tsdb-cj) - 基于 badger-cj 的嵌入式时序数据库。
- [cjdb](https://atomgit.com/hebowen/cjdb) - 面向嵌入式设备的键值存储引擎，支持事务和断电保护。
- [squawk](https://atomgit.com/ystyle/squawk) - 解析多种 SQL 方言，分析、转换语法树并重新生成 SQL。
- [migrate](https://gitcode.com/ZhaoJun-zfh/migrate) - 发现版本化和可重复执行的 SQL 脚本，校验内容并生成迁移计划。
- [elasticsearch4cj](https://gitcode.com/ZhaoJun-zfh/elasticsearch4cj) - 在仓颉应用中访问 Elasticsearch 的客户端库。

### 分布式系统

- [Dapr Cangjie SDK](https://gitcode.com/PermissionDog/dapr-cangjie-sdk) - 仓颉语言实现的 Dapr SDK。
- [mqtt4cj](https://gitcode.com/Cangjie-TPC/mqtt4cj) - MQTT 消息队列遥测传输协议库。
- [s3-sdk](https://gitcode.com/Cangjie-TPC/s3-sdk) - AWS S3 客户端 SDK 实现，适用于仓颉。
- [gateway-cj](https://gitcode.com/Cangjie-SIG/gateway-cj) - 基于仓颉语言实现的微服务网关。
- [nacos](https://gitcode.com/soulsoft/nacos) - Nacos 仓颉语言 SDK，实现了服务注册与注销、服务发现与健康实例查询、订阅变更、UDP 实时推送、本地两级缓存与安全认证等核心功能。
- [Fountain MQ](https://gitcode.com/Cangjie-TPC/fountain/tree/master/fmq) - 消息队列服务端与客户端，提供队列管理工具和共享通信接口。
- [amqp](https://gitcode.com/Cangjie-TPC/amqp) - 使用 AMQP 0-9-1 协议与消息代理通信的客户端。
- [rocketmq4cj](https://gitcode.com/ZhaoJun-zfh/rocketmq4cj) - 用于收发 Apache RocketMQ 消息的仓颉客户端。
- [grpc4cj](https://gitcode.com/ZhaoJun-zfh/grpc4cj) - 构建 gRPC 客户端和服务端，支持一元调用和流式通信。
- [rpcx](https://atomgit.com/ystyle/rpcx) - 面向微服务内部通信的轻量级 RPC 框架。

### 文档处理

- [f_excel](https://gitcode.com/Cangjie-TPC/fountain/tree/master/f_excel) - 流式读写 XLSX 工作簿，支持日期识别和合并单元格。
- [xlsx4cj](https://gitcode.com/Cangjie-TPC/xlsx4cj) - 原生读写 Excel 工作簿，按 OOXML 标准处理 XLSX 文件。
- [epub-cj](https://atomgit.com/ystyle/epub-cj) - 以流式方式生成 EPUB 电子书。
- [bzcj4epub](https://gitcode.com/baizesoft/bzcj4epub) - 将 EPUB 电子书按章节拆分为 Markdown 文件的命令行工具。
- [Markit](https://gitcode.com/Cangjie-TPC/markit) - 基于会话的 Markdown 引擎，可增量处理持续追加的文本。

### eBPF

- [cangjie_libbpf](https://gitcode.com/hevienz/cangjie_libbpf) - 仓颉的 libbpf 绑定。

### 命令行工具

- [cjxe](https://github.com/gtn1024/cjxe) - 仓颉的快速命令行参数解析器。
- [cli-cj](https://gitcode.com/Cangjie-SIG/cli-cj) - 使用仓颉语言编写的命令行框架，旨在简化命令行界面 (CLI) 的创建过程。提供声明式的方式来定义命令、子命令和参数，自动处理输入解析、帮助信息生成和参数验证。
- [terminalcolor](https://gitcode.com/Cangjie-SIG/terminalcolor) - 符合直觉的终端颜色库，看一眼就会使用。
- [ansies4cj](https://gitcode.com/Cangjie-SIG/ansies4cj) - ANSI 转义序列库，提供终端颜色、样式、光标控制和屏幕操作功能。
- [f_tui](https://gitcode.com/Cangjie-TPC/fountain/tree/master/f_tui) - 面向 Unix 的终端后端，提供按键解码、终端尺寸检测和 ANSI 差分渲染。
- [termcolor](https://github.com/gtn1024/termcolor) - 仓颉极简的终端 ANSI 颜色格式化库，零依赖，支持嵌套颜色组合与可禁用颜色。
- [CJX](https://github.com/guyu-Shang/cjx) - 在命令行列出、添加和移除 cjpm 项目依赖，检查开发环境。
- [cjprogress](https://atomgit.com/hebowen/cjprogress) - 自适应终端宽度的进度条，显示速率和预计剩余时间。
- [click4cj](https://atomgit.com/cj-awesome/click4cj) - 借鉴 Click 的可组合命令行应用开发工具包。

### 开发工具

- [soulsoft_extensions_injection](https://gitcode.com/soulsoft/spire/tree/main/soulsoft_extensions_injection) - 依赖注入容器，支持构造函数注入、作用域管理和按键解析服务。
- [derive_macros](https://gitcode.com/OpenCangjieCommunity/derive_macros) - 为仓颉导出宏。
- [cjbind](https://github.com/cjbind/cjbind) - 自动生成 C 库到仓颉的 FFI 绑定代码。
- [J2CJ](https://gitcode.com/Cangjie-SIG/j2cj) - 基于 AST 转换的 Java 到 Cangjie 源码转换工具，兼容 Java 生态，简化代码迁移。
- [CodeLattice](https://gitcode.com/aiulms/codelattice) - 用 Rust 编写的本地代码图谱引擎，静态分析仓颉等 8 种语言的项目结构、符号与调用关系，提供影响面分析与变更审查上下文，可通过 CLI、JSON 与 MCP 工具供 AI 编程助手使用。
- [f_jit](https://gitcode.com/Cangjie-TPC/fountain/tree/master/f_jit) - 将仓颉方言编译为字节码，支持解释执行和即时编译。
- [cjreleaser](https://github.com/gtn1024/cjreleaser) - 仓颉 monorepo 包自动化发布工具，支持工作区成员发现、依赖拓扑排序、预检、dry-run 与 bundle-only 模式。
- [cjpkg-badges](https://github.com/gtn1024/cjpkg-badges) - 仓颉中心仓包的 SVG badge 服务，输入包名即可生成可粘贴进 README 的版本、下载量、许可证等边缘缓存徽章。
- [embed-cj](https://atomgit.com/ystyle/embed-cj) - 用仓颉宏将文本、二进制文件或整个目录嵌入程序。
- [cjvs](https://github.com/ystyle/cjvs) - 在 Linux、macOS 和 Windows 上安装和切换仓颉 SDK 版本。
- [cjreg](https://github.com/ystyle/cjreg) - 兼容 cjpm 的私有包仓库，支持多上游代理和 Web 管理。
- [windows-cj](https://github.com/Zxilly/windows-cj) - 面向仓颉的 Windows API 绑定与生成工具，涵盖 Win32、COM、WinRT 和 WinUI 3。
- [cjdep](https://atomgit.com/ystyle/cjdep) - 分析 cjpm 工作空间、本地路径和中心仓依赖，计算包发布顺序。
- [cjpm-ws](https://atomgit.com/ystyle/cjpm-ws) - 统一 cjpm 工作空间内各包的版本和共享依赖。
- [cjpm-task](https://atomgit.com/ystyle/cjpm-task) - 用声明式配置定义和运行仓颉项目任务。
- [CodeGraph-CJ](https://atomgit.com/ystyle/codegraph-cj) - 分析仓颉源码并构建代码关系图。
- [xisp](https://atomgit.com/ystyle/xisp) - 可嵌入仓颉应用的 Lisp 解释器，提供内建函数和模块系统。
- [shx-cj](https://atomgit.com/ystyle/shx-cj) - 为跨平台脚本提供文件操作、命令执行和环境变量工具。
- [notify4cj](https://gitcode.com/weixin_52517849/notify4cj) - 监控文件系统变化的仓颉库，移植自 Rust 的 notify。

### 编辑器

- [CodeArts IDE for Cangjie](https://devcloud.cn-north-4.huaweicloud.com/codeartside/home?product=cangjie) *(Official)* - 华为云 CodeArts IDE for Cangjie。
- [intellij-cangjie](https://gitcode.com/OpenCangjieCommunity/intellij-cangjie) - IntelliJ IDEA 的仓颉插件。
- [Cangjie-language-Neovim](https://github.com/shiro-42/Cangjie-language-Neovim) - Neovim 的简单语法高亮。

### 图形界面

- [webview-sdk](https://gitcode.com/service/webview-sdk) - 仓颉语言绑定 webview；可以使用任何 web 技术开发你的桌面程序。
- [CJQT](https://gitcode.com/Cangjie-TPC/CJQT) - 仓颉语言对 Qt 封装库。
- [CJGUI](https://gitcode.com/aiulms/cjgui) - 面向人和 AI 共同工作的仓颉自绘 GUI 框架：仓颉组件与布局、Metal 场景合成、公开对象与授权动作 API 支持人机接续编辑同一份应用状态（开发预览，macOS 优先）。
- [cj-tauri](https://atomgit.com/qq8864/cj-tauri) - 用仓颉写桌面应用的类 Tauri 混合框架：后端静态编译 + 系统 WebView（WebView2 / WebKitGTK / ArkWeb）前端，含 IPC 双向桥、能力白名单与插件体系（14 个官方插件），产物几 MB 级，Windows / Linux / 鸿蒙 PC 均已实机跑通，可 `npx cj-tauri create` 起工程。
- [f_svg](https://gitcode.com/Cangjie-TPC/fountain/tree/master/f_svg) - 用纯仓颉解析和渲染 SVG 文档，支持类型化 DOM 和 CSS 样式。
- [CangjieSDL](https://github.com/SunriseSummer/CangjieSDL) - 封装 SDL 的仓颉图形与多媒体库，提供窗口管理、图形绘制和局部重绘。
- [苍翠（CUI）](https://github.com/SunriseSummer/CangjieGUI) - 跨平台声明式桌面 GUI 框架，提供自绘组件、状态管理和图像渲染。
- [cjform](https://github.com/Sunse666/cjform) - 基于 Win32 和 GDI+ 的 Windows 原生控件库，提供布局与主题系统。
- [cangjieGUI4L](https://gitcode.com/zenghaifeng/cangjieGUI4L) - 使用 Wayland 后端的 Linux 声明式桌面界面框架。

### 任务调度

- [louke](https://github.com/zhh2001/louke) - 基于 cron 表达式的轻量定时任务调度库，支持预定义宏与固定间隔，可在运行时增删任务。
- [soulsoft_scheduler](https://gitcode.com/soulsoft/scheduler) - 按 Cron 表达式或固定间隔调度任务，支持任务监听和并发控制。
- [quartz4cj](https://gitcode.com/Cangjie-TPC/quartz4cj) - 功能丰富的开源作业调度库。
- [cron-cj](https://gitcode.com/ystyle/cron-cj) - 从 robfig/cron 移植的定时任务调度器。

### 日志管理

- [log-cj](https://gitcode.com/Cangjie-TPC/log-cj) - 日志管理框架。
- [seq4cj](https://gitcode.com/PermissionDog/seq4cj) - Cangjie 语言标准库 log.Logger 的 seq 日志客户端实现。
- [CJLog](https://gitcode.com/lanlingx/cjlog) - 支持自定义配置和扩展的仓颉日志框架。

### 其他

- [charset4cj](https://gitcode.com/Cangjie-TPC/charset4cj) - 常用字符编码集合库。
- [cjdotenv](https://github.com/gtn1024/cjdotenv) - 仓颉库用于从 .env 加载环境变量。
- [filetype4cj](https://gitcode.com/Cangjie-SIG/filetype4cj) - 通过检查魔数签名推断文件和 MIME 类型。
- [is_png_cj](https://gitcode.com/PermissionDog/is-png-cj) - 检测文件是否为 PNG 图像。
- [soulsoft_extensions_objectpool](https://gitcode.com/soulsoft/spire/tree/main/soulsoft_extensions_objectpool) - 通过对象池复用实例，可自定义创建和归还策略，并清理可释放的对象。
- [snowflake4cj](https://github.com/gtn1024/snowflake4cj) - 仓颉的 Snowflake 算法实现。
- [cjic](https://github.com/gtn1024/cjic) - 仓颉的依赖注入（DI）/ IoC 容器库，支持基于注解的注入（@Inject、@Named）、模块化绑定、单例与命名绑定。
- [audio4cj](https://gitcode.com/yuan_1992/audio4cj) - 识别音频容器、解码为浮点 PCM 并提取音频标签。

### 网络编程

- [ginger](https://gitcode.com/Chemxy/ginger) - 轻量级 HTTP 客户端，支持拦截请求和响应。
- [soulsoft_net_http](https://gitcode.com/soulsoft/spire/tree/main/soulsoft_net_http) - 封装 HTTP 请求和响应，支持读取文本、字节数组和 JSON 数据。
- [httpclient4cj](https://gitcode.com/Cangjie-TPC/httpclient4cj) - 高效的 HTTP 客户端。
- [hyperion](https://gitcode.com/Cangjie-TPC/hyperion) - 一个用仓颉语言实现的 TCP 通信框架，支持添加自定义编码器和 IoFilter 以处理推送和弹出消息。
- [feign4cj](https://gitcode.com/Cangjie-SIG/feign4cj) - 基于宏的声明式 HTTP 客户端，受 Feign 启发，通过接口定义 HTTP API。
- [f_email](https://gitcode.com/Cangjie-TPC/fountain/tree/master/f_email) - 通过 SMTP 发送邮件，通过 POP3 或 IMAP 收取邮件，并解析和生成 MIME 消息。
- [zmq4cj](https://github.com/gtn1024/zmq4cj) - ZeroMQ (libzmq v4.3.5) 的仓颉绑定，静态链接，运行时零外部依赖，支持 REQ/REP、PUB/SUB、PUSH/PULL 等核心模式与内置代理。
- [json-rpc](https://gitcode.com/ystyle/json-rpc) - 实现 JSON-RPC 2.0 的通用框架，提供多种传输适配器。
- [tachyon](https://atomgit.com/ystyle/tachyon) - 受 fasthttp 启发的 HTTP/1.1 网络库。
- [selineDownload](https://gitcode.com/LiquidStudio/selineDownload) - 支持多线程下载和断点续传的文件下载库。
- [selineWebdav](https://gitcode.com/LiquidStudio/selineWebdav) - 基于 Ignite HTTP 框架的 WebDAV 服务端库。

### 可观测性

- [Fountain Probe](https://gitcode.com/Cangjie-TPC/fountain/tree/master/fprobe) - 通过节点代理采集主机和服务指标，集中展示多节点数据并发送告警。
- [prometheus4cj](https://gitcode.com/ZhaoJun-zfh/prometheus4cj) - 在仓颉应用中采集并暴露 Prometheus 指标。
- [OpenTelemetry4cj](https://gitcode.com/ZhaoJun-zfh/opentelemetry4cj) - 实现 OpenTelemetry 的追踪、指标和日志 SDK。

### 科学计算

- [matrix4cj](https://gitcode.com/Cangjie-TPC/matrix4cj) - 用于构建和操作稠密矩阵的线性代数库。
- [stats4cj](https://gitcode.com/Chemxy/stats4cj) - 由仓颉实现的数学统计库。
- [cjnum](https://gitcode.com/Cangjie-SIG/cjnum) - 仓颉数值计算库，提供数学函数、科学计算和数值分析功能。
- [f_chart](https://gitcode.com/Cangjie-TPC/fountain/tree/master/f_chart) - 用 JSON 描述数据和样式，通过 f_svg 生成 SVG 图表。
- [泼墨（PlotMore）](https://github.com/SunriseSummer/PlotMore) - 仓颉科学绘图库，支持交互式图表展示和图像导出。
- [mapsdk](https://github.com/Celading/mapsdk) - 提供大地测量、地图瓦片、GeoHash 和 GeoJSON 工具。
- [route](https://github.com/Celading/route) - 用 Dijkstra 和 A* 算法在有向加权图上搜索路径。
- [suncalc4cj](https://atomgit.com/cj-awesome/suncalc4cj) - 用纯仓颉实现 SunCalc 的太阳和月球位置计算。

### 安全加密

- [soulsoft_formats_asn1](https://gitcode.com/soulsoft/asn1) - 按 BER、CER 和 DER 规则读写 ASN.1 数据，支持流式写入和嵌套结构。
- [jwt4cj](https://gitcode.com/Cangjie-TPC/jwt4cj) - 生成和验证 JSON Web Tokens，支持 Payload 验证、HMAC 算法签名和验证、RSA 算法签名和验证，以及 ECDSA 算法签名和验证。
- [md2_cj](https://gitcode.com/Cangjie-TPC/md2_cj) - 仓颉版 MD2 摘要算法。
- [f_jwt](https://gitcode.com/Cangjie-TPC/fountain/tree/master/f_jwt) - 生成和验证 JSON Web Token，支持多种签名算法。
- [casbin4cj](https://gitcode.com/ZhaoJun-zfh/casbin4cj) - 基于 Casbin 的 PERM 模型定义访问策略，支持 ACL 和角色权限控制。

### 测试

- [f_mockdb](https://gitcode.com/Cangjie-TPC/fountain/tree/master/f_mockdb) - 模拟数据库驱动，在测试中预设查询结果。
- [PodTest](https://github.com/gtn1024/podtest) - 仓颉的容器化测试库，灵感来自 Testcontainers，支持 Docker/Podman 自动检测、流式构建器 API、多种等待策略与 PostgreSQL/MySQL 模块。
- [bzcj4test](https://gitcode.com/baizesoft/bzcj4test) - 扩展 std.unittest，提供结构化断言、测试夹具、快照和失败诊断。

### 文本处理

- [pinyin4cj](https://gitcode.com/Cangjie-TPC/pinyin4cj) - 将汉字转换为拼音，支持自定义输出格式。
- [regex4cj](https://atomgit.com/xiaofengxi/regex4cj) - 移植 Rust regex 的核心接口，支持 Unicode 和字节正则表达式。
- [aho4cj](https://gitcode.com/qiaoshui/aho4cj) - 通过 Aho-Corasick 算法在文本中同时搜索多个模式。

### Web 开发

- [cjoy](https://gitcode.com/Cangjie-SIG/cjoy) - 一个高性能、可扩展、轻量、省心的仓颉 Web 框架。Rest，宏路由，Json，中间件，参数绑定与校验，文件上传下载，MCP...
- [spire](https://gitcode.com/soulsoft/spire) - Spire (天擎) 一个基于仓颉语言开发、借鉴 ASP.NET Core 设计哲学的现代化 Web 框架。我们与仓颉官方团队共同研发，致力于打造轻量级、高性能、可扩展的应用开发体验。
- [tea](https://gitcode.com/yishengTH/tea) - 轻量级、函数式、高效的 HTTP Web 框架。
- [tang](https://github.com/ystyle/tang) - 一个基于仓颉语言的高性能 Web 框架，受 Fiber 启发。
- [easyapi](https://gitcode.com/OpenCangjieCommunity/easyapi) - 轻量级 Http 服务框架。
- [fountain](https://gitcode.com/Cangjie-TPC/fountain) - 仓颉服务端应用框架，提供依赖注入、面向切面编程、MVC、ORM、远程调用和任务调度。
- [mustache-cj](https://gitcode.com/Cangjie-SIG/mustache-cj) - 基于仓颉实现的 Mustache 模板引擎。
- [askama4cj](https://gitcode.com/qq275683555/askama4cj) - 提供类型安全的 Jinja 风格模板引擎。
- [bzcj4fastapi](https://gitcode.com/baizesoft/bzcj4fastapi) - 根据函数签名生成路由，支持请求校验和依赖注入的 Web 框架。
- [jsoup4cj](https://gitcode.com/MakerStudio/jsoup4cj) - 移植自 jsoup 的 HTML 解析库。

## Resources

- [仓颉官网](https://cangjie-lang.cn/)
- [仓颉操练场](https://playground.cj.zxilly.dev) - [在线运行仓颉代码](https://github.com/Zxilly/playground-cj)


## Star History

[![Star History Chart](https://api.star-history.com/svg?repos=gtn1024/awesome-cangjie&type=Date)](https://www.star-history.com/#gtn1024/awesome-cangjie&Date)
