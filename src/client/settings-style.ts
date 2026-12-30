/** Inject the once-only settings form stylesheet, aligned with DSH 0.4 native SettingsForm tokens. */
export const SETTINGS_STYLE_ID = 'dsn-notify-settings-style'

export function ensureCardStyle(): void {
  if (typeof document === 'undefined') return
  if (document.getElementById(SETTINGS_STYLE_ID) !== null) return
  const style = document.createElement('style')
  style.id = SETTINGS_STYLE_ID
  style.textContent = `
    .dsn-sectionHead { display: flex; align-items: center; justify-content: space-between; gap: 12px; margin: 0 0 4px; }
    .dsn-sectionHeadSpaced { margin-top: 20px; padding-top: 16px; border-top: 0.5px solid var(--dsw-alias-border-l3); }
    .dsn-sectionTitle { margin: 0; font-size: 14px; font-weight: 600; line-height: 1.5; color: var(--dsw-alias-label-primary); }
    .dsn-sectionHead + .dsn-field { padding-top: 8px; }
    .dsn-dirtyActions { display: inline-flex; align-items: center; gap: 8px; flex: none; }
    .dsn-field { display: flex; flex-direction: column; gap: 6px; padding: 12px 0; }
    .dsn-field + .dsn-field { border-top: 0.5px solid var(--dsw-alias-border-l2); }
    .dsn-input { display: flex; width: 100%; min-width: 0; }
    .dsn-input:has(input:disabled) { opacity: .5; cursor: default; }
    .dsn-input input:disabled { cursor: default; }
    .dsn-methodAnchor { align-self: flex-start; }
    .dsn-method { height: 32px; min-width: 96px; justify-content: space-between; gap: 12px; }
    .dsn-headerRow { display: flex; align-items: center; gap: 8px; }
    .dsn-headerRow > .dsn-headerName { flex: 0 1 42%; width: 42%; }
    .dsn-headerRow > .dsn-headerValue { flex: 1 1 58%; width: 58%; }
    .dsn-textarea { box-sizing: border-box; width: 100%; min-height: 84px; height: auto; min-block-size: 4lh; max-block-size: 16lh; field-sizing: content; padding: 6px 10px; border: 0.5px solid var(--dsw-alias-border-l4); border-radius: var(--dsw-radius-md); background: var(--dsw-alias-bg-layer-1); color: var(--dsw-alias-label-primary); font-family: var(--dsw-font-mono, ui-monospace, SFMono-Regular, Menlo, monospace); font-size: 13px; line-height: 1.5; resize: vertical; }
    .dsn-textarea::placeholder { color: var(--dsw-alias-label-tertiary); }
    .dsn-textarea:focus-visible { outline: none; border-color: var(--dsw-alias-state-business-primary); }
    .dsn-textarea:disabled { opacity: .5; cursor: default; }
    .dsn-toggleRow { display: flex; align-items: center; justify-content: space-between; gap: 12px; }
    .dsn-toggleLabel { flex: 1; min-width: 0; font-size: 13px; font-weight: 500; line-height: 1.5; color: var(--dsw-alias-label-primary); }
    .dsn-hint { margin: 0; font-size: 12px; line-height: 1.5; color: var(--dsw-alias-label-tertiary); }
    .dsn-statusRow { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
    .dsn-statusLabel { font-size: 13px; font-weight: 500; line-height: 1.5; color: var(--dsw-alias-label-primary); }
    .dsn-actions { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; margin-top: 4px; }
    @media (pointer: coarse) { .dsn-textarea { font-size: 16px; } }
  `
  document.head.appendChild(style)
}
