<div align="center" style="border-bottom: none">
  <h1>
    <img src="docs/Meetily-6.png" style="border-radius: 10px;" alt="Meetily Logo" />
    <br />
    Meetily 简体中文增强版 (meetily-zh)
  </h1>

  <p>
    <a href="https://github.com/zjp007/meetily-zh/releases">
      <img alt="GitHub Release" src="https://img.shields.io/github/v/release/zjp007/meetily-zh?include_prereleases&label=Release&color=brightgreen" />
    </a>
    <a href="https://github.com/zjp007/meetily-zh/releases">
      <img alt="GitHub Downloads" src="https://img.shields.io/github/downloads/zjp007/meetily-zh/total?label=Downloads" />
    </a>
    <a href="LICENSE.md">
      <img alt="License" src="https://img.shields.io/badge/License-MIT-blue" />
    </a>
    <img alt="Supported OS" src="https://img.shields.io/badge/Platform-Windows%20(Vulkan%2FCUDA)%20%7C%20macOS%20(Apple%20Silicon)-informational" />
  </p>

  <h3>隐私优先 · 本地离线录音转写 · 双轨角色区分 · AI 会议纪要</h3>

  <p>
    基于开源项目 <a href="https://github.com/Zackriya-Solutions/meetily">Zackriya-Solutions/meetily</a> 深度定制的<strong>简体中文桌面增强版</strong>。<br />
    录音、实时语音转写与内置大模型摘要默认全程在本地完成，数据不上传云端；针对中文会议与 1v1 腾讯会议授课场景做了全链路优化。
  </p>
</div>

---

## ✨ 中文增强版核心特性

相较于上游社区版（`v0.5.0`），本仓库新增与优化了以下能力：

### 1. 全面简体中文化 & 深浅色主题
- **全界面与系统级汉化**：完整汉化主页、侧边栏、设置 5 大标签页（常规 / 录音 / 转写 / 摘要 / 实验室）、会议详情页、重新转写弹窗、系统托盘菜单、桌面通知、错误提示与权限引导，并将语言设置统一收口至「设置 → 转写」。
- **深色 / 浅色主题与字体优化**：支持跟随系统、浅色、深色（参考 VS Code Dark Modern 配色）及自定义背景色，首帧无闪烁恢复；统一浅色与深色模式下的 CJK 中文字体回退栈，修复中文输入法选词与高对比度选中样式。

### 2. 强制简体中文转写 & 重复幻觉抑制
- **默认简体中文**：默认转写语言设为 `简体中文 (zh)`，并在「设置 → 转写」区分 `简体中文 (zh)` 与 `繁體中文 (zh-Hant)`，自动向 Whisper 注入对应语种提示词（`initial_prompt`）。
- **硬性繁简转换（`zhconv`）**：Rust 后端集成纯 Rust 繁简转换引擎 `zhconv`，当选择简体或繁体中文时对转写输出进行确定性脚本转换，彻底杜绝 Whisper 偶发漂移导致的繁简混杂。
- **中文单字重复折叠**：在后处理中增加 CJK 连续重复字符折叠逻辑，抑制无空格中文场景下的长串单字重复幻觉。

### 3. 双轨分流、立体声录音与说话人角色标签
- **双轨独立 VAD 分流**：底层音频管线对**麦克风（本地）**与**系统音频（远端会议）**分别运行独立的 Silero VAD 并按时间戳有序送入转写，保留完整降噪与 EBU R128 响度归一化效果。
- **双声道立体声落盘 & 双轨重新转写**：录音文件默认保存为立体声 AAC MP4（**左声道 = 麦克风，右声道 = 系统音频**），普通播放器可直接回放；在会议详情页点击「重新转写」时自动识别双声道并还原说话人标签，同时 100% 兼容历史单声道录音。
- **可配置说话人标签**：在「设置 → 转写」内置**说话人角色标签**选项，实时转写与双轨重新转写均生效：
  - `教学模式`：`[教师] / [学生]`（默认，适合 1v1 线上授课与辅导）
  - `通用会议`：`[我] / [对方]`（适合 1v1 访谈与远程沟通）
  - `关闭标签`：仅输出纯文本

