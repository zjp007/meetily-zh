import { expect, test } from 'bun:test';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { act, create, type ReactTestRenderer } from 'react-test-renderer';
import { AppearanceProvider } from '../../src/contexts/AppearanceContext';
import { AppearanceSettings } from '../../src/components/AppearanceSettings';

test('appearance follows the system, respects manual mode, and restores the selected tint', async () => {
  const media = Object.assign(new EventTarget(), { matches: false });
  const properties = new Map<string, string>();
  const values = new Map<string, string>();
  let dark = false;
  const globals = {
    window: { matchMedia: () => media },
    localStorage: {
      getItem: (key: string) => values.get(key) ?? null,
      setItem: (key: string, value: string) => values.set(key, value),
    },
    document: { documentElement: {
      dataset: {} as Record<string, string>,
      classList: { toggle: (_name: string, enabled: boolean) => { dark = enabled; } },
      style: {
        getPropertyValue: (key: string) => properties.get(key) ?? '',
        setProperty: (key: string, value: string) => properties.set(key, value),
        removeProperty: (key: string) => properties.delete(key),
      },
    } },
  };
  const originals = Object.getOwnPropertyDescriptors(globalThis);
  let view: ReactTestRenderer | undefined;
  const initScript = readFileSync(new URL('../../public/appearance-init.js', import.meta.url), 'utf8');
  const mount = () => {
    // Each page load starts with a fresh root, then runs the blocking head script before React.
    properties.clear();
    globals.document.documentElement.dataset = {};
    dark = false;
    runInNewContext(initScript, { ...globals, matchMedia: globals.window.matchMedia });
    return act(() => { view = create(<AppearanceProvider><AppearanceSettings /></AppearanceProvider>); });
  };
  const choose = (mode: string) => act(() => view!.root.findByProps({ value: mode }).props.onChange());
  const colorInput = () => view!.root.findByProps({ type: 'color' }).props.value;
  const system = (matches: boolean) => act(() => {
    media.matches = matches;
    media.dispatchEvent(new Event('change'));
  });
  try {
    for (const [name, value] of Object.entries(globals)) {
      Object.defineProperty(globalThis, name, { configurable: true, value });
    }
    await mount();
    await system(true);
    expect(dark).toBe(true);
    expect(colorInput()).toBe('#1f1f1f');
    await choose('light');
    expect(colorInput()).toBe('#eef0f3');
    await system(false);
    await system(true);
    expect(dark).toBe(false);
    await act(() => view!.root.findByProps({ 'aria-label': '雾蓝' }).props.onClick());
    await act(() => view!.unmount());
    await mount();
    expect(dark).toBe(false);
    expect(properties.get('--appearance-tint')).toBe('#799cc0');
    // Fallback: if the blocking head script did not run, saved preferences are still restored.
    await act(() => view!.unmount());
    properties.clear();
    globals.document.documentElement.dataset = {};
    dark = false;
    await act(() => { view = create(<AppearanceProvider><AppearanceSettings /></AppearanceProvider>); });
    expect(dark).toBe(false);
    expect(properties.get('--appearance-tint')).toBe('#799cc0');
    await choose('system');
    expect(dark).toBe(true);
    expect(colorInput()).toBe('#799cc0');
    await act(() => view!.root.findByProps({ 'aria-label': '默认' }).props.onClick());
    expect(properties.has('--appearance-tint')).toBe(false);
    expect(colorInput()).toBe('#1f1f1f');
    expect(view!.root.findAllByProps({ type: 'file' })).toHaveLength(0);
  } finally {
    if (view) await act(() => view!.unmount());
    for (const name of Object.keys(globals)) {
      if (originals[name]) Object.defineProperty(globalThis, name, originals[name]);
      else Reflect.deleteProperty(globalThis, name);
    }
  }
});
