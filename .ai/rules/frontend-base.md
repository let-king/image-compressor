# Frontend Base Rules

## Purpose
约束通用前端项目的开发行为与代码组织方式，作为所有前端项目的基础规范。

## Core Rules
1. 命名一致：组件 PascalCase、函数/变量 camelCase、常量 UPPER_SNAKE_CASE。
2. 组件职责单一，超出职责的逻辑应拆分。
3. 禁止重复逻辑，复用部分抽象为函数 / composable / hook。
4. 必须处理 loading / empty / error 三种边界状态。
5. 在冲突时优先可维护性。

## Review Focus
- 是否存在职责过重的组件
- 是否存在重复逻辑
- 是否遗漏边界状态处理
