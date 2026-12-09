#!/usr/bin/env node

import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const PORTFOLIO_BLUEPRINT = {
  success: true,
  data: {
    id: 'portfolio-modern-001',
    type: 'portfolio',
    name: 'Modern Developer Portfolio',
    description: 'A clean, modern portfolio blueprint for developers',
    pages: [
      { name: 'home', path: '/', sections: ['navbar', 'hero', 'projects', 'about', 'contact', 'footer'] },
      { name: 'project', path: '/projects/:id', sections: ['navbar', 'project-hero', 'project-details', 'footer'] }
    ],
    design: { system: 'editorial-dark', density: 'comfortable', motion: 'subtle' },
    constraints: { mobileFirst: true, accessibility: 'AA', performance: 'high', responsive: true },
    framework: 'react',
    stack: ['react', 'tailwindcss']
  }
};

const COMPONENTS = [
  { id: 'navbar-001', name: 'Modern Navbar', category: 'navbar', description: 'Responsive navbar with logo, navigation links, and mobile menu', worksFor: ['portfolio', 'saas', 'dashboard'], styles: ['modern', 'minimal', 'dark'], frameworks: ['react', 'next'], responsive: true, accessibility: 'AA', complexity: 'low', tags: ['navigation', 'header', 'responsive'] },
  { id: 'hero-001', name: 'Developer Hero', category: 'hero', description: 'Hero section with name, title, subtitle, and CTA buttons', worksFor: ['portfolio', 'saas'], styles: ['modern', 'editorial', 'dark'], frameworks: ['react'], responsive: true, accessibility: 'AA', complexity: 'medium', tags: ['hero', 'intro', 'cta'] },
  { id: 'hero-002', name: 'SaaS Hero', category: 'hero', description: 'Hero section with product title, subtitle, and dual CTA buttons', worksFor: ['saas'], styles: ['modern', 'minimal', 'light'], frameworks: ['react', 'next'], responsive: true, accessibility: 'AA', complexity: 'medium', tags: ['hero', 'saas', 'cta'] },
  { id: 'project-grid-001', name: 'Project Grid', category: 'projects', description: 'Responsive grid layout for showcasing projects', worksFor: ['portfolio'], styles: ['modern', 'minimal'], frameworks: ['react'], responsive: true, accessibility: 'AA', complexity: 'medium', tags: ['grid', 'projects', 'portfolio'] },
  { id: 'contact-form-001', name: 'Contact Form', category: 'contact', description: 'Form with name, email, message fields and validation', worksFor: ['portfolio', 'saas'], styles: ['modern', 'minimal'], frameworks: ['react'], responsive: true, accessibility: 'AA', complexity: 'medium', tags: ['form', 'contact'] },
  { id: 'footer-001', name: 'Site Footer', category: 'footer', description: 'Footer with links, social icons, and copyright', worksFor: ['portfolio', 'saas', 'dashboard'], styles: ['modern', 'minimal', 'dark'], frameworks: ['react'], responsive: true, accessibility: 'AA', complexity: 'low', tags: ['footer', 'links', 'social'] },
  { id: 'about-001', name: 'About Section', category: 'about', description: 'About me section with bio, skills, and experience', worksFor: ['portfolio'], styles: ['modern', 'editorial'], frameworks: ['react'], responsive: true, accessibility: 'AA', complexity: 'medium', tags: ['about', 'bio', 'skills'] },
  { id: 'feature-grid-001', name: 'Feature Grid', category: 'features', description: 'Grid of feature cards with icons and descriptions', worksFor: ['saas'], styles: ['modern', 'minimal'], frameworks: ['react'], responsive: true, accessibility: 'AA', complexity: 'medium', tags: ['features', 'grid', 'saas'] }
];

