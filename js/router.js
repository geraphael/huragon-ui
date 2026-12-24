// Router & Module Loader
import { qs } from './utils/dom.js';
import { getToolMeta } from './tools-registry.js';

const generatorsMap = {
  // Studio Home Dashboard
  'overview': () => import('./generators/overview.js'),

  // Gradients
  'mesh-gradient': () => import('./generators/mesh-gradient.js'),
  'gradient-builder': () => import('./generators/gradient-builder.js'),
  'animated-gradient': () => import('./generators/animated-gradient.js'),
  'aurora-gradient': () => import('./generators/aurora-gradient.js'),

  // Effects & Shadows
  'glassmorphism': () => import('./generators/glassmorphism.js'),
  'box-shadow': () => import('./generators/box-shadow.js'),
  'css-filters': () => import('./generators/css-filters.js'),
  'text-effects': () => import('./generators/text-effects.js'),
  'transform-3d': () => import('./generators/transform-3d.js'),
  'neumorphism': () => import('./generators/neumorphism.js'),

  // Shapes
  'svg-wave': () => import('./generators/svg-wave.js'),
  'svg-blob': () => import('./generators/svg-blob.js'),
  'clip-path': () => import('./generators/clip-path.js'),
  'border-radius': () => import('./generators/border-radius.js'),

  // Layout
  'grid-generator': () => import('./generators/grid-generator.js'),
  'flexbox-playground': () => import('./generators/flexbox-playground.js'),

  // Responsive
  'responsive-preview': () => import('./generators/responsive-preview.js'),
  'media-query': () => import('./generators/media-query.js'),
  'responsive-typography': () => import('./generators/responsive-typography.js'),

  // Components
  'app-canvas': () => import('./generators/app-canvas.js'),
  'blocks-studio': () => import('./generators/blocks-studio.js'),
  'button-generator': () => import('./generators/button-generator.js'),
  'card-designer': () => import('./generators/card-designer.js'),
  'modal-dialog': () => import('./generators/modal-dialog.js'),
  'tabs-component': () => import('./generators/tabs-component.js'),
  'charts-studio': () => import('./generators/charts-studio.js'),
  'table-styler': () => import('./generators/table-styler.js'),
  'list-accordion': () => import('./generators/list-accordion.js'),
  'navbar-builder': () => import('./generators/navbar-builder.js'),
  'form-input-styler': () => import('./generators/form-input-styler.js'),
  'toggle-checkbox': () => import('./generators/toggle-checkbox.js'),
  'tooltip-generator': () => import('./generators/tooltip-generator.js'),
  'badge-tag': () => import('./generators/badge-tag.js'),
  'avatar-stack': () => import('./generators/avatar-stack.js'),
  'divider-separator': () => import('./generators/divider-separator.js'),

  // Animations & Loaders
  'loading-spinner': () => import('./generators/loading-spinner.js'),
  'skeleton-screen': () => import('./generators/skeleton-screen.js'),
  'hover-effects': () => import('./generators/hover-effects.js'),
  'keyframe-animator': () => import('./generators/keyframe-animator.js'),
  'text-animations': () => import('./generators/text-animations.js'),

  // Patterns
  'background-patterns': () => import('./generators/background-patterns.js'),
  'noise-texture': () => import('./generators/noise-texture.js'),
  'underline-effects': () => import('./generators/underline-effects.js'),

  // Color & Typography
  'color-palette': () => import('./generators/color-palette.js'),
  'contrast-checker': () => import('./generators/contrast-checker.js'),
  'typography-scale': () => import('./generators/typography-scale.js'),
  'font-pairing': () => import('./generators/font-pairing.js'),
  'design-projects': () => import('./generators/design-projects.js'),

  // Utilities
  'scrollbar-styler': () => import('./generators/scrollbar-styler.js'),
  'easing-editor': () => import('./generators/easing-editor.js'),
  'transition-builder': () => import('./generators/transition-builder.js'),
  'color-converter': () => import('./generators/color-converter.js'),
  'spacing-calculator': () => import('./generators/spacing-calculator.js'),
  'aspect-ratio': () => import('./generators/aspect-ratio.js'),
  'css-reset': () => import('./generators/css-reset.js')
};

export async function navigateTo(toolId, onCodeUpdate) {
  const loader = generatorsMap[toolId];
  const meta = getToolMeta(toolId);

  // Toggle Studio Home layout mode on workspace
  const workspace = qs('#workspace');
  if (workspace) {
    workspace.classList.toggle('studio-home-mode', toolId === 'overview');
  }

  // Record recent activity for generators (exclude overview)
  if (toolId && toolId !== 'overview') {
    try {
      const raw = localStorage.getItem('huragon_recents');
      let recents = raw ? JSON.parse(raw) : [];
      if (!Array.isArray(recents)) recents = [];
      recents = recents.filter(item => (typeof item === 'string' ? item !== toolId : item.id !== toolId));
      recents.unshift({ id: toolId, timestamp: Date.now() });
      if (recents.length > 15) recents = recents.slice(0, 15);
      localStorage.setItem('huragon_recents', JSON.stringify(recents));
    } catch (_) {}
  }

  // Reset stage code view if open
  const stageCodeView = qs('#stage-code-view');
  if (stageCodeView) stageCodeView.style.display = 'none';

  if (meta) {
    const titleEl = qs('#current-tool-title');
    const descEl = qs('#current-tool-desc');
    if (titleEl) titleEl.textContent = meta.name;
    if (descEl) descEl.textContent = meta.desc;
  }

  document.querySelectorAll('.nav-item').forEach(item => {
    if (item.dataset.toolId === toolId) {
      item.classList.add('active');
    } else {
      item.classList.remove('active');
    }
  });

  const previewStage = qs('#preview-stage');
  const controlsStage = qs('#controls-scroll');

  if (!loader) {
    previewStage.innerHTML = `
      <div style="text-align:center; padding:40px; max-width:400px;">
        <h3 style="font-size:1.15rem; font-weight:600; margin-bottom:8px; color:var(--text-main);">${meta ? meta.name : toolId}</h3>
        <p style="color:var(--text-muted); font-size:0.825rem; line-height:1.5; margin-bottom:20px;">
          This generator is registered in the Huragon catalog and will be available in the next release.
        </p>
        <button class="btn btn-primary" onclick="location.hash='#overview'">Open Studio Home</button>
      </div>
    `;
    controlsStage.innerHTML = `
      <div style="padding:16px; color:var(--text-dim); font-size:0.8rem;">
        Select an active generator from the navigation to configure CSS output.
      </div>
    `;
    onCodeUpdate({ css: `/* Selected tool: ${toolId} */\n/* Switch to an active tool in the sidebar */` });
    return;
  }

  try {
    const mod = await loader();
    mod.mount(qs('#workspace'), onCodeUpdate);
  } catch (err) {
    console.error('Failed to load tool module:', err);
  }
}
