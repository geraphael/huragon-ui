import { showToast } from '../components/toast.js';

export const ACTIVE_DESIGN_PROJECT_KEY = 'huragon_active_design_project_v1';

const VALID_FONTS = [
  'Inter, sans-serif',
  'system-ui, sans-serif',
  'Georgia, serif',
  'monospace'
];

export function isValidDesignTokens(tokens) {
  return Boolean(tokens && typeof tokens === 'object' &&
    ['primary', 'secondary', 'background', 'surface', 'text', 'muted', 'accent']
      .every(key => /^#[0-9a-f]{6}$/i.test(tokens[key])) &&
    VALID_FONTS.includes(tokens.font) &&
    Number.isFinite(tokens.spacing) && tokens.spacing >= 2 && tokens.spacing <= 16 &&
    Number.isFinite(tokens.radius) && tokens.radius >= 0 && tokens.radius <= 24);
}

export function getActiveDesignProject() {
  try {
    const raw = localStorage.getItem(ACTIVE_DESIGN_PROJECT_KEY);
    if (!raw) return null;
    const record = JSON.parse(raw);
    const project = record && record.project;
    if (record.version !== 1 || !project ||
        (project.id !== null && typeof project.id !== 'string') ||
        typeof project.name !== 'string' || !isValidDesignTokens(project.tokens)) {
      throw new Error('The active design project has an invalid format.');
    }
    return project;
  } catch (error) {
    console.error('[Design Projects] Failed to load the active project:', error);
    showToast('Could not load the applied design project');
    return null;
  }
}

export function setActiveDesignProject(project) {
  if (!project || typeof project.name !== 'string' || !isValidDesignTokens(project.tokens)) {
    throw new Error('Cannot apply a design project with invalid tokens.');
  }
  const active = {
    version: 1,
    project: {
      id: typeof project.id === 'string' ? project.id : null,
      name: project.name,
      tokens: { ...project.tokens }
    }
  };
  localStorage.setItem(ACTIVE_DESIGN_PROJECT_KEY, JSON.stringify(active));
  window.dispatchEvent(new CustomEvent('huragon:design-project-changed', { detail: active.project }));
  return active.project;
}

export function clearActiveDesignProject() {
  localStorage.removeItem(ACTIVE_DESIGN_PROJECT_KEY);
  window.dispatchEvent(new CustomEvent('huragon:design-project-changed', { detail: null }));
}
