'use client';

import { Monitor, Sun, Moon, Check, Palette } from 'lucide-react';
import { useAppearance } from '@/contexts/AppearanceContext';

const modes = [
  { id: 'system', label: '跟随系统', icon: Monitor },
  { id: 'light', label: '浅色', icon: Sun },
  { id: 'dark', label: '深色', icon: Moon },
] as const;
const colors = [
  ['默认', null], ['雾蓝', '#799cc0'], ['鼠尾草绿', '#86aa99'],
  ['砂岩', '#c6a489'], ['丁香紫', '#aa95bf'],
] as const;

export function AppearanceSettings() {
  const { mode, resolved, change, tint, error } = useAppearance();
  return (
    <section className="appearance-settings mb-6 rounded-lg border bg-card p-6 text-card-foreground shadow-sm" aria-labelledby="appearance-title">
      <h2 id="appearance-title" className="flex items-center gap-2 text-lg font-semibold dark:text-gray-900">
        <Palette size={18} aria-hidden="true" /> 外观
      </h2>
      <fieldset className="mt-5">
        <legend className="mb-2 text-sm font-medium">主题模式</legend>
        <div className="flex flex-wrap gap-2">
          {modes.map(({ id, label, icon: Icon }) => (
            <label key={id} className="cursor-pointer">
              <input type="radio" name="appearance-mode" className="peer sr-only"
                value={id} checked={mode === id} onChange={() => change({ mode: id })} />
              <span className="flex cursor-pointer items-center gap-2 rounded-md border px-3 py-2 text-sm peer-checked:border-primary peer-checked:bg-secondary peer-focus-visible:ring-2 dark:border-input dark:hover:bg-accent dark:peer-checked:border-ring dark:peer-checked:bg-blue-100 dark:peer-checked:text-white dark:peer-focus-visible:ring-blue-400 dark:peer-focus-visible:ring-offset-2 dark:peer-focus-visible:ring-offset-card">
                <Icon size={16} aria-hidden="true" /> {label}
              </span>
            </label>
          ))}
        </div>
      </fieldset>
      <fieldset className="mt-5">
        <legend className="mb-2 text-sm font-medium">背景色调</legend>
        <div className="flex flex-wrap items-center gap-2">
          {colors.map(([label, value]) => (
            <button type="button" key={label} title={label} aria-label={label} aria-pressed={tint === value}
              className="appearance-swatch" style={{ backgroundColor: value ?? 'var(--appearance-base)', color: value ? '#111827' : undefined }}
              onClick={() => change({ tint: value })}>
              {tint === value && <Check size={16} aria-hidden="true" />}
            </button>
          ))}
          <label className="ml-1 flex cursor-pointer items-center gap-2 text-sm">
            <input type="color" aria-label="自定义背景色" className="h-8 w-9 cursor-pointer rounded border"
              value={tint ?? (resolved === 'dark' ? '#1f1f1f' : '#eef0f3')}
              onChange={event => change({ tint: event.target.value })} />
            自定义颜色
          </label>
        </div>
      </fieldset>
      {error && <p role="alert" className="mt-3 text-sm text-red-600">{error}</p>}
    </section>
  );
}
