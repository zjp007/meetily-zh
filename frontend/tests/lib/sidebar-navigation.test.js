import { expect, test } from 'bun:test';
import { getSidebarFileLink } from '../../src/components/Sidebar/navigation';

test('a remembered meeting is highlighted only on its details page', () => {
  const link = pathname => getSidebarFileLink('meeting-1', pathname, 'meeting-1');
  expect(link('/meeting-details').href).toBe('/meeting-details?id=meeting-1');
  expect(link('/meeting-details').isActive).toBe(true);
  for (const pathname of ['/settings', '/feedback', '/', '/notes/42']) {
    expect(link(pathname).isActive).toBe(false);
  }
  expect(getSidebarFileLink('meeting-2', '/meeting-details', 'meeting-1').isActive).toBe(false);
});

test('notes follow the route and the home shortcut leaves selection to Home', () => {
  expect(getSidebarFileLink('42', '/notes/42', 'meeting-1').isActive).toBe(true);
  expect(getSidebarFileLink('42', '/notes/43', '42').isActive).toBe(false);
  expect(getSidebarFileLink('intro-call', '/', 'intro-call')).toMatchObject({ href: '/', isActive: false });
});