> 💡 **使用建议**：使用双轨角色区分时建议**佩戴耳机**。若使用外放扬声器，远端人声会被麦克风二次拾取，可能导致同一句话同时触发双轨转写。

### 4. 本土会议摘要模板
- 新增「**腾讯会议风格纪要**」模板（[`tencent_meeting.json`](frontend/src-tauri/templates/tencent_meeting.json)），包含全文总结、基本信息、分主题章节纪要、核心结论、待办事项表、遗留风险与关键发言摘录；配合 `[教师]/[学生]` 或 `[我]/[对方]` 转写前缀，可清晰区分发言人与待办归属。
- 其余内置模板（标准会议、每日站会、项目同步、复盘总结等）均已补全简体中文文案。

### 5. 全平台 GPU 硬件加速
- **Windows (x64) 双版本安装包**：
  - **Vulkan 通用版**：体积小，兼容 Intel / AMD / NVIDIA 显卡，无需额外驱动配置。
  - **NVIDIA CUDA 加速版**：使用 CUDA 12.6 编译并开启 **Flash Attention**，安装包内置 CUDA Runtime DLL（`cudart64_12.dll` / `cublas64_12.dll` / `cublasLt64_12.dll`），无需本机预装同版本 CUDA，适配 RTX 20 / 30 / 40 / 50 系列显卡。
- **macOS (Apple Silicon, M1–M4)**：默认启用 **Metal GPU + CoreML** 转写加速，内置本地摘要引擎（`llama-helper`）亦启用 Metal 加速。

---

## 📦 下载与安装

