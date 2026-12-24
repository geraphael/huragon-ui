// Tool: Design Projects
import { el, qs } from '../utils/dom.js';
import { showToast } from '../components/toast.js';
import {
  clearActiveDesignProject,
  getActiveDesignProject,
  isValidDesignTokens,
  setActiveDesignProject
} from '../utils/design-project.js';

export const meta = {
  id: 'design-projects',
  name: 'Design Projects'
};

const STORAGE_KEY = 'huragon_design_projects_v1';
const FONTS = [
  'Inter, sans-serif',
  'system-ui, sans-serif',
  'Georgia, serif',
  'monospace'
];

const DEFAULT_PROJECT = {
  name: 'Untitled design system',
  tokens: {
    primary: '#18181b',
    secondary: '#71717a',
    background: '#09090b',
    surface: '#18181b',
    text: '#fafafa',
    muted: '#a1a1aa',
    accent: '#22c55e',
    font: FONTS[0],
    spacing: 8,
    radius: 10
  }
};

const COLOR_TOKENS = [
  ['primary', 'Primary'],
  ['secondary', 'Secondary'],
  ['background', 'Background'],
  ['surface', 'Surface'],
  ['text', 'Text'],
  ['muted', 'Muted text'],
  ['accent', 'Accent']
];

function isValidProject(project) {
  if (!project || typeof project !== 'object' || typeof project.id !== 'string' ||
      typeof project.name !== 'string' || !project.tokens || typeof project.tokens !== 'object') {
    return false;
  }
  return isValidDesignTokens(project.tokens);
}

function getSavedProjects() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return [];
  const projects = JSON.parse(raw);
  if (!Array.isArray(projects) || !projects.every(isValidProject)) {
    throw new Error('Saved projects have an invalid format.');
  }
  return projects;
}

function createTokens(project) {
  return {
    'color-primary': { value: project.tokens.primary, type: 'color' },
    'color-secondary': { value: project.tokens.secondary, type: 'color' },
    'color-background': { value: project.tokens.background, type: 'color' },
    'color-surface': { value: project.tokens.surface, type: 'color' },
    'color-text': { value: project.tokens.text, type: 'color' },
    'color-muted': { value: project.tokens.muted, type: 'color' },
    'color-accent': { value: project.tokens.accent, type: 'color' },
    'font-family': { value: project.tokens.font, type: 'fontFamily' },
    'spacing-unit': { value: `${project.tokens.spacing}px`, type: 'dimension' },
    'border-radius': { value: `${project.tokens.radius}px`, type: 'dimension' }
  };
}

function createCss(project) {
  const tokens = createTokens(project);
  return `:root {\n${Object.entries(tokens)
    .map(([name, token]) => `  --${name}: ${token.value};`)
    .join('\n')}\n}`;
}

function createTokenJson(project) {
  return {
    $schema: 'https://design-tokens.github.io/community-group/format/v1/schema.json',
    token: createTokens(project)
  };
}

