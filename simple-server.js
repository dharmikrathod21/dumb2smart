#!/usr/bin/env node

// dumb2smart MCP Server
// Run: node simple-server.js
// This provides MCP tools for website engineering intelligence

import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { CallToolRequestSchema, ListToolsRequestSchema } from '@modelcontextprotocol/sdk/types.js';

// Mock data for demonstration
const PORTFOLIO_BLUEPRINT = {
  success: true,
  data: {
    id: 'portfolio-modern-001',
    type: 'portfolio',
    name: 'Modern Developer Portfolio',
    description: 'A clean, modern portfolio blueprint for developers',
    pages: [
      {
        name: 'home',
        path: '/',
        sections: ['navbar', 'hero', 'projects', 'about', 'contact', 'footer']
      },
      {
        name: 'project',
        path: '/projects/:id',
        sections: ['navbar', 'project-hero', 'project-details', 'footer']
      }
    ],
    design: {
      system: 'editorial-dark',
      density: 'comfortable',
      motion: 'subtle'
    },
    constraints: {
      mobileFirst: true,
      accessibility: 'AA',
      performance: 'high',
      responsive: true
    },
    framework: 'react',
    stack: ['react', 'tailwindcss']
  }
};

const COMPONENTS = [
  {
    id: 'navbar-001',
    name: 'Modern Navbar',
    category: 'navbar',
    description: 'Responsive navbar with logo, navigation links, and mobile menu',
    worksFor: ['portfolio', 'saas', 'dashboard'],
    styles: ['modern', 'minimal', 'dark'],
    frameworks: ['react', 'next'],
    responsive: true,
    accessibility: 'AA',
    complexity: 'low',
    tags: ['navigation', 'header', 'responsive']
  },
  {
    id: 'hero-001',
    name: 'Developer Hero',
    category: 'hero',
    description: 'Hero section with name, title, subtitle, and CTA buttons',
    worksFor: ['portfolio', 'saas'],
    styles: ['modern', 'editorial', 'dark'],
    frameworks: ['react'],
    responsive: true,
    accessibility: 'AA',
    complexity: 'medium',
    tags: ['hero', 'intro', 'cta']
  },
  {
    id: 'hero-002',
    name: 'SaaS Hero',
    category: 'hero',
    description: 'Hero section with product title, subtitle, and dual CTA buttons',
    worksFor: ['saas'],
    styles: ['modern', 'minimal', 'light'],
    frameworks: ['react', 'next'],
    responsive: true,
    accessibility: 'AA',
    complexity: 'medium',
    tags: ['hero', 'saas', 'cta']
  },
  {
    id: 'project-grid-001',
    name: 'Project Grid',
    category: 'projects',
    description: 'Responsive grid layout for showcasing projects',
    worksFor: ['portfolio'],
    styles: ['modern', 'minimal'],
    frameworks: ['react'],
    responsive: true,
    accessibility: 'AA',
    complexity: 'medium',
    tags: ['grid', 'projects', 'portfolio']
  },
  {
    id: 'contact-form-001',
    name: 'Contact Form',
    category: 'contact',
    description: 'Form with name, email, message fields and validation',
    worksFor: ['portfolio', 'saas'],
    styles: ['modern', 'minimal'],
    frameworks: ['react'],
    responsive: true,
    accessibility: 'AA',
    complexity: 'medium',
    tags: ['form', 'contact']
  },
  {
    id: 'footer-001',
    name: 'Site Footer',
    category: 'footer',
    description: 'Footer with links, social icons, and copyright',
    worksFor: ['portfolio', 'saas', 'dashboard'],
    styles: ['modern', 'minimal', 'dark'],
    frameworks: ['react'],
    responsive: true,
    accessibility: 'AA',
    complexity: 'low',
    tags: ['footer', 'links', 'social']
  },
  {
    id: 'about-001',
    name: 'About Section',
    category: 'about',
    description: 'About me section with bio, skills, and experience',
    worksFor: ['portfolio'],
    styles: ['modern', 'editorial'],
    frameworks: ['react'],
    responsive: true,
    accessibility: 'AA',
    complexity: 'medium',
    tags: ['about', 'bio', 'skills']
  },
  {
    id: 'feature-grid-001',
    name: 'Feature Grid',
    category: 'features',
    description: 'Grid of feature cards with icons and descriptions',
    worksFor: ['saas'],
    styles: ['modern', 'minimal'],
    frameworks: ['react'],
    responsive: true,
    accessibility: 'AA',
    complexity: 'medium',
    tags: ['features', 'grid', 'saas']
  }
];

