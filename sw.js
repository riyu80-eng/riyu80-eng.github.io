// 앱 설치(홈 화면 앱)용 최소 서비스 워커 — 데이터는 저장하지 않고 항상 인터넷에서 불러옴
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function () {});
