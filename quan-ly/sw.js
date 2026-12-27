self.addEventListener('install', e => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('push', e => {
  e.waitUntil((async () => {
    try { if (self.navigator && self.navigator.setAppBadge) await self.navigator.setAppBadge(); } catch (x) {}
    await self.registration.showNotification('Đội xe', {body:'Có việc cần bạn xem. Mở app để xem.', icon:'/doi-xe/apple-touch-icon.png', tag:'doi-xe'});
  })());
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil((async () => {
    const all = await self.clients.matchAll({type:'window', includeUncontrolled:true});
    for (const c of all) { if (c.url.indexOf('/doi-xe/quan-ly/') !== -1 && 'focus' in c) { try { c.postMessage({dx:'open', to:'nghi-phep'}); } catch (x) {} return c.focus(); } }
    return self.clients.openWindow('/doi-xe/quan-ly/?mo=nghi-phep');
  })());
});
