# ⚙️ 后端开发 - Rust 实现指南

> **角色**: 后端开发工程师 (Backend Developer)
> **日期**: 2026-05-28
> **版本**: v1.0

---

## 1. Rust 环境搭建

### 1.1 安装 Rust
```bash
# Windows (使用 rustup)
curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh

# 或者下载安装包
# https://www.rust-lang.org/tools/install

# 验证安装
rustc --version
cargo --version
```

### 1.2 安装 Tauri CLI
```bash
cargo install tauri-cli
```

### 1.3 项目依赖 (Cargo.toml)
```toml
[package]
name = "image-compressor"
version = "0.1.0"
edition = "2021"

[dependencies]
# Tauri 核心
tauri = { version = "2", features = ["devtools"] }
tauri-plugin-shell = "2"
tauri-plugin-dialog = "2"

# 序列化
serde = { version = "1", features = ["derive"] }
serde_json = "1"

# 图片处理
image = "0.25"
oxipng = "9"           # PNG 压缩
mozjpeg = "0.10"       # JPEG 压缩
webp = "0.3"           # WebP 压缩

# 并行处理
rayon = "1.8"
tokio = { version = "1", features = ["full"] }

# 工具库
uuid = { version = "1", features = ["v4"] }
chrono = { version = "0.4", features = ["serde"] }
anyhow = "1"
thiserror = "1"
log = "0.4"
env_logger = "0.10"

[features]
default = ["custom-protocol"]
custom-protocol = ["tauri/custom-protocol"]
```

---

## 2. 核心模块实现

### 2.1 数据模型 (models/types.rs)

```rust
use serde::{Deserialize, Serialize};
use std::path::PathBuf;

/// 图片文件信息
#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct ImageFile {
    pub path: String,
    pub name: String,
    pub original_size: u64,
    pub compressed_size: Option<u64>,
    pub status: FileStatus,
    pub format: ImageFormat,
}

/// 文件状态
#[derive(Debug, Clone, Serialize, Deserialize, PartialEq)]
pub enum FileStatus {
    Pending,
    Compressing,
    Done,
    Error(String),
}

/// 图片格式
#[derive(Debug, Clone, Serialize, Deserialize, PartialEq)]
pub enum ImageFormat {
    Png,
    Jpeg,
    WebP,
    Gif,
    Bmp,
    Tiff,
    Unknown,
}

impl ImageFormat {
    pub fn from_extension(ext: &str) -> Self {
        match ext.to_lowercase().as_str() {
            "png" => Self::Png,
            "jpg" | "jpeg" => Self::Jpeg,
            "webp" => Self::WebP,
            "gif" => Self::Gif,
            "bmp" => Self::Bmp,
            "tiff" | "tif" => Self::Tiff,
            _ => Self::Unknown,
        }
    }
}

/// 压缩设置
#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct CompressSettings {
    pub quality: u8,
    pub algorithm: CompressAlgorithm,
    pub output_type: OutputType,
    pub custom_output_dir: Option<String>,
}

/// 压缩算法
#[derive(Debug, Clone, Serialize, Deserialize)]
pub enum CompressAlgorithm {
    Lossless,
    Lossy,
    Auto,
}

/// 输出类型
#[derive(Debug, Clone, Serialize, Deserialize)]
pub enum OutputType {
    Same,       // 保持原目录
    Subfolder,  // 子文件夹
    Custom,     // 自定义目录
}

/// 压缩结果
#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct CompressResult {
    pub path: String,
    pub original_size: u64,
    pub compressed_size: u64,
    pub saved_bytes: u64,
    pub saved_percent: f64,
    pub success: bool,
    pub error: Option<String>,
}

/// 压缩进度
#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct CompressProgress {
    pub progress: f64,
    pub current: String,
    pub total: usize,
    pub completed: usize,
}
```

### 2.2 PNG 压缩器 (compressors/png.rs)

```rust
use crate::models::types::CompressSettings;
use anyhow::Result;
use oxipng::{optimize, Options, Deflaters};
use std::path::Path;

pub struct PngCompressor;

impl PngCompressor {
    pub fn new() -> Self {
        Self
    }

    pub fn compress(&self, input_path: &Path, output_path: &Path, settings: &CompressSettings) -> Result<u64> {
        // 配置 oxipng 选项
        let options = Options {
            level: self.get_level(settings.quality),
            interlace: None,
            strip: oxipng::StripChunks::Safe,
            deflate: Deflaters::Libdeflater,
            ..Default::default()
        };

        // 读取并压缩
        let original_size = std::fs::metadata(input_path)?.len();
        optimize(input_path, output_path, &options)?;
        let compressed_size = std::fs::metadata(output_path)?.len();

        Ok(compressed_size)
    }

    fn get_level(&self, quality: u8) -> u8 {
        // 将质量 (1-100) 映射到 oxipng 级别 (1-6)
        match quality {
            0..=20 => 6,
            21..=40 => 5,
            41..=60 => 4,
            61..=80 => 3,
            81..=95 => 2,
            _ => 1,
        }
    }
}
```

