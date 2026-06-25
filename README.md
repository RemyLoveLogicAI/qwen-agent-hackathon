# Qwen Agent Hackathon Project - NaughtyOS Mini

$70k Hackathon Entry | Deadline: July 9, 2026

## Concept
A lightweight agentic OS that uses Qwen models for:
- **Vision**: Scene understanding, UI automation
- **Code**: Agent skill generation, CLAUDE.md optimization  
- **Text**: Multi-turn conversation with persistent memory

## Architecture
```
qwen-agent-hackathon/
├── src/
│   ├── agents/      # Agent personas (kai, codex, etc.)
│   ├── skills/      # Reusable agent skills
│   ├── ui/          # Web dashboard
│   └── api/         # Alibaba Cloud deployment endpoints
├── .qwen/           # Qwen IDE configuration
└── README.md
```

## Quick Start
```bash
bun run src/api/server.ts
```

## Deployment
Alibaba Cloud Dashscope integration for Qwen models.

## License
MIT
