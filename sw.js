// نسخة مبسطة وآمنة من الملف: تجلب الأحدث من الإنترنت أولًا دائمًا، ولا تستخدم
// النسخة المحفوظة إلا إذا تعذّر الاتصال (ليبقى التطبيق يعمل بلا إنترنت).
// هذا يمنع تكرار مشكلة "رفعت التحديث ولم يظهر" التي كانت تحدث مع النسخة القديمة
// (كانت تعرض المحفوظ أولًا دائمًا حتى لو كان هناك تحديث جديد على الموقع).
// هذا الملف لا يمسّ مكتبتك المحفوظة محليًا (كتبك) إطلاقًا — تلك مخزَّنة في IndexedDB
// وهي نظام تخزين مختلف تمامًا عمّا يديره هذا الملف.
const CACHE_NAME = 'maktabati-cache-v3';

self.addEventListener('install', function (event) {
  self.skipWaiting();
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (names) {
      return Promise.all(
        names.filter(function (n) { return n !== CACHE_NAME; })
             .map(function (n) { return caches.delete(n); })
      );
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function (event) {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    fetch(event.request).then(function (response) {
      var copy = response.clone();
      caches.open(CACHE_NAME).then(function (cache) {
        cache.put(event.request, copy);
      }).catch(function () {});
      return response;
    }).catch(function () {
      return caches.match(event.request);
    })
  );
});
