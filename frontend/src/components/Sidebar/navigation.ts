export function getSidebarFileLink(id: string, pathname: string, currentMeetingId?: string) {
  if (id.startsWith('intro-call')) {
    return { href: '/', isMeeting: false, isActive: false };
  }
  if (id.includes('-')) {
    return {
      href: `/meeting-details?id=${id}`,
      isMeeting: true,
      // The last meeting stays in context while settings or feedback is open.
      isActive: pathname === '/meeting-details' && currentMeetingId === id,
    };
  }
  const href = `/notes/${id}`;
  return { href, isMeeting: false, isActive: pathname === href };
}
