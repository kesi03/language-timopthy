# 🌐 i18n MCP Server

A lightweight, provider‑agnostic **Model Context Protocol (MCP)** server for managing translation files, detecting missing keys, and auto‑translating content using multiple fallback providers.

This server is designed for teams who maintain `locales/<lang>/translation.json` files and want a clean, automated workflow for keeping them in sync.

---

## ✨ Features

- 🔍 **List available languages**  
- 🗂️ **List all translation keys** across all languages  
- ❓ **Detect missing translations**  
- 🤖 **Auto‑translate missing keys** using a provider fallback chain  
- ✏️ **Update individual translations**  
- 🧩 Modular provider system (MyMemory, LibreTranslate, Lingva, easily extendable)  
- ⚡ Fast, simple, file‑based i18n workflow  

---

## 📦 Installation

```bash
npm install
npm run build