function downloadProject(project) {
  const payload = {
    format: 'huragon-design-project',
    version: 1,
    project: {
      name: project.name,
      tokens: project.tokens
    }
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const anchor = el('a', {
    href: url,
    download: `${project.name.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-') || 'design-project'}.json`
  });
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  setTimeout(() => URL.revokeObjectURL(url), 0);
}

export function mount(container, onCodeChange) {
  const previewStage = qs('#preview-stage');
  const controlsStage = qs('#controls-scroll');
  if (!previewStage || !controlsStage) return;

  previewStage.innerHTML = '';
  controlsStage.innerHTML = '';

  let project = {
    id: null,
    name: DEFAULT_PROJECT.name,
    tokens: { ...DEFAULT_PROJECT.tokens }
  };
  let projects = [];
  let storageAvailable = true;
  let activeProject = getActiveDesignProject();

  const preview = el('div', {
    style: {
      width: '100%',
      maxWidth: '680px',
      display: 'flex',
      flexDirection: 'column',
      gap: '16px'
    }
  });
  previewStage.appendChild(preview);

  const status = el('p', {
    style: { color: 'var(--text-muted)', fontSize: '0.75rem', lineHeight: '1.5', margin: '8px 0 0' },
    textContent: 'Projects are stored in this browser. Use the code panel to copy or download CSS and design tokens.'
  });
  const activeStatus = el('p', {
    style: { color: 'var(--text-dim)', fontSize: '0.72rem', margin: '6px 0 0' },
    textContent: activeProject ? `Applied to Studio: ${activeProject.name}` : 'No project applied to other generators.'
  });

  const nameInput = el('input', {
    type: 'text',
    maxlength: '60',
    value: project.name,
    'aria-label': 'Design system name',
    oninput: () => {
      project.name = nameInput.value;
      renderPreview();
      updateCode();
    }
  });
  const projectList = el('div', {
    style: { display: 'flex', flexDirection: 'column', gap: '6px', marginTop: '8px' }
  });

  const fields = el('div', {
    style: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px 8px' }
  });

  function addColorField(key, label) {
    const input = el('input', {
      type: 'color',
      value: project.tokens[key],
      'data-token': key,
      'aria-label': label,
      style: { width: '100%', height: '34px', padding: '3px', cursor: 'pointer' },
      oninput: () => {
        project.tokens[key] = input.value;
        renderPreview();
        updateCode();
      }
    });
    fields.appendChild(el('label', {
      style: { display: 'flex', flexDirection: 'column', gap: '5px', color: 'var(--text-muted)', fontSize: '0.72rem' }
    }, [el('span', { textContent: label }), input]));
  }

  COLOR_TOKENS.forEach(([key, label]) => addColorField(key, label));

  const fontSelect = el('select', {
    'aria-label': 'Font family',
    style: { width: '100%', padding: '8px', background: 'var(--bg-input)', color: 'var(--text-main)', border: '1px solid var(--border)', borderRadius: 'var(--radius-sm)' },
    onchange: () => {
      project.tokens.font = fontSelect.value;
      renderPreview();
      updateCode();
    }
  }, FONTS.map(font => el('option', { value: font, textContent: font })));
  fontSelect.value = project.tokens.font;

  function addRangeField(key, label, min, max, step, unit) {
    const value = el('span', { className: 'control-value', textContent: `${project.tokens[key]}${unit}` });
    const input = el('input', {
      type: 'range', min, max, step, value: project.tokens[key], 'aria-label': label,
      oninput: () => {
        project.tokens[key] = Number(input.value);
        value.textContent = `${project.tokens[key]}${unit}`;
        renderPreview();
        updateCode();
      }
    });
    fields.appendChild(el('label', {
      style: { display: 'flex', flexDirection: 'column', gap: '7px', color: 'var(--text-muted)', fontSize: '0.72rem' }
    }, [el('span', { textContent: label }), input, value]));
  }

  fields.appendChild(el('label', {
    style: { display: 'flex', flexDirection: 'column', gap: '5px', color: 'var(--text-muted)', fontSize: '0.72rem' }
  }, [el('span', { textContent: 'Font family' }), fontSelect]));
  addRangeField('spacing', 'Spacing unit', 2, 16, 2, 'px');
  addRangeField('radius', 'Corner radius', 0, 24, 1, 'px');

  const actions = el('div', {
    style: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', marginTop: '12px' }
  });
  const saveButton = el('button', {
    className: 'btn btn-primary',
    textContent: 'Save Project',
    onclick: saveProject
  });
  const newButton = el('button', {
    className: 'btn btn-outline',
    textContent: 'New',
    onclick: () => loadProject({
      id: null,
      name: DEFAULT_PROJECT.name,
      tokens: { ...DEFAULT_PROJECT.tokens }
    })
  });
  const downloadButton = el('button', {
    className: 'btn btn-outline',
    textContent: 'Download JSON',
    onclick: () => downloadProject(project)
  });
  const applyButton = el('button', {
    className: 'btn btn-outline',
    textContent: 'Apply to Studio',
    style: { width: '100%', marginTop: '8px' },
    onclick: applyProject
  });
  const clearActiveButton = el('button', {
    className: 'btn btn-ghost',
    textContent: 'Clear Applied Project',
    style: { width: '100%', display: activeProject ? 'inline-flex' : 'none' },
    onclick: clearAppliedProject
  });
  const importInput = el('input', {
    type: 'file',
    accept: 'application/json,.json',
    'aria-label': 'Import design project JSON',
    style: { display: 'none' },
    onchange: importProject
  });
  const importLabel = el('label', {
    className: 'btn btn-outline',
    textContent: 'Import JSON',
    style: { textAlign: 'center', cursor: 'pointer' }
  }, [importInput]);
  actions.append(saveButton, newButton, downloadButton, importLabel);

  const controls = el('div', { className: 'control-section' }, [
    el('div', { className: 'control-section-header' }, [
      el('h4', { className: 'control-section-title', textContent: 'Project' })
    ]),
    nameInput,
    actions,
    applyButton,
    clearActiveButton,
    activeStatus,
    status,
    el('div', { className: 'control-section-header', style: { marginTop: '20px' } }, [
      el('h4', { className: 'control-section-title', textContent: 'Saved Projects' })
    ]),
    projectList,
    el('div', { className: 'control-section-header', style: { marginTop: '20px' } }, [
      el('h4', { className: 'control-section-title', textContent: 'Design Tokens' })
    ]),
    fields
  ]);
  controlsStage.appendChild(controls);

  function announce(message, isError = false) {
    status.textContent = message;
    status.style.color = isError ? 'var(--error)' : 'var(--text-muted)';
    if (isError) console.error(`[Design Projects] ${message}`);
  }

  function applyProject() {
    try {
      activeProject = setActiveDesignProject(project);
      activeStatus.textContent = `Applied to Studio: ${activeProject.name}`;
      clearActiveButton.style.display = 'inline-flex';
      announce('This project will be used in Button Studio, Card Designer, and App Canvas.');
      showToast('Design project applied to Studio');
    } catch (error) {
      console.error('[Design Projects] Failed to apply project:', error);
      announce('Could not apply this project. Check browser storage availability.', true);
    }
  }

  function clearAppliedProject() {
    try {
      clearActiveDesignProject();
      activeProject = null;
      activeStatus.textContent = 'No project applied to other generators.';
      clearActiveButton.style.display = 'none';
      announce('Cleared the applied project.');
      showToast('Applied design project cleared');
    } catch (error) {
      console.error('[Design Projects] Failed to clear the applied project:', error);
      announce('Could not clear the applied project. Check browser storage availability.', true);
    }
  }

  function updateCode() {
    const tokens = createTokenJson(project);
    onCodeChange({
      css: createCss(project),
      tokens
    });
  }

  function renderPreview() {
    preview.innerHTML = '';
    const { tokens } = project;
    preview.appendChild(el('section', {
      style: {
        background: tokens.background,
        color: tokens.text,
        border: `1px solid ${tokens.secondary}55`,
        borderRadius: `${tokens.radius}px`,
        padding: `${tokens.spacing * 2}px`,
        fontFamily: tokens.font,
        display: 'flex',
        flexDirection: 'column',
        gap: `${tokens.spacing}px`
      }
    }, [
      el('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px' } }, [
        el('div', {}, [
          el('p', { style: { color: tokens.muted, fontSize: '0.72rem', margin: '0 0 4px' }, textContent: 'DESIGN SYSTEM' }),
          el('h2', { style: { fontSize: '1.25rem', margin: 0 }, textContent: project.name.trim() || DEFAULT_PROJECT.name })
        ]),
        el('span', {
          style: {
            background: tokens.accent,
            color: tokens.background,
            borderRadius: `${tokens.radius}px`,
            padding: '5px 9px',
            fontSize: '0.72rem',
            fontWeight: '600'
          },
          textContent: 'Accent'
        })
      ]),
      el('div', {
        style: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(100px, 1fr))', gap: `${tokens.spacing}px` }
      }, COLOR_TOKENS.map(([key, label]) => el('div', {
        style: {
          background: tokens.surface,
          border: `1px solid ${tokens.secondary}55`,
          borderRadius: `${tokens.radius}px`,
          padding: `${tokens.spacing}px`,
          minHeight: '54px',
          boxSizing: 'border-box'
        }
      }, [
        el('span', {
          style: { display: 'block', width: '18px', height: '18px', borderRadius: '50%', background: tokens[key], marginBottom: '8px' }
        }),
        el('span', { style: { color: tokens.muted, fontSize: '0.7rem' }, textContent: label })
      ]))),
      el('div', { style: { display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' } }, [
        el('button', {
          style: {
            color: tokens.background,
            background: tokens.primary,
            border: '0',
            borderRadius: `${tokens.radius}px`,
            padding: '8px 14px',
            font: 'inherit'
          },
          textContent: 'Primary action'
        }),
        el('span', { style: { color: tokens.muted, fontSize: '0.78rem' }, textContent: 'Preview of shared color, type, spacing, and radius tokens.' })
      ])
    ]));
  }

  function renderProjectList() {
    projectList.innerHTML = '';
    if (projects.length === 0) {
      projectList.appendChild(el('p', {
        style: { color: 'var(--text-dim)', fontSize: '0.75rem', margin: 0 },
        textContent: 'No saved projects yet.'
      }));
      return;
    }

    projects.forEach(saved => {
      const row = el('div', {
        style: { display: 'flex', alignItems: 'center', gap: '6px' }
      }, [
        el('button', {
          className: `btn btn-outline${saved.id === project.id ? ' active' : ''}`,
          style: { flex: '1', minWidth: 0, justifyContent: 'flex-start', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' },
          textContent: saved.name,
          'aria-pressed': saved.id === project.id ? 'true' : 'false',
          onclick: () => loadProject(saved)
        }),
        el('button', {
          className: 'btn btn-ghost btn-icon',
          title: `Delete ${saved.name}`,
          'aria-label': `Delete ${saved.name}`,
          innerHTML: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 6h18M8 6V4h8v2m-11 0 1 14h12l1-14"/></svg>',
          onclick: () => deleteProject(saved)
        })
      ]);
      projectList.appendChild(row);
    });
  }

  function loadProject(saved) {
    project = {
      id: saved.id,
      name: saved.name,
      tokens: { ...saved.tokens }
    };
    nameInput.value = project.name;
    COLOR_TOKENS.forEach(([key]) => {
      const input = fields.querySelector(`input[data-token="${key}"]`);
      if (input) input.value = project.tokens[key];
    });
    fontSelect.value = project.tokens.font;
    fields.querySelectorAll('input[type="range"]').forEach(input => {
      const key = input.getAttribute('aria-label') === 'Spacing unit' ? 'spacing' : 'radius';
      input.value = project.tokens[key];
      input.nextElementSibling.textContent = `${project.tokens[key]}px`;
    });
    renderPreview();
    renderProjectList();
    updateCode();
    announce(saved.id ? `Loaded "${saved.name}". Save changes to update this project.` : 'New project ready.');
  }

  function saveProject() {
    if (!storageAvailable) return;
    const name = nameInput.value.trim();
    if (!name) {
      announce('Enter a project name before saving.', true);
      nameInput.focus();
      return;
    }
    const saved = {
      id: project.id || `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      name: name.slice(0, 60),
      tokens: { ...project.tokens },
      updatedAt: Date.now()
    };
    const next = project.id
      ? projects.map(item => item.id === project.id ? saved : item)
      : [saved, ...projects];
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      projects = next;
      project = { id: saved.id, name: saved.name, tokens: { ...saved.tokens } };
      nameInput.value = saved.name;
      renderProjectList();
      renderPreview();
      updateCode();
      announce(`Saved "${saved.name}".`);
      showToast('Design project saved');
    } catch (error) {
      console.error('[Design Projects] Failed to save project:', error);
      announce('Could not save this project. Check browser storage availability.', true);
    }
  }

  function deleteProject(saved) {
    if (!window.confirm(`Delete "${saved.name}"? This cannot be undone.`)) return;
    const next = projects.filter(item => item.id !== saved.id);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      if (activeProject && activeProject.id === saved.id) {
        clearActiveDesignProject();
        activeProject = null;
        activeStatus.textContent = 'No project applied to other generators.';
        clearActiveButton.style.display = 'none';
      }
      projects = next;
      if (project.id === saved.id) {
        project.id = null;
        project.name = DEFAULT_PROJECT.name;
        project.tokens = { ...DEFAULT_PROJECT.tokens };
        nameInput.value = project.name;
        fields.querySelectorAll('input[type="color"]').forEach((input, index) => {
          input.value = project.tokens[COLOR_TOKENS[index][0]];
        });
        fontSelect.value = project.tokens.font;
        fields.querySelectorAll('input[type="range"]').forEach(input => {
          const key = input.getAttribute('aria-label') === 'Spacing unit' ? 'spacing' : 'radius';
          input.value = project.tokens[key];
          input.nextElementSibling.textContent = `${project.tokens[key]}px`;
        });
        renderPreview();
        updateCode();
      }
      renderProjectList();
      announce(`Deleted "${saved.name}".`);
    } catch (error) {
      console.error('[Design Projects] Failed to delete project:', error);
      announce('Could not delete this project. Check browser storage availability.', true);
    }
  }

  async function importProject() {
    const file = importInput.files && importInput.files[0];
    if (!file) return;
    try {
      const payload = JSON.parse(await file.text());
      if (!payload || payload.format !== 'huragon-design-project' || payload.version !== 1 ||
          !payload.project || typeof payload.project.name !== 'string' || !payload.project.name.trim()) {
        throw new Error('This file is not a supported Huragon design project.');
      }
      const imported = {
        id: null,
        name: payload.project.name.slice(0, 60),
        tokens: { ...payload.project.tokens }
      };
      if (!isValidProject({ ...imported, id: 'import-preview' })) {
        throw new Error('The project contains invalid token values.');
      }
      loadProject(imported);
      announce('Project imported. Save it to add it to your local projects.');
    } catch (error) {
      console.error('[Design Projects] Failed to import project:', error);
      announce(error instanceof SyntaxError ? 'Could not read the selected JSON file.' : error.message, true);
    } finally {
      importInput.value = '';
    }
  }

  try {
    projects = getSavedProjects();
  } catch (error) {
    storageAvailable = false;
    console.error('[Design Projects] Failed to load saved projects:', error);
    announce('Could not load saved projects. Browser storage may be unavailable or contain invalid data.', true);
    saveButton.disabled = true;
  }

  renderProjectList();
  renderPreview();
  updateCode();
}