const DESIGN_SYSTEMS = {
  'editorial-dark': {
    name: 'Editorial Dark',
    description: 'A sophisticated dark theme with editorial typography',
    colors: {
      background: '#0a0a0a',
      surface: '#141414',
      surfaceHover: '#1a1a1a',
      primary: '#e94225',
      primaryHover: '#ff5533',
      secondary: '#8b5cf6',
      accent: '#06b6d4',
      text: '#f1f1f1',
      textMuted: '#a1a1aa',
      textSubtle: '#71717a',
      border: '#27272a',
      borderHover: '#3f3f46'
    },
    typography: {
      display: { fontFamily: 'Inter', fontSize: '4rem', fontWeight: 700, lineHeight: 1.1 },
      heading: { fontFamily: 'Inter', fontSize: '2.5rem', fontWeight: 700, lineHeight: 1.2 },
      subheading: { fontFamily: 'Inter', fontSize: '1.5rem', fontWeight: 600, lineHeight: 1.3 },
      body: { fontFamily: 'Inter', fontSize: '1rem', fontWeight: 400, lineHeight: 1.6 },
      mono: { fontFamily: 'Fira Code', fontSize: '0.875rem', fontWeight: 400, lineHeight: 1.5 }
    },
    spacing: { base: 4, scale: [0, 4, 8, 12, 16, 24, 32, 48, 64, 96, 128] },
    shape: { radius: { sm: 4, md: 8, lg: 12, xl: 16, full: 9999 }, border: { width: 1, style: 'solid' } },
    motion: { enabled: true, duration: { fast: 150, normal: 250, slow: 400 }, easing: 'cubic-bezier(0.4, 0, 0.2, 1)' },
    density: 'comfortable',
    style: 'dark'
  },
  'minimal-light': {
    name: 'Minimal Light',
    description: 'Clean and minimal light theme',
    colors: {
      background: '#ffffff',
      surface: '#fafafa',
      surfaceHover: '#f4f4f5',
      primary: '#3b82f6',
      primaryHover: '#2563eb',
      secondary: '#64748b',
      accent: '#8b5cf6',
      text: '#18181b',
      textMuted: '#71717a',
      textSubtle: '#a1a1aa',
      border: '#e4e4e7',
      borderHover: '#d4d4d8'
    },
    typography: {
      display: { fontFamily: 'Inter', fontSize: '4rem', fontWeight: 700, lineHeight: 1.1 },
      heading: { fontFamily: 'Inter', fontSize: '2.5rem', fontWeight: 700, lineHeight: 1.2 },
      subheading: { fontFamily: 'Inter', fontSize: '1.5rem', fontWeight: 600, lineHeight: 1.3 },
      body: { fontFamily: 'Inter', fontSize: '1rem', fontWeight: 400, lineHeight: 1.6 },
      mono: { fontFamily: 'Fira Code', fontSize: '0.875rem', fontWeight: 400, lineHeight: 1.5 }
    },
    spacing: { base: 4, scale: [0, 4, 8, 12, 16, 24, 32, 48, 64] },
    shape: { radius: { sm: 4, md: 6, lg: 8, xl: 12, full: 9999 }, border: { width: 1, style: 'solid' } },
    motion: { enabled: true, duration: { fast: 150, normal: 200, slow: 300 } },
    density: 'comfortable',
    style: 'light'
  },
  'creative-light': {
    name: 'Creative Light',
    description: 'A vibrant and creative light theme',
    colors: {
      background: '#fefefe',
      surface: '#ffffff',
      surfaceHover: '#fcfcfc',
      primary: '#ec4899',
      primaryHover: '#db2777',
      secondary: '#f59e0b',
      accent: '#10b981',
      text: '#1f2937',
      textMuted: '#6b7280',
      textSubtle: '#9ca3af',
      border: '#f3f4f6',
      borderHover: '#e5e7eb'
    },
    typography: {
      display: { fontFamily: 'Inter', fontSize: '4rem', fontWeight: 800, lineHeight: 1.1 },
      heading: { fontFamily: 'Inter', fontSize: '2.5rem', fontWeight: 800, lineHeight: 1.2 },
      subheading: { fontFamily: 'Inter', fontSize: '1.5rem', fontWeight: 700, lineHeight: 1.3 },
      body: { fontFamily: 'Inter', fontSize: '1rem', fontWeight: 400, lineHeight: 1.7 },
      mono: { fontFamily: 'Fira Code', fontSize: '0.875rem', fontWeight: 400, lineHeight: 1.6 }
    },
    spacing: { base: 8, scale: [0, 8, 16, 24, 32, 48, 64, 96] },
    shape: { radius: { sm: 8, md: 12, lg: 16, xl: 24, full: 9999 }, border: { width: 2, style: 'solid' } },
    motion: { enabled: true, duration: { fast: 200, normal: 300, slow: 500 }, easing: 'cubic-bezier(0.34, 1.56, 0.64, 1)' },
    density: 'spacious',
    style: 'light'
  },
  'corporate-light': {
    name: 'Corporate Light',
    description: 'Professional corporate light theme',
    colors: {
      background: '#ffffff',
      surface: '#f8f9fa',
      surfaceHover: '#f1f3f5',
      primary: '#0f172a',
      primaryHover: '#1e293b',
      secondary: '#475569',
      accent: '#22c55e',
      text: '#1e293b',
      textMuted: '#64748b',
      textSubtle: '#94a3b8',
      border: '#e2e8f0',
      borderHover: '#cbd5e1'
    },
    typography: {
      display: { fontFamily: 'Inter', fontSize: '3.5rem', fontWeight: 700, lineHeight: 1.1 },
      heading: { fontFamily: 'Inter', fontSize: '2rem', fontWeight: 700, lineHeight: 1.25 },
      subheading: { fontFamily: 'Inter', fontSize: '1.25rem', fontWeight: 600, lineHeight: 1.35 },
      body: { fontFamily: 'Inter', fontSize: '1rem', fontWeight: 400, lineHeight: 1.65 },
      mono: { fontFamily: 'Fira Code', fontSize: '0.875rem', fontWeight: 400, lineHeight: 1.55 }
    },
    spacing: { base: 4, scale: [0, 4, 8, 12, 16, 20, 24, 32, 40] },
    shape: { radius: { sm: 2, md: 4, lg: 6, xl: 8, full: 9999 }, border: { width: 1, style: 'solid' } },
    motion: { enabled: true, duration: { fast: 150, normal: 250, slow: 400 } },
    density: 'compact',
    style: 'light'
  }
};