### 2.3 JPEG 压缩器 (compressors/jpeg.rs)

```rust
use crate::models::types::CompressSettings;
use anyhow::Result;
use mozjpeg::{ColorSpace, Compress, Decompress};
use std::path::Path;

pub struct JpegCompressor;

impl JpegCompressor {
    pub fn new() -> Self {
        Self
    }

    pub fn compress(&self, input_path: &Path, output_path: &Path, settings: &CompressSettings) -> Result<u64> {
        // 读取图片
        let input_data = std::fs::read(input_path)?;
        
        // 解压 JPEG
        let mut decompress = Decompress::new_mem(&input_data)?;
        decompress.set_color_space(ColorSpace::JCS_RGB);
        let mut decompress = decompress.to_dimensions()?;
        
        // 读取像素数据
        let mut pixels = Vec::new();
        while let Some(row) = decompress.read_scanlines()? {
            pixels.extend_from_slice(&row);
        }
        
        let width = decompress.width();
        let height = decompress.height();

        // 创建压缩器
        let mut compress = Compress::new(ColorSpace::JCS_RGB);
        compress.set_size(width, height);
        compress.set_quality(settings.quality as f32);
        compress.set_progressive_mode();
        
        // 压缩
        compress.start_compress()?;
        compress.write_scanlines(&pixels)?;
        let compressed_data = compress.finish_to_vec()?;
        
        // 写入文件
        std::fs::write(output_path, &compressed_data)?;
        
        Ok(compressed_data.len() as u64)
    }
}
```

### 2.4 WebP 压缩器 (compressors/webp.rs)

```rust
use crate::models::types::CompressSettings;
use anyhow::Result;
use image::io::Reader as ImageReader;
use std::path::Path;
use webp::Encoder;

pub struct WebPCompressor;

impl WebPCompressor {
    pub fn new() -> Self {
        Self
    }

    pub fn compress(&self, input_path: &Path, output_path: &Path, settings: &CompressSettings) -> Result<u64> {
        // 读取图片
        let img = ImageReader::open(input_path)?.decode()?;
        let rgba = img.to_rgba8();
        
        // 创建编码器
        let encoder = Encoder::from_rgba(
            rgba.as_raw(),
            rgba.width(),
            rgba.height()
        );
        
        // 设置质量并编码
        let encoded = if settings.quality >= 100 {
            encoder.encode_lossless()
        } else {
            encoder.encode(settings.quality as f32)
        };
        
        // 写入文件
        std::fs::write(output_path, &*encoded)?;
        
        Ok(encoded.len() as u64)
    }
}
```

### 2.5 压缩引擎 (compressors/mod.rs)

```rust
mod png;
mod jpeg;
mod webp;

use crate::models::types::{CompressSettings, ImageFormat, CompressResult};
use anyhow::Result;
use std::path::Path;

pub struct CompressEngine {
    png: png::PngCompressor,
    jpeg: jpeg::JpegCompressor,
    webp: webp::WebPCompressor,
}

impl CompressEngine {
    pub fn new() -> Self {
        Self {
            png: png::PngCompressor::new(),
            jpeg: jpeg::JpegCompressor::new(),
            webp: webp::WebPCompressor::new(),
        }
    }

    pub fn compress(
        &self,
        input_path: &Path,
        output_path: &Path,
        format: &ImageFormat,
        settings: &CompressSettings,
    ) -> Result<u64> {
        let original_size = std::fs::metadata(input_path)?.len();
        
        let compressed_size = match format {
            ImageFormat::Png => self.png.compress(input_path, output_path, settings)?,
            ImageFormat::Jpeg => self.jpeg.compress(input_path, output_path, settings)?,
            ImageFormat::WebP => self.webp.compress(input_path, output_path, settings)?,
            _ => anyhow::bail!("Unsupported format"),
        };
        
        Ok(compressed_size)
    }
}
```

---

## 3. Tauri 命令实现

### 3.1 压缩命令 (commands/compress.rs)

