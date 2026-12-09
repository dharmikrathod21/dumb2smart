# dumb2smart

Website Engineering Intelligence for Small LLMs

## What is dumb2smart?

**dumb2smart** is a production-grade MCP server and website-generation intelligence system that helps small/local coding LLMs (like LFM 2.5/2.6B) build significantly better websites.

### The Philosophy

**Move intelligence from the model into the system around the model.**

A small model doesn't need to invent website architecture, design systems, components, responsive rules, and animations from scratch. dumb2smart provides structured engineering/design intelligence through MCP tools.

## Quick Start

### Option 1: Web UI + REST API

```bash
# Install dependencies
npm install

# Start the web server
node web-server.js

# Open in browser
# http://localhost:3000
```

### Option 2: MCP Server

```bash
# Install MCP SDK
npm install @modelcontextprotocol/sdk

# Start MCP server
node simple-server.js
```

## Features

### Website Blueprints
- Portfolio, SaaS, Dashboard blueprints
- Structured pages and sections
- Design system references
- Constraints (mobile-first, accessibility, performance)

### Component Library
- Navbar, Hero, Footer, Project Grid, Contact Form, About, Feature Grid
- Metadata: category, worksFor, styles, frameworks, complexity, accessibility
- Searchable and filterable

### Design Systems
- Editorial Dark, Minimal Light, Creative Light, Corporate Light
- Complete color palettes
- Typography systems
- Spacing, shape, motion configurations
- Density and style settings

## REST API Endpoints

All endpoints are POST requests with JSON body (except GET):

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/health` | Health check |
| GET | `/api/tools` | List all tools |
| POST | `/api/get_website_blueprint` | Get a website blueprint |
| POST | `/api/search_components` | Search for components |
| POST | `/api/get_component` | Get a specific component |
| POST | `/api/search_design_systems` | Search design systems |
| POST | `/api/get_design_system` | Get a specific design system |
| POST | `/api/get_color_palette` | Get color palette from design system |

### Example API Usage

```bash
# Get a portfolio blueprint
curl -X POST http://localhost:3000/api/get_website_blueprint \\
  -H "Content-Type: application/json" \\
  -d '{"type": "portfolio"}'

# Search for hero components
curl -X POST http://localhost:3000/api/search_components \\
  -H "Content-Type: application/json" \\
  -d '{"category": "hero"}'

# Get a specific design system
curl -X POST http://localhost:3000/api/get_design_system \\
  -H "Content-Type: application/json" \\
  -d '{"name": "editorial-dark"}'
```

## MCP Tools

When running as an MCP server, these tools are available:

| Tool | Description |
|------|-------------|
| `get_website_blueprint` | Generate a website blueprint |
| `search_components` | Search for components |
| `get_component` | Get a specific component |
| `search_design_systems` | Search for design systems |
| `get_design_system` | Get a specific design system |
| `get_color_palette` | Get color palette from design system |

## Project Structure

```
dumb2smart/
├── web-server.js      # Web UI + REST API server
├── simple-server.js   # MCP server
├── package.json
└── README.md
```

## Requirements

- Node.js >= 18.0.0
- npm or yarn

## License

MIT