// Tool handlers
const TOOLS = {
  get_website_blueprint: {
    description: 'Generate a website blueprint',
    handler: async (args) => {
      const type = args?.type || 'portfolio';
      if (type === 'portfolio') return PORTFOLIO_BLUEPRINT;
      return {
        success: true,
        data: {
          id: type + '-default-001',
          type,
          name: type.charAt(0).toUpperCase() + type.slice(1) + ' Website',
          description: 'Default blueprint for ' + type,
          pages: [{ name: 'home', path: '/', sections: ['navbar', 'hero', 'footer'] }],
          design: { system: 'minimal-light', density: 'comfortable', motion: 'subtle' },
          constraints: { mobileFirst: true, accessibility: 'AA', performance: 'high', responsive: true },
          framework: 'react',
          stack: ['react', 'tailwindcss']
        }
      };
    }
  },
  search_components: {
    description: 'Search for components',
    handler: async (args) => {
      const { category, worksFor, limit = 50 } = args || {};
      let results = COMPONENTS;
      if (category) results = results.filter(c => c.category === category);
      if (worksFor) results = results.filter(c => c.worksFor.includes(worksFor));
      return {
        success: true,
        data: {
          components: results.slice(0, limit),
          total: results.length
        }
      };
    }
  },
  get_component: {
    description: 'Get a specific component',
    handler: async (args) => {
      const id = args?.id;
      const component = COMPONENTS.find(c => c.id === id);
      if (!component) return { success: false, error: 'Component not found: ' + id };
      return { success: true, data: component };
    }
  },
  search_design_systems: {
    description: 'Search for design systems',
    handler: async (args) => {
      const { style, limit = 50 } = args || {};
      let results = Object.entries(DESIGN_SYSTEMS).map(([name, system]) => ({ name, ...system }));
      if (style) results = results.filter(d => d.style === style);
      return {
        success: true,
        data: {
          designSystems: results.slice(0, limit),
          total: results.length
        }
      };
    }
  },
  get_design_system: {
    description: 'Get a specific design system',
    handler: async (args) => {
      const name = args?.name;
      const system = DESIGN_SYSTEMS[name];
      if (!system) return { success: false, error: 'Design system not found: ' + name };
      return { success: true, data: system };
    }
  },
  get_color_palette: {
    description: 'Get color palette from design system',
    handler: async (args) => {
      const designName = args?.designName;
      const system = DESIGN_SYSTEMS[designName];
      if (!system) return { success: false, error: 'Design system not found: ' + designName };
      return { success: true, data: system.colors };
    }
  }
};

// Create and start the server
const server = new Server(
  { name: 'dumb2smart-mcp-server', version: '1.0.0' },
  { capabilities: {} }
);

server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name, arguments: args } = request.params;
  const tool = TOOLS[name];
  if (!tool) {
    throw new Error('Tool not found: ' + name);
  }
  try {
    return await tool.handler(args);
  } catch (error) {
    return { success: false, error: error.message };
  }
});

server.setRequestHandler(ListToolsRequestSchema, async () => ({
  tools: Object.entries(TOOLS).map(([name, tool]) => ({
    name,
    description: tool.description
  }))
}));

const transport = new StdioServerTransport();

console.log('Starting dumb2smart MCP server...');
console.log('');

await server.connect(transport);

console.log('✓ dumb2smart MCP server ready!');
console.log('');
console.log('Available tools:');
Object.entries(TOOLS).forEach(([name, tool]) => {
  console.log('  - ' + name + ': ' + tool.description);
});
console.log('');
console.log('Waiting for MCP connections...');