```rust
use crate::compressors::CompressEngine;
use crate::models::types::*;
use std::path::PathBuf;
use tauri::{command, AppHandle, Emitter};
use rayon::prelude::*;

#[command]
pub async fn get_image_info(paths: Vec<String>) -> Result<Vec<ImageFile>, String> {
    let files: Vec<ImageFile> = paths
        .iter()
        .filter_map(|path| {
            let path = PathBuf::from(path);
            if !path.exists() {
                return None;
            }
            
            let metadata = std::fs::metadata(&path).ok()?;
            let extension = path.extension()?.to_str()?;
            
            Some(ImageFile {
                path: path.to_string_lossy().to_string(),
                name: path.file_name()?.to_string_lossy().to_string(),
                original_size: metadata.len(),
                compressed_size: None,
                status: FileStatus::Pending,
                format: ImageFormat::from_extension(extension),
            })
        })
        .collect();
    
    Ok(files)
}

#[command]
pub async fn compress_batch(
    app: AppHandle,
    files: Vec<String>,
    settings: CompressSettings,
) -> Result<Vec<CompressResult>, String> {
    let engine = CompressEngine::new();
    let total = files.len();
    let results: Vec<CompressResult> = Vec::new();
    
    // 并行处理
    let results: Vec<CompressResult> = files
        .par_iter()
        .enumerate()
        .map(|(index, file_path)| {
            let path = PathBuf::from(file_path);
            let input_size = std::fs::metadata(&path).unwrap().len();
            
            // 生成输出路径
            let output_path = generate_output_path(&path, &settings);
            
            // 发送进度事件
            let progress = CompressProgress {
                progress: (index as f64 / total as f64) * 100.0,
                current: path.file_name().unwrap().to_string_lossy().to_string(),
                total,
                completed: index,
            };
            let _ = app.emit("compress-progress", progress);
            
            // 执行压缩
            let format = ImageFormat::from_extension(
                path.extension().unwrap().to_str().unwrap()
            );
            
            match engine.compress(&path, &output_path, &format, &settings) {
                Ok(compressed_size) => {
                    let saved_bytes = input_size - compressed_size;
                    CompressResult {
                        path: file_path.clone(),
                        original_size: input_size,
                        compressed_size,
                        saved_bytes,
                        saved_percent: (saved_bytes as f64 / input_size as f64) * 100.0,
                        success: true,
                        error: None,
                    }
                }
                Err(e) => CompressResult {
                    path: file_path.clone(),
                    original_size: input_size,
                    compressed_size: 0,
                    saved_bytes: 0,
                    saved_percent: 0.0,
                    success: false,
                    error: Some(e.to_string()),
                },
            }
        })
        .collect();
    
    Ok(results)
}

fn generate_output_path(input: &PathBuf, settings: &CompressSettings) -> PathBuf {
    match settings.output_type {
        OutputType::Same => input.clone(),
        OutputType::Subfolder => {
            let parent = input.parent().unwrap();
            let name = input.file_name().unwrap();
            parent.join("compressed").join(name)
        }
        OutputType::Custom => {
            let dir = settings.custom_output_dir.as_ref().unwrap();
            let name = input.file_name().unwrap();
            PathBuf::from(dir).join(name)
        }
    }
}
```

### 3.2 主入口 (main.rs)

```rust
#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

mod commands;
mod compressors;
mod models;

use commands::compress::{get_image_info, compress_batch};

fn main() {
    tauri::Builder::default()
        .plugin(tauri_plugin_shell::init())
        .plugin(tauri_plugin_dialog::init())
        .invoke_handler(tauri::generate_handler![
            get_image_info,
            compress_batch
        ])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
```

---

## 4. 单元测试

### 4.1 压缩器测试

```rust
#[cfg(test)]
mod tests {
    use super::*;
    use std::path::PathBuf;
    use tempfile::tempdir;

    #[test]
    fn test_png_compress() {
        let dir = tempdir().unwrap();
        let input = PathBuf::from("test_images/test.png");
        let output = dir.path().join("output.png");
        
        let compressor = PngCompressor::new();
        let settings = CompressSettings {
            quality: 80,
            algorithm: CompressAlgorithm::Lossless,
            output_type: OutputType::Same,
            custom_output_dir: None,
        };
        
        let result = compressor.compress(&input, &output, &settings);
        assert!(result.is_ok());
        
        let original_size = std::fs::metadata(&input).unwrap().len();
        let compressed_size = result.unwrap();
        assert!(compressed_size <= original_size);
    }

    #[test]
    fn test_image_format_detection() {
        assert_eq!(ImageFormat::from_extension("png"), ImageFormat::Png);
        assert_eq!(ImageFormat::from_extension("jpg"), ImageFormat::Jpeg);
        assert_eq!(ImageFormat::from_extension("jpeg"), ImageFormat::Jpeg);
        assert_eq!(ImageFormat::from_extension("webp"), ImageFormat::WebP);
    }
}
```

---

## 5. 开发命令

```bash
# 编译检查
cargo check

# 运行测试
cargo test

# 构建调试版本
cargo build

# 构建发布版本
cargo build --release

# 代码格式化
cargo fmt

# 代码检查
cargo clippy
```

---

*文档由后端开发角色生成，基于 Rust + Tauri 2.0 技术栈！*
