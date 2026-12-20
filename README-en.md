# Awesome Cangjie [![Awesome](https://awesome.re/badge.svg)](https://github.com/sindresorhus/awesome)

A curated list of awesome Cangjie frameworks, libraries, software and resources.

English | [中文](README.md)

---

## Contents

- [Projects](#projects)
  - [Cangjie Open Source](#cangjie-open-source)
  - [AI](#ai)
  - [Collection](#collection)
  - [Compression](#compression)
  - [Concurrency](#concurrency)
  - [Configuration](#configuration)
  - [Database](#database)
  - [Distributed Systems](#distributed-systems)
  - [Document Processing](#document-processing)
  - [eBPF](#ebpf)
  - [CLI Tools](#cli-tools)
  - [Developer Tools](#developer-tools)
  - [Editor / IDE](#editor-ide)
  - [GUI](#gui)
  - [Job Scheduling](#job-scheduling)
  - [Logging](#logging)
  - [Miscellaneous](#miscellaneous)
  - [Networking](#networking)
  - [Observability](#observability)
  - [Science and Data Analysis](#science-and-data-analysis)
  - [Security](#security)
  - [Testing](#testing)
  - [Text Processing](#text-processing)
  - [Web](#web)
- [Resources](#resources)

## Projects

### Cangjie Open Source

- [Cangjie Compiler](https://gitcode.com/Cangjie/cangjie_compiler) *(Official)* - Cangjie compiler source code and cjdb debugging tool.
- [Cangjie Runtime](https://gitcode.com/Cangjie/cangjie_runtime) *(Official)* - Cangjie programming language runtime and standard library.
- [Cangjie Standard Extension](https://gitcode.com/Cangjie/cangjie_stdx) *(Official)* - Cangjie programming language provides the stdx module, which offers general capabilities in networking, security, and other domains.
- [Cangjie CLI Tools](https://gitcode.com/Cangjie/cangjie_tools) *(Official)* - Cangjie programming language command-line tools, including package manager, formatter, FFI tools, and language server.
- [Cangjie Test](https://gitcode.com/Cangjie/cangjie_test) *(Official)* - Cangjie programming language test cases.

### AI

- [CangjieMagic](https://gitcode.com/Cangjie-TPC/CangjieMagic) - LLM agent framework with an agent DSL, MCP support, modular calls and task planning.
- [CangChain](https://gitcode.com/Cangjie-TPC/CangChain) - Multi-agent collaboration framework based on Cangjie.
- [cjh](https://atomgit.com/qq8864/cjh) - Standalone coding agent with terminal and web interfaces, tool approvals and a plugin trust chain.
- [Metis-agent](https://github.com/l3gi0nXXXX/Metis-agent) - A personal AI assistant written in Cangjie and built on magic-cli and CangjieMagic.
- [mcp-cj](https://atomgit.com/ystyle/mcp-cj) - Build clients and servers for the Model Context Protocol (MCP).
- [a2a-cj](https://atomgit.com/ystyle/a2a-cj) - Client and server implementations of the Agent2Agent protocol for communication between agents.
- [acp-cj](https://atomgit.com/ystyle/acp-cj) - Connect code editors to coding agents using the Agent Client Protocol.
- [atelier](https://atomgit.com/ystyle/atelier) - A pure Cangjie framework for coordinating model calls and tool execution in AI agents.
- [llm-api](https://atomgit.com/ystyle/llm-api) - Call OpenAI-compatible services, Anthropic and Ollama through a shared REST client interface.

### Collection

- [deque4cj](https://gitcode.com/SIGCANGJIE/deque4cj) - Resizable deque with insertion and removal at both ends.
- [cjgrapht](https://gitcode.com/Cangjie-SIG/cjgrapht) - Graph theory data structures and algorithms library, providing various graph structure implementations and common graph algorithms.
- [f_bloom](https://gitcode.com/Cangjie-TPC/fountain/tree/master/f_bloom) - Use a Bloom filter to test whether an element may belong to a set.
- [graph-cj](https://atomgit.com/ystyle/graph-cj) - Generic graph data structures and operations for Cangjie.
- [sortedcontainers4cj](https://gitcode.com/cj-awesome/sortedcontainers4cj) - A port of Python’s Sorted Containers library for ordered collections.
- [priorityqueue4cj](https://atomgit.com/hebowen/priorityqueue4cj) - A priority queue that allows priorities to change after insertion.

### Compression

- [zip4cj](https://gitcode.com/Cangjie-TPC/zip4cj) - Library for creating and extracting ZIP compression format.
- [f_zip](https://gitcode.com/Cangjie-TPC/fountain/tree/master/f_zip) - Read and write ZIP and ZIP64 archives with streaming output and Deflate compression.
- [zlib4cj](https://gitcode.com/Cangjie-TPC/zlib4cj) - Compress and decompress zlib, DEFLATE and gzip data.
- [tar-cj](https://gitcode.com/ystyle/tar-cj) - Read and write TAR archives with a port of Go's archive/tar package.
- [zip-cj](https://atomgit.com/ystyle/zip-cj) - Read and write ZIP and ZIP64 archives using Store or Deflate.

### Concurrency

- [f_rx](https://gitcode.com/Cangjie-TPC/fountain/tree/master/f_rx) - Build reactive data streams with observables and observers.
- [f_concurrent](https://gitcode.com/Cangjie-TPC/fountain/tree/master/f_concurrent) - Concurrent collections, rate limiters and load balancing algorithms.
- [cactor](https://gitcode.com/Cangjie-SIG/cactor) - Build message-driven concurrent applications with the actor model.
- [pool4cj](https://gitcode.com/ZhaoJun-zfh/pool4cj) - Manage concurrent tasks with a pool of Cangjie coroutines.

### Configuration

- [cangjie_toml](https://gitcode.com/PermissionDog/cangjie_toml) - TOML parser for Cangjie.
- [soulsoft_serialization](https://gitcode.com/soulsoft/spire/tree/main/soulsoft_serialization) - Generate JSON readers and writers with the @Serialization macro, with support for streaming and custom converters.
- [soulsoft_serialization_json](https://gitcode.com/soulsoft/soulsoft_serialization_json) - Generate JSON codecs for registered types with build.cj without adding annotations or interfaces to application models.
- [soulsoft_extensions_configuration](https://gitcode.com/soulsoft/spire/tree/main/soulsoft_extensions_configuration) - Read configuration from JSON files, environment variables, command-line arguments and in-memory dictionaries through one API.
- [cjjson](https://gitcode.com/Cangjie-TPC/cangjieJSON) - JSON serialization/deserialization library for Cangjie.
- [CJson](https://gitcode.com/Cangjie-TPC/CJson) - JSON serialization/deserialization tool.
- [ini4cj](https://gitcode.com/Cangjie-TPC/ini4cj) - INI file parser.
- [toml4cj](https://gitcode.com/Cangjie-TPC/toml4cj) - TOML format parser.
- [xmlstream](https://gitcode.com/Cangjie-TPC/xml_stream) - XML serialization/deserialization library providing STAX-style interfaces for XML operations, compliant with XML 1.0 specification and supporting namespaces.
- [xml-ffi](https://gitcode.com/Cangjie-TPC/xml-ffi) - XML format parsing library supporting both XML DOM and XML SAX parsing modes.
- [yaml4cj](https://gitcode.com/Cangjie-TPC/yaml4cj) - Fast and reliable YAML parsing and generation, supporting most of YAML 1.1 and 1.2 specifications.
- [f_xml](https://gitcode.com/Cangjie-TPC/fountain/tree/master/f_xml) - Parse and generate XML 1.0 documents using streaming events or a DOM tree.
- [gjson-cj](https://atomgit.com/ystyle/gjson-cj) - Query and extract JSON values using path expressions.

### Database

- [mysqlclient4cj](https://gitcode.com/Cangjie-SIG/mysql-driver) - Native MySQL client driver for Cangjie, supporting TiDB, OceanBase, etc.
- [opengauss-driver](https://gitcode.com/Cangjie-TPC/opengauss-driver) - openGauss and PostgreSQL client driver.
- [redis-sdk](https://gitcode.com/Cangjie-TPC/redis-sdk) - Redis client SDK implemented in Cangjie. Compatible with Jedis API. Supports RESP2 and RESP3 protocols.
- [mysql_connector](https://gitcode.com/soulsoft/mysql) - A MySQL driver implementing Cangjie’s CDBC interface with prepared statements, transactions, TLS and connection pooling.
- [sqlsharp](https://gitcode.com/soulsoft/sqlsharp) - An ORM inspired by C#'s ADO.NET + Dapper design.
- [simplekv](https://gitcode.com/Cangjie-SIG/simplekv) - Thread-safe key-value store with ordered reads and range scans.
- [f_store](https://gitcode.com/Cangjie-TPC/fountain/tree/master/f_store) - A key-value storage engine built on an LSM tree with a write-ahead log.
- [Fountain Hydra](https://gitcode.com/Cangjie-TPC/fountain/tree/master/f_hydra) - A vector store backed by f_store, available as an embedded library or a JSON-RPC service.
- [Fountain DBM](https://gitcode.com/Cangjie-TPC/fountain/tree/master/fdbm) - Database middleware and driver with shard routing, read/write splitting and pluggable ID generators.
- [sqlite_driver](https://gitcode.com/ZhaoJun-zfh/sqlite-driver) - Pure Cangjie SQLite driver implementing the std.database.sql interface.
- [postgres_driver](https://gitcode.com/ZhaoJun-zfh/postgres-driver) - Pure Cangjie driver for the PostgreSQL v3 protocol with openGauss support.
- [Refine](https://atomgit.com/ystyle/refine) - An ORM that uses macros to check queries and generate SQL and object mappings at compile time.
- [sqlserver-driver](https://gitcode.com/ZhaoJun-zfh/sqlserver-driver) - A native SQL Server driver implementing the std.database.sql interface.
- [mysql-driver](https://gitcode.com/ZhaoJun-zfh/mysql-driver) - A pure Cangjie driver for MySQL and MariaDB using the standard SQL interface.
- [badger-storm](https://atomgit.com/ystyle/badger-storm) - An embedded JSON document database with schema support, written in pure Cangjie.
- [holt-cj](https://atomgit.com/ystyle/holt-cj) - An embedded graph database for storing nodes and relationships.
- [tsdb-cj](https://atomgit.com/ystyle/tsdb-cj) - An embedded time series database built on badger-cj.
- [cjdb](https://atomgit.com/hebowen/cjdb) - A transactional key-value store for embedded devices with power-loss protection.
- [squawk](https://atomgit.com/ystyle/squawk) - Parse multiple SQL dialects, transform syntax trees and render them back to SQL.
- [migrate](https://gitcode.com/ZhaoJun-zfh/migrate) - Discover versioned and repeatable SQL scripts, verify checksums and plan database migrations.
- [elasticsearch4cj](https://gitcode.com/ZhaoJun-zfh/elasticsearch4cj) - An Elasticsearch client for Cangjie applications.

### Distributed Systems

- [Dapr Cangjie SDK](https://gitcode.com/PermissionDog/dapr-cangjie-sdk) - Dapr SDK implemented in Cangjie language.
- [mqtt4cj](https://gitcode.com/Cangjie-TPC/mqtt4cj) - MQTT message queue telemetry transport protocol library.
- [s3-sdk](https://gitcode.com/Cangjie-TPC/s3-sdk) - AWS S3 client SDK implementation for Cangjie.
- [gateway-cj](https://gitcode.com/Cangjie-SIG/gateway-cj) - Microservice gateway implemented in Cangjie.
- [nacos](https://gitcode.com/soulsoft/nacos) - Nacos SDK for service registration, discovery, healthy instance queries, UDP change notifications, caching and authentication.
- [Fountain MQ](https://gitcode.com/Cangjie-TPC/fountain/tree/master/fmq) - A message queue server and client with a management tool and shared messaging APIs.
- [amqp](https://gitcode.com/Cangjie-TPC/amqp) - An AMQP 0-9-1 client for communicating with message brokers.
- [rocketmq4cj](https://gitcode.com/ZhaoJun-zfh/rocketmq4cj) - A Cangjie client for publishing and consuming Apache RocketMQ messages.
- [grpc4cj](https://gitcode.com/ZhaoJun-zfh/grpc4cj) - Build gRPC clients and servers with unary and streaming calls.
- [rpcx](https://atomgit.com/ystyle/rpcx) - A lightweight RPC framework for communication between microservices.

### Document Processing

- [f_excel](https://gitcode.com/Cangjie-TPC/fountain/tree/master/f_excel) - Stream XLSX workbooks in and out with support for date detection and merged cells.
- [xlsx4cj](https://gitcode.com/Cangjie-TPC/xlsx4cj) - Read and write Excel workbooks in the OOXML-based XLSX format using native Cangjie.
- [epub-cj](https://atomgit.com/ystyle/epub-cj) - Stream content into EPUB e-books.
- [bzcj4epub](https://gitcode.com/baizesoft/bzcj4epub) - A CLI that converts each chapter of an EPUB book into a separate Markdown file.
- [Markit](https://gitcode.com/Cangjie-TPC/markit) - A session-based Markdown engine for incremental processing of streaming text.

### eBPF

- [cangjie_libbpf](https://gitcode.com/hevienz/cangjie_libbpf) - libbpf bindings for Cangjie.

### CLI Tools

- [cjxe](https://github.com/gtn1024/cjxe) - Fast command-line argument parser for Cangjie.
- [cli-cj](https://gitcode.com/Cangjie-SIG/cli-cj) - Declarative CLI framework with subcommands, argument parsing, validation and help generation.
- [terminalcolor](https://gitcode.com/Cangjie-SIG/terminalcolor) - Intuitive terminal color library that's easy to use.
- [ansies4cj](https://gitcode.com/Cangjie-SIG/ansies4cj) - ANSI escape sequence library, providing terminal colors, styles, cursor control, and screen operations.
- [f_tui](https://gitcode.com/Cangjie-TPC/fountain/tree/master/f_tui) - A Unix terminal backend with key decoding, terminal size detection and incremental ANSI rendering.
- [termcolor](https://github.com/gtn1024/termcolor) - The tiniest terminal output formatting library with ANSI colors for Cangjie, zero dependencies, supporting nested color composition and disableable colors.
- [CJX](https://github.com/guyu-Shang/cjx) - A CLI for listing, adding and removing cjpm dependencies and checking the development environment.
- [cjprogress](https://atomgit.com/hebowen/cjprogress) - Terminal progress bars that adapt to the available width and display throughput and estimated time remaining.
- [click4cj](https://atomgit.com/cj-awesome/click4cj) - A toolkit for building composable command-line applications inspired by Click.

### Developer Tools

- [soulsoft_extensions_injection](https://gitcode.com/soulsoft/spire/tree/main/soulsoft_extensions_injection) - A dependency injection container with constructor injection, service scopes and keyed service resolution.
- [derive_macros](https://gitcode.com/OpenCangjieCommunity/derive_macros) - Derive macros for Cangjie.
- [cjbind](https://github.com/cjbind/cjbind) - Automatically generate FFI binding code from C libraries to Cangjie.
- [J2CJ](https://gitcode.com/Cangjie-SIG/j2cj) - Java to Cangjie source code transformation tool based on AST conversion, compatible with Java ecosystem, simplifying code migration.
- [CodeLattice](https://gitcode.com/aiulms/codelattice) - Local code graph engine for call and impact analysis across eight languages including Cangjie, with CLI, JSON and MCP support.
- [f_jit](https://gitcode.com/Cangjie-TPC/fountain/tree/master/f_jit) - Compile a Cangjie dialect to bytecode and run it through an interpreter or a JIT compiler.
- [cjreleaser](https://github.com/gtn1024/cjreleaser) - Publishes monorepo packages in dependency order with preflight checks, dry runs and a bundle-only mode.
- [cjpkg-badges](https://github.com/gtn1024/cjpkg-badges) - Generates version, download and license badges for Cangjie registry packages.
- [embed-cj](https://atomgit.com/ystyle/embed-cj) - Cangjie macros for embedding text, binary files and entire directories in a program.
- [cjvs](https://github.com/ystyle/cjvs) - Install and switch between Cangjie SDK versions on Linux, macOS and Windows.
- [cjreg](https://github.com/ystyle/cjreg) - A private package registry for cjpm with a web console and support for multiple upstream proxies.
- [windows-cj](https://github.com/Zxilly/windows-cj) - Windows API bindings and code generators for Cangjie covering Win32, COM, WinRT and WinUI 3.
- [cjdep](https://atomgit.com/ystyle/cjdep) - Analyze workspace, path and registry dependencies to determine package publication order.
- [cjpm-ws](https://atomgit.com/ystyle/cjpm-ws) - Synchronize package versions and shared dependencies across a cjpm workspace.
- [cjpm-task](https://atomgit.com/ystyle/cjpm-task) - Define and run project tasks using declarative configuration.
- [CodeGraph-CJ](https://atomgit.com/ystyle/codegraph-cj) - Analyze Cangjie source code and build a graph of code relationships.
- [xisp](https://atomgit.com/ystyle/xisp) - An embeddable Lisp interpreter with built-in functions and a module system.
- [shx-cj](https://atomgit.com/ystyle/shx-cj) - Cross-platform scripting utilities for files, command execution and environment variables.
- [notify4cj](https://gitcode.com/weixin_52517849/notify4cj) - Monitor file system changes with a Cangjie port of Rust’s notify library.

### Editor / IDE

- [CodeArts IDE for Cangjie](https://devcloud.cn-north-4.huaweicloud.com/codeartside/home?product=cangjie) *(Official)* - Huawei Cloud CodeArts IDE for Cangjie.
- [intellij-cangjie](https://gitcode.com/OpenCangjieCommunity/intellij-cangjie) - Cangjie plugin for IntelliJ IDEA.
- [Cangjie-language-Neovim](https://github.com/shiro-42/Cangjie-language-Neovim) - Simple syntax highlighting for Neovim.

### GUI

- [webview-sdk](https://gitcode.com/service/webview-sdk) - WebView bindings for Cangjie; develop desktop applications using any web technology.
- [CJQT](https://gitcode.com/Cangjie-TPC/CJQT) - Qt binding library for Cangjie language.
- [CJGUI](https://gitcode.com/aiulms/cjgui) - Metal-based GUI framework for shared editing of application state by people and AI agents. Developer preview for macOS first.
- [cj-tauri](https://atomgit.com/qq8864/cj-tauri) - Tauri-style desktop framework pairing a native Cangjie backend with the system WebView on Windows, Linux and HarmonyOS PCs.
- [f_svg](https://gitcode.com/Cangjie-TPC/fountain/tree/master/f_svg) - Parse and render SVG documents in pure Cangjie with a typed DOM and CSS styling.
- [CangjieSDL](https://github.com/SunriseSummer/CangjieSDL) - SDL bindings for Cangjie with window management, drawing primitives and partial redraws.
- [CUI (CangjieGUI)](https://github.com/SunriseSummer/CangjieGUI) - A cross-platform declarative desktop GUI framework with custom-drawn widgets, state management and image rendering.
- [cjform](https://github.com/Sunse666/cjform) - Native Windows widgets with layout and theme support built on Win32 and GDI+.
- [cangjieGUI4L](https://gitcode.com/zenghaifeng/cangjieGUI4L) - A declarative desktop UI framework for Linux with a Wayland backend.

### Job Scheduling

- [louke](https://github.com/zhh2001/louke) - A lightweight cron job scheduler with cron expressions, predefined schedules, and runtime add/remove.
- [soulsoft_scheduler](https://gitcode.com/soulsoft/scheduler) - Schedule jobs with cron expressions or fixed intervals, monitor job events and control concurrent execution.
- [quartz4cj](https://gitcode.com/Cangjie-TPC/quartz4cj) - Feature-rich open source job scheduling library.
- [cron-cj](https://gitcode.com/ystyle/cron-cj) - A cron scheduler ported from robfig/cron.

### Logging

- [log-cj](https://gitcode.com/Cangjie-TPC/log-cj) - Logging management framework.
- [seq4cj](https://gitcode.com/PermissionDog/seq4cj) - Seq logging client implementation for Cangjie's standard library log.Logger.
- [CJLog](https://gitcode.com/lanlingx/cjlog) - A configurable and extensible logging framework for Cangjie.

### Miscellaneous

- [charset4cj](https://gitcode.com/Cangjie-TPC/charset4cj) - Common character encoding collection library.
- [cjdotenv](https://github.com/gtn1024/cjdotenv) - Cangjie library for loading environment variables from .env files.
- [filetype4cj](https://gitcode.com/Cangjie-SIG/filetype4cj) - Infer file and MIME types by checking magic number signatures.
- [is_png_cj](https://gitcode.com/PermissionDog/is-png-cj) - Detect whether a file is a PNG image.
- [soulsoft_extensions_objectpool](https://gitcode.com/soulsoft/spire/tree/main/soulsoft_extensions_objectpool) - Reuse objects with configurable creation and return policies and automatic cleanup of disposable instances.
- [snowflake4cj](https://github.com/gtn1024/snowflake4cj) - Snowflake algorithm implementation for Cangjie.
- [cjic](https://github.com/gtn1024/cjic) - Dependency injection container with annotation-based injection, modular bindings, singletons and named bindings.
- [audio4cj](https://gitcode.com/yuan_1992/audio4cj) - Detect audio containers, decode to floating-point PCM and extract metadata tags.

### Networking

- [ginger](https://gitcode.com/Chemxy/ginger) - Lightweight HTTP client supporting request and response interception.
- [soulsoft_net_http](https://gitcode.com/soulsoft/spire/tree/main/soulsoft_net_http) - An HTTP client for sending requests and reading responses as text, byte arrays or JSON.
- [httpclient4cj](https://gitcode.com/Cangjie-TPC/httpclient4cj) - Efficient HTTP client.
- [hyperion](https://gitcode.com/Cangjie-TPC/hyperion) - A TCP communication framework implemented in Cangjie, supporting custom encoders and IoFilters for handling message push and pop.
- [feign4cj](https://gitcode.com/Cangjie-SIG/feign4cj) - Macro-based declarative HTTP client inspired by Feign, defining HTTP APIs through interfaces.
- [f_email](https://gitcode.com/Cangjie-TPC/fountain/tree/master/f_email) - Send mail over SMTP, retrieve it over POP3 or IMAP, and parse and compose MIME messages.
- [zmq4cj](https://github.com/gtn1024/zmq4cj) - Statically linked ZeroMQ 4.3.5 bindings with REQ/REP, PUB/SUB, PUSH/PULL and a built-in proxy.
- [json-rpc](https://gitcode.com/ystyle/json-rpc) - A JSON-RPC 2.0 framework with adapters for multiple transports.
- [tachyon](https://atomgit.com/ystyle/tachyon) - An HTTP/1.1 library inspired by fasthttp.
- [selineDownload](https://gitcode.com/LiquidStudio/selineDownload) - A file download library with parallel transfers and resumable downloads.
- [selineWebdav](https://gitcode.com/LiquidStudio/selineWebdav) - A WebDAV server library built on the Ignite HTTP framework.

### Observability

- [Fountain Probe](https://gitcode.com/Cangjie-TPC/fountain/tree/master/fprobe) - Collect host and service metrics with node agents and aggregate them for dashboards and alerts.
- [prometheus4cj](https://gitcode.com/ZhaoJun-zfh/prometheus4cj) - Instrument Cangjie applications and expose metrics for Prometheus.
- [OpenTelemetry4cj](https://gitcode.com/ZhaoJun-zfh/opentelemetry4cj) - An OpenTelemetry SDK for tracing, metrics and logs.

### Science and Data Analysis

- [matrix4cj](https://gitcode.com/Cangjie-TPC/matrix4cj) - Linear algebra library for building and manipulating dense matrices.
- [stats4cj](https://gitcode.com/Chemxy/stats4cj) - Mathematical statistics library implemented in Cangjie.
- [cjnum](https://gitcode.com/Cangjie-SIG/cjnum) - Numerical computing library for Cangjie, providing mathematical functions, scientific computing, and numerical analysis capabilities.
- [f_chart](https://gitcode.com/Cangjie-TPC/fountain/tree/master/f_chart) - Generate SVG charts from JSON data and style specifications using f_svg.
- [PlotMore](https://github.com/SunriseSummer/PlotMore) - A scientific plotting library for Cangjie with interactive charts and image export.
- [mapsdk](https://github.com/Celading/mapsdk) - Geospatial utilities for geodesy, map tiles, GeoHash and GeoJSON.
- [route](https://github.com/Celading/route) - Find paths in directed weighted graphs using Dijkstra’s algorithm and A*.
- [suncalc4cj](https://atomgit.com/cj-awesome/suncalc4cj) - A pure Cangjie port of SunCalc for computing solar and lunar positions.

### Security

- [soulsoft_formats_asn1](https://gitcode.com/soulsoft/asn1) - Read and write ASN.1 data using BER, CER or DER, with streaming output and support for nested structures.
- [jwt4cj](https://gitcode.com/Cangjie-TPC/jwt4cj) - JWT generation and validation with payload checks and HMAC, RSA and ECDSA signatures.
- [md2_cj](https://gitcode.com/Cangjie-TPC/md2_cj) - Cangjie version of MD2 digest algorithm.
- [f_jwt](https://gitcode.com/Cangjie-TPC/fountain/tree/master/f_jwt) - Create and verify JSON Web Tokens with a choice of signature algorithms.
- [casbin4cj](https://gitcode.com/ZhaoJun-zfh/casbin4cj) - Define authorization policies using Casbin’s PERM model, access control lists and role-based access control.

### Testing

- [f_mockdb](https://gitcode.com/Cangjie-TPC/fountain/tree/master/f_mockdb) - Simulate a database driver and supply query results in tests.
- [PodTest](https://github.com/gtn1024/podtest) - Container testing library with Docker and Podman detection and modules for PostgreSQL and MySQL.
- [bzcj4test](https://gitcode.com/baizesoft/bzcj4test) - Extend std.unittest with structured assertions, fixtures, snapshots and failure diagnostics.

### Text Processing

- [pinyin4cj](https://gitcode.com/Cangjie-TPC/pinyin4cj) - Convert Chinese characters to pinyin with configurable output formatting.
- [regex4cj](https://atomgit.com/xiaofengxi/regex4cj) - A port of the core Rust regex API with Unicode and byte pattern support.
- [aho4cj](https://gitcode.com/qiaoshui/aho4cj) - Search text for multiple patterns at once using the Aho-Corasick algorithm.

### Web

- [cjoy](https://gitcode.com/Cangjie-SIG/cjoy) - Web framework with REST, macro routing, JSON, middleware, parameter binding and validation, file transfers and MCP.
- [spire](https://gitcode.com/soulsoft/spire) - Web framework inspired by ASP.NET Core and co-developed with the Cangjie team.
- [tea](https://gitcode.com/yishengTH/tea) - Lightweight, functional, efficient HTTP web framework.
- [tang](https://github.com/ystyle/tang) - A high-performance web framework for Cangjie inspired by Fiber.
- [easyapi](https://gitcode.com/OpenCangjieCommunity/easyapi) - Lightweight HTTP service framework.
- [fountain](https://gitcode.com/Cangjie-TPC/fountain) - A Cangjie server framework with dependency injection, aspect-oriented programming, MVC, ORM, remote procedure calls and job scheduling.
- [mustache-cj](https://gitcode.com/Cangjie-SIG/mustache-cj) - Mustache template engine implemented in Cangjie.
- [askama4cj](https://gitcode.com/qq275683555/askama4cj) - A type-safe template engine with Jinja-style syntax.
- [bzcj4fastapi](https://gitcode.com/baizesoft/bzcj4fastapi) - A web framework with signature-based routing, request validation and dependency injection.
- [jsoup4cj](https://gitcode.com/MakerStudio/jsoup4cj) - A port of the jsoup HTML parser for Cangjie.

## Resources

- [Cangjie Official Website](https://cangjie-lang.cn/)
- [Cangjie Playground](https://playground.cj.zxilly.dev) - [Run cangjie code online](https://github.com/Zxilly/playground-cj)


## Star History

[![Star History Chart](https://api.star-history.com/svg?repos=gtn1024/awesome-cangjie&type=Date)](https://www.star-history.com/#gtn1024/awesome-cangjie&Date)