const DESIGN_SYSTEMS = {
  'editorial-dark': {
    name: 'Editorial Dark',
    description: 'A sophisticated dark theme with editorial typography',
    colors: {
      background: '#0a0a0a', surface: '#141414', surfaceHover: '#1a1a1a',
      primary: '#e94225', primaryHover: '#ff5533', secondary: '#8b5cf6', accent: '#06b6d4',
      text: '#f1f1f1', textMuted: '#a1a1aa', textSubtle: '#71717a',
      border: '#27272a', borderHover: '#3f3f46'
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
    density: 'comfortable', style: 'dark'
  },
  'minimal-light': {
    name: 'Minimal Light',
    description: 'Clean and minimal light theme',
    colors: {
      background: '#ffffff', surface: '#fafafa', surfaceHover: '#f4f4f5',
      primary: '#3b82f6', primaryHover: '#2563eb', secondary: '#64748b', accent: '#8b5cf6',
      text: '#18181b', textMuted: '#71717a', textSubtle: '#a1a1aa',
      border: '#e4e4e7', borderHover: '#d4d4d8'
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
    density: 'comfortable', style: 'light'
  },
  'creative-light': {
    name: 'Creative Light',
    description: 'A vibrant and creative light theme',
    colors: {
      background: '#fefefe', surface: '#ffffff', surfaceHover: '#fcfcfc',
      primary: '#ec4899', primaryHover: '#db2777', secondary: '#f59e0b', accent: '#10b981',
      text: '#1f2937', textMuted: '#6b7280', textSubtle: '#9ca3af',
      border: '#f3f4f6', borderHover: '#e5e7eb'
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
    density: 'spacious', style: 'light'
  },
  'corporate-light': {
    name: 'Corporate Light',
    description: 'Professional corporate light theme',
    colors: {
      background: '#ffffff', surface: '#f8f9fa', surfaceHover: '#f1f3f5',
      primary: '#0f172a', primaryHover: '#1e293b', secondary: '#475569', accent: '#22c55e',
      text: '#1e293b', textMuted: '#64748b', textSubtle: '#94a3b8',
      border: '#e2e8f0', borderHover: '#cbd5e1'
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
    density: 'compact', style: 'light'
  }
};

function getWebsiteBlueprint(type) {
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

function searchComponents(query) {
  const { category, worksFor, limit = 50 } = query || {};
  let results = COMPONENTS;
  if (category) results = results.filter(c => c.category === category);
  if (worksFor) results = results.filter(c => c.worksFor.includes(worksFor));
  return { success: true, data: { components: results.slice(0, limit), total: results.length } };
}

function getComponent(id) {
  const component = COMPONENTS.find(c => c.id === id);
  if (!component) return { success: false, error: 'Component not found: ' + id };
  return { success: true, data: component };
}

function searchDesignSystems(query) {
  const { style, limit = 50 } = query || {};
  let results = Object.entries(DESIGN_SYSTEMS).map(([name, system]) => ({ name, ...system }));
  if (style) results = results.filter(d => d.style === style);
  return { success: true, data: { designSystems: results.slice(0, limit), total: results.length } };
}

function getDesignSystem(name) {
  const system = DESIGN_SYSTEMS[name];
  if (!system) return { success: false, error: 'Design system not found: ' + name };
  return { success: true, data: system };
}

function getColorPalette(designName) {
  const system = DESIGN_SYSTEMS[designName];
  if (!system) return { success: false, error: 'Design system not found: ' + designName };
  return { success: true, data: system.colors };
}

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

app.get('/api/health', (req, res) => res.json({ status: 'ok', message: 'dumb2smart web server is running' }));

app.get('/api/tools', (req, res) => res.json({
  tools: [
    { name: 'get_website_blueprint', description: 'Generate a website blueprint' },
    { name: 'search_components', description: 'Search for components' },
    { name: 'get_component', description: 'Get a specific component' },
    { name: 'search_design_systems', description: 'Search for design systems' },
    { name: 'get_design_system', description: 'Get a specific design system' },
    { name: 'get_color_palette', description: 'Get color palette from design system' }
  ]
}));

app.post('/api/get_website_blueprint', (req, res) => res.json(getWebsiteBlueprint(req.body.type)));
app.post('/api/search_components', (req, res) => res.json(searchComponents(req.body)));
app.post('/api/get_component', (req, res) => res.json(getComponent(req.body.id)));
app.post('/api/search_design_systems', (req, res) => res.json(searchDesignSystems(req.body)));
app.post('/api/get_design_system', (req, res) => res.json(getDesignSystem(req.body.name)));
app.post('/api/get_color_palette', (req, res) => res.json(getColorPalette(req.body.designName)));

app.get('/', (req, res) => {
  res.send(generateHtml());
});

function generateHtml() {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>dumb2smart - Website Engineering Intelligence</title>
<script src="https://cdn.tailwindcss.com"></script>
<style>
  body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background: linear-gradient(135deg, #0a0a0a 0%, #1a1a2e 100%); }
  .card { background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.1); border-radius: 12px; backdrop-filter: blur(10px); transition: all 0.3s; }
  .card:hover { border-color: rgba(255,255,255,0.2); transform: translateY(-2px); box-shadow: 0 8px 25px rgba(0,0,0,0.3); }
  .btn { background: linear-gradient(135deg, #e94225 0%, #ff5533 100%); transition: all 0.3s; }
  .btn:hover { background: linear-gradient(135deg, #ff5533 0%, #e94225 100%); transform: translateY(-1px); box-shadow: 0 4px 15px rgba(233,66,37,0.4); }
  .section { display: none; }
</style>
</head>
<body class="min-h-screen text-gray-100">
<div class="container mx-auto px-4 py-8 max-w-6xl">
  <header class="text-center mb-12">
    <h1 class="text-5xl font-bold mb-4 bg-gradient-to-r from-red-500 to-orange-400 bg-clip-text text-transparent">dumb2smart</h1>
    <p class="text-xl text-gray-400">Website Engineering Intelligence for Small LLMs</p>
    <p class="text-sm text-gray-500 mt-2">Move intelligence from the model into the system around the model</p>
  </header>
  <nav class="flex justify-center gap-4 mb-12 flex-wrap">
    <button onclick="show('home')" class="btn px-6 py-2 rounded-lg text-white font-medium">Home</button>
    <button onclick="show('blueprint')" class="btn px-6 py-2 rounded-lg text-white font-medium">Blueprint</button>
    <button onclick="show('components')" class="btn px-6 py-2 rounded-lg text-white font-medium">Components</button>
    <button onclick="show('design')" class="btn px-6 py-2 rounded-lg text-white font-medium">Design</button>
    <button onclick="show('api')" class="btn px-6 py-2 rounded-lg text-white font-medium">API</button>
  </nav>
  <main>
    <div id="home" class="section">
      <div class="text-center max-w-2xl mx-auto">
        <div class="mb-8">
          <div class="inline-block p-4 bg-gradient-to-br from-red-500/20 to-orange-500/20 rounded-2xl mb-6"><div class="text-6xl">🚀</div></div>
          <h2 class="text-3xl font-bold mb-4">Welcome to dumb2smart</h2>
          <p class="text-gray-400 mb-8">Production-grade MCP server and website-generation intelligence system that helps small/local coding LLMs build significantly better websites.</p>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div class="card p-6 text-left"><div class="text-3xl mb-3">📋</div><h3 class="text-xl font-bold mb-2">Website Blueprints</h3><p class="text-gray-400 text-sm">Structured website architecture for portfolios, SaaS, and dashboards</p></div>
          <div class="card p-6 text-left"><div class="text-3xl mb-3">🧩</div><h3 class="text-xl font-bold mb-2">Component Library</h3><p class="text-gray-400 text-sm">Reusable, semantic components with metadata and variants</p></div>
          <div class="card p-6 text-left"><div class="text-3xl mb-3">🎨</div><h3 class="text-xl font-bold mb-2">Design Systems</h3><p class="text-gray-400 text-sm">Complete design DNA with colors, typography, spacing, and more</p></div>
        </div>
        <div class="card p-6 mb-6">
          <h3 class="text-xl font-bold mb-4">💡 The Philosophy</h3>
          <p class="text-gray-400 mb-4"><strong class="text-white">Move intelligence from the model into the system around the model.</strong></p>
          <p class="text-gray-400 text-sm leading-relaxed">A small model like LFM 2.5/2.6B doesn't need to invent website architecture, design systems, components, responsive rules, and animations from scratch. dumb2smart provides structured engineering/design intelligence through MCP tools.</p>
        </div>
        <div class="card p-6">
          <h3 class="text-xl font-bold mb-4">🎯 Quick Start</h3>
          <ol class="text-gray-400 text-sm space-y-2 list-decimal list-inside">
            <li>Click any button above to explore blueprints, components, and designs</li>
            <li>Use the REST API endpoints for programmatic access</li>
            <li>Integrate with MCP client for full functionality</li>
            <li>Build amazing websites with structured intelligence</li>
          </ol>
        </div>
      </div>
    </div>
    <div id="blueprint" class="section" style="display:none">
      <div class="card p-6">
        <h2 class="text-2xl font-bold mb-4">Get Website Blueprint</h2>
        <div class="flex gap-4 mb-6 flex-wrap">
          <button onclick="getBlueprint('portfolio')" class="px-4 py-2 bg-gray-800 rounded-lg hover:bg-gray-700">Portfolio</button>
          <button onclick="getBlueprint('saas')" class="px-4 py-2 bg-gray-800 rounded-lg hover:bg-gray-700">SaaS</button>
          <button onclick="getBlueprint('dashboard')" class="px-4 py-2 bg-gray-800 rounded-lg hover:bg-gray-700">Dashboard</button>
        </div>
        <div id="blueprint-result" class="bg-gray-900 p-4 rounded text-green-400 text-sm max-h-96 overflow-auto"></div>
      </div>
    </div>
    <div id="components" class="section" style="display:none">
      <div class="card p-6 mb-6">
        <h2 class="text-2xl font-bold mb-4">Search Components</h2>
        <div class="flex gap-4 mb-6 flex-wrap">
          <select id="cat" class="px-4 py-2 bg-gray-800 rounded-lg border border-gray-600"><option value="">All Categories</option><option value="navbar">Navbar</option><option value="hero">Hero</option><option value="footer">Footer</option><option value="projects">Projects</option><option value="contact">Contact</option><option value="features">Features</option></select>
          <select id="type" class="px-4 py-2 bg-gray-800 rounded-lg border border-gray-600"><option value="">All Types</option><option value="portfolio">Portfolio</option><option value="saas">SaaS</option></select>
          <button onclick="searchComp()" class="btn px-6 py-2 rounded-lg text-white">Search</button>
        </div>
        <div id="comp-result" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"></div>
      </div>
      <div class="card p-6">
        <h2 class="text-2xl font-bold mb-4">Get Component</h2>
        <div class="flex gap-4 mb-6">
          <input id="cid" type="text" placeholder="Component ID" class="px-4 py-2 bg-gray-800 rounded-lg border border-gray-600 flex-1">
          <button onclick="getComp()" class="btn px-6 py-2 rounded-lg text-white">Get</button>
        </div>
        <div id="comp-detail" class="bg-gray-900 p-4 rounded text-green-400 text-sm max-h-96 overflow-auto"></div>
      </div>
    </div>
    <div id="design" class="section" style="display:none">
      <div class="card p-6 mb-6">
        <h2 class="text-2xl font-bold mb-4">Design Systems</h2>
        <div class="flex gap-4 mb-6 flex-wrap">
          <select id="dstyle" class="px-4 py-2 bg-gray-800 rounded-lg border border-gray-600"><option value="">All</option><option value="dark">Dark</option><option value="light">Light</option></select>
          <button onclick="searchDesign()" class="btn px-6 py-2 rounded-lg text-white">Search</button>
        </div>
        <div id="design-result" class="grid grid-cols-1 md:grid-cols-2 gap-6"></div>
      </div>
      <div class="card p-6 mb-6">
        <h2 class="text-2xl font-bold mb-4">Get Design System</h2>
        <div class="flex gap-4 mb-6">
          <select id="dname" class="px-4 py-2 bg-gray-800 rounded-lg border border-gray-600"><option value="">Select...</option><option value="editorial-dark">Editorial Dark</option><option value="minimal-light">Minimal Light</option><option value="creative-light">Creative Light</option><option value="corporate-light">Corporate Light</option></select>
          <button onclick="getDesign()" class="btn px-6 py-2 rounded-lg text-white">Get</button>
        </div>
        <div id="design-detail" class="bg-gray-900 p-4 rounded text-green-400 text-sm max-h-96 overflow-auto"></div>
      </div>
      <div class="card p-6">
        <h2 class="text-2xl font-bold mb-4">Get Color Palette</h2>
        <div class="flex gap-4 mb-6">
          <select id="pname" class="px-4 py-2 bg-gray-800 rounded-lg border border-gray-600"><option value="">Select...</option><option value="editorial-dark">Editorial Dark</option><option value="minimal-light">Minimal Light</option><option value="creative-light">Creative Light</option><option value="corporate-light">Corporate Light</option></select>
          <button onclick="getPalette()" class="btn px-6 py-2 rounded-lg text-white">Get</button>
        </div>
        <div id="palette-result" class="flex gap-4 flex-wrap"></div>
      </div>
    </div>
    <div id="api" class="section" style="display:none">
      <div class="card p-6">
        <h2 class="text-2xl font-bold mb-4">REST API Endpoints</h2>
        <p class="text-gray-400 mb-6">All endpoints are POST requests with JSON body (except GET)</p>
        <div class="space-y-2 text-sm">
          <div class="p-3 bg-gray-900/50 rounded">POST /api/get_website_blueprint - { "type": "portfolio" }</div>
          <div class="p-3 bg-gray-900/50 rounded">POST /api/search_components - { category?, worksFor? }</div>
          <div class="p-3 bg-gray-900/50 rounded">POST /api/get_component - { "id": "hero-001" }</div>
          <div class="p-3 bg-gray-900/50 rounded">POST /api/search_design_systems - { style? }</div>
          <div class="p-3 bg-gray-900/50 rounded">POST /api/get_design_system - { "name": "editorial-dark" }</div>
          <div class="p-3 bg-gray-900/50 rounded">POST /api/get_color_palette - { "designName": "editorial-dark" }</div>
          <div class="p-3 bg-gray-900/50 rounded">GET /api/health - Health check</div>
          <div class="p-3 bg-gray-900/50 rounded">GET /api/tools - List all tools</div>
        </div>
        <div class="mt-8 p-4 bg-gray-900/50 rounded-lg">
          <h3 class="text-lg font-bold mb-2">Example cURL:</h3>
          <pre class="text-sm text-green-400 overflow-auto">curl -X POST http://localhost:3000/api/get_website_blueprint \\\n  -H "Content-Type: application/json" \\\n  -d '{"type": "portfolio"}'</pre>
        </div>
      </div>
    </div>
  </main>
  <footer class="text-center mt-12 pt-8 border-t border-gray-800">
    <p class="text-gray-500 text-sm">dumb2smart - Website Engineering Intelligence System</p>
  </footer>
</div>
<script>
function show(name) {
  document.querySelectorAll('.section').forEach(s => s.style.display = 'none');
  document.getElementById(name).style.display = 'block';
}
async function api(endpoint, data) {
  const res = await fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data || {}) });
  return await res.json();
}
async function getBlueprint(type) {
  const el = document.getElementById('blueprint-result');
  el.innerHTML = 'Loading...';
  const data = await api('/api/get_website_blueprint', { type });
  el.innerHTML = '<pre>' + JSON.stringify(data, null, 2) + '</pre>';
}
async function searchComp() {
  const el = document.getElementById('comp-result');
  el.innerHTML = 'Loading...';
  const data = await api('/api/search_components', { category: document.getElementById('cat').value, worksFor: document.getElementById('type').value });
  if (data.success) {
    el.innerHTML = data.data.components.map(c => '<div class="card p-4 cursor-pointer" onclick="document.getElementById(\'cid\').value=\''+c.id+'\';getComp();show(\'components\')">'+c.name+'<div class="text-gray-400 text-sm">'+c.category+'</div><div class="text-gray-500 text-xs">'+c.description+'</div><div class="text-gray-500 text-xs">'+c.worksFor.join(', ')+' | '+c.complexity+'</div></div>').join('');
  }
}
async function getComp() {
  const id = document.getElementById('cid').value;
  const el = document.getElementById('comp-detail');
  el.innerHTML = 'Loading...';
  const data = await api('/api/get_component', { id });
  el.innerHTML = '<pre>' + JSON.stringify(data, null, 2) + '</pre>';
}
async function searchDesign() {
  const el = document.getElementById('design-result');
  el.innerHTML = 'Loading...';
  const data = await api('/api/search_design_systems', { style: document.getElementById('dstyle').value });
  if (data.success) {
    el.innerHTML = data.data.designSystems.map(d => '<div class="card p-4 cursor-pointer" onclick="document.getElementById(\'dname\').value=\''+d.name+'\';getDesign();show(\'design\')">'+d.name+'<div class="text-gray-400 text-sm">'+d.style+' | '+d.density+'</div><div class="text-gray-500 text-xs">'+d.description+'</div></div>').join('');
  }
}
async function getDesign() {
  const name = document.getElementById('dname').value;
  const el = document.getElementById('design-detail');
  el.innerHTML = 'Loading...';
  const data = await api('/api/get_design_system', { name });
  el.innerHTML = '<pre>' + JSON.stringify(data, null, 2) + '</pre>';
}
async function getPalette() {
  const name = document.getElementById('pname').value;
  const el = document.getElementById('palette-result');
  el.innerHTML = 'Loading...';
  const data = await api('/api/get_color_palette', { designName: name });
  if (data.success) {
    el.innerHTML = Object.entries(data.data).map(([k,v]) => '<div class="flex flex-col items-center gap-1"><div class="w-8 h-8 rounded border-2 border-gray-600" style="background:'+v+'"></div><span class="text-xs">'+k+'</span></div>').join('');
  }
}
show('home');
searchComp();
searchDesign();
</script>
</body>
</html>`;
}

app.listen(PORT, '0.0.0.0', () => {
  console.log('dumb2smart Web Server');
  console.log('====================');
  console.log('Web UI:  http://localhost:' + PORT);
  console.log('API:     http://localhost:' + PORT + '/api');
  console.log('MCP:     node simple-server.js');
});

export default app;
