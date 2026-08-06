---
name: codegraph
description: Use when exploring code structures, searching for symbol definitions, tracing function call graphs, or analyzing dependencies in repositories indexed by CodeGraph.
---

# CodeGraph Exploration Skill

## Overview
CodeGraph provides deep symbol indexing, call path graph exploration, and cross-reference analysis for codebases. This skill instructs the AI agent on how and when to reach for CodeGraph tools before using raw text search or file reading.

## When to Use
Use when:
- Exploring a codebase to understand architecture, symbol definitions, or call hierarchies
- Locating functions, classes, interfaces, or type definitions across multiple modules
- Tracing dynamic dispatch hops, caller/callee relationships, and interface implementations
- A `.codegraph/` directory exists in the workspace root

## Workflow & Guidelines

1. **Check for Indexing**:
   Check if `.codegraph/` directory exists in the project root. If present, prefer CodeGraph over `grep` or reading raw source files.

2. **Using MCP Tool (`codegraph_explore`)**:
   Call the MCP tool `codegraph_explore` with the symbol name or targeted question:
   - Example query: `find definition of ProcessOrder`
   - Example query: `show callers of calculateDiscount`

3. **Using Command Line (`codegraph explore`)**:
   If running CLI commands:
   ```bash
   codegraph explore "<symbol name or query>"
   ```

4. **Integration with Code Editing**:
   Use CodeGraph to verify line numbers and symbol signatures before modifying code, ensuring preserve-on-edit accuracy.
