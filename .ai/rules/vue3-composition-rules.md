# Vue 3 Composition Rules

## Purpose
约束 Vue 3 项目中的组件实现方式，确保 AI 输出符合 Composition API 最佳实践。

## Core Rules
1. 所有组件逻辑使用 Composition API（`<script setup>`）。
2. 禁止使用 `this`。
3. 优先使用 `ref`、`computed`、`watch`、`onMounted`。
4. 可复用/复杂逻辑抽离为 `useXxx` composables。
5. 模板保持简洁。

## Review Focus
- 是否存在 Options API 风格代码
- 是否存在过重模板逻辑
- 是否复用 composables