请前往 [GitHub Releases](https://github.com/zjp007/meetily-zh/releases) 下载最新版本安装包（最新统一版本如 `v0.5.5-zh`）。

### Windows (x64)

| 版本 | 文件名示例 | 适用场景 |
| --- | --- | --- |
| **Vulkan 通用版** | `meetily_<version>_x64-setup.exe` / `.msi` | 体积小，兼容所有支持 Vulkan 的集显与独显（Intel / AMD / NVIDIA） |
| **CUDA 加速版** | `meetily_<version>_x64-cuda-setup.exe` / `.msi` | 专供 NVIDIA RTX 显卡（RTX 20/30/40/50 系），启用 Flash Attention，长会议转写更快 |

- **升级/重装注意事项**：
  - 安装包保留原包标识 `com.meetily.ai`，历史会议数据库与已下载模型均存放在 `%APPDATA%\com.meetily.ai\`，升级可无缝继承。
  - 若需先卸载旧版再安装，卸载向导中**切勿勾选 `Delete the application data`**，否则会清空本地数据库与已下载的 AI 模型。

### macOS (Apple Silicon: M1 / M2 / M3 / M4)

- 下载 `meetily_<version>_aarch64.dmg`，打开并将 `meetily.app` 拖入「应用程序（Applications）」。
- **首次打开说明**：本版本采用无 Apple 开发者公证的 ad-hoc 签名构建，从浏览器下载后首次打开如提示“无法验证开发者”或“已损坏，无法打开”，请在终端执行一次解除隔离属性命令后再打开：
  ```bash
  xattr -cr /Applications/meetily.app
  ```
- **系统权限**：首次录音时请在「系统设置 → 隐私与安全性」授予**麦克风**以及**屏幕录制与系统音频录制**权限。

---

## ⚙️ 推荐模型与本地目录

- **语音转写（设置 → 转写）**：
  - 中文场景强烈推荐选择 **Local Whisper** + **`Large V3 Turbo`**（约 1.5 GB），配合 GPU 兼顾高准确率与低延迟。
  - 注：`Parakeet` 仅支持英文转写，中文会议请勿选择。
- **会议摘要（设置 → 摘要）**：
  - **内置离线 AI**：推荐 `Qwen 3.5 4B`（高质量）或 `Qwen 3.5 2B`（轻量），纯离线运行无需 API Key。
  - **本地/云端接口**：同样支持 Ollama、OpenAI、Claude、Groq、OpenRouter 以及任意 OpenAI 兼容自定义端点。
- **默认数据存储路径**：
  - **Windows**：`%APPDATA%\com.meetily.ai\`（数据库 `meeting_minutes.sqlite`、模型目录 `models\`）
  - **macOS**：`~/Library/Application Support/com.meetily.ai/`

---

## 🚀 GitHub Actions 云端自动构建与发版

本仓库已配置完整的无签名云端编译与 Release 自动发布工作流，推送标签时自动同步标签中的版本号（`X.Y.Z`）到安装包文件名与应用内版本显示：

| 推送标签格式 | 触发工作流 | 构建内容与产物 |
| --- | --- | --- |
| `v*-zh`（如 `v0.5.6-zh`） | [`.github/workflows/release-zh.yml`](.github/workflows/release-zh.yml) | **推荐**：并行构建 Windows（Vulkan + CUDA）与 macOS（Apple Silicon），汇总发布至同一个 GitHub Release |
| `win-v*`（如 `win-v0.5.6-zh`） | [`.github/workflows/build-windows.yml`](.github/workflows/build-windows.yml) | 仅构建 Windows（Vulkan + CUDA）；若标签以 `-cuda` 结尾（如 `win-v0.5.6-zh-cuda`），则仅构建 CUDA 版 |
| `mac-v*`（如 `mac-v0.5.6-zh`） | [`.github/workflows/build-macos.yml`](.github/workflows/build-macos.yml) | 仅构建 macOS Apple Silicon `.dmg` 并发布至 Release |

> 所有工作流也支持在 GitHub Actions 页面通过 `workflow_dispatch` 手动触发并自定义构建参数（如选择 `gpu-backend` 或 `cuda-architectures`）。

标准发版步骤：
```bash
git add -A
git commit -m "feat: 你的改动说明"
git push origin main

# 触发 Windows + macOS 统一发版
git tag v0.5.6-zh
git push origin v0.5.6-zh
```

---

## 🛠️ 本地开发与架构

Meetily 基于 [Tauri 2](https://tauri.app/) 构建：前端位于 `frontend/src/`（Next.js + React + Tailwind CSS），原生音频采集、VAD、转写、数据库与摘要调度位于 `frontend/src-tauri/`（Rust）。

在 `frontend/` 目录下运行（需 Rust 工具链、pnpm 9.15.9 及首运行 sidecar 准备）：

```bash
pnpm install --frozen-lockfile
pnpm run tauri:dev      # 启动桌面开发模式
pnpm run tauri:build    # 本地构建生产安装包
```

更多开发细节请参阅：
- [系统架构与音频管线](docs/architecture.md)
- [从源码构建指南](docs/BUILDING.md)
- [GPU 硬件加速说明](docs/GPU_ACCELERATION.md)

---

## 📄 开源协议与致谢

本项目沿用 **MIT License**，详见 [LICENSE.md](LICENSE.md)。

致谢以下开源项目与贡献者：
- 上游项目：[Zackriya-Solutions/meetily](https://github.com/Zackriya-Solutions/meetily)
- 语音与推理引擎：[whisper.cpp](https://github.com/ggerganov/whisper.cpp)、[llama.cpp](https://github.com/ggml-org/llama.cpp)、[transcribe-rs](https://crates.io/crates/transcribe-rs)、[Screenpipe](https://github.com/mediar-ai/screenpipe)
- 中文繁简转换：[zhconv](https://crates.io/crates/zhconv)
- 语音模型：OpenAI Whisper、NVIDIA Parakeet（[istupakov/parakeet-tdt-0.6b-v3-onnx](https://huggingface.co/istupakov/parakeet-tdt-0.6b-v3-onnx)）、Qwen
