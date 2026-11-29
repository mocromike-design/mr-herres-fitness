// Mr. Herres Trainingsapp - Service Worker voor Offline Gym Gebruik
const CACHE_NAME = 'mr-herres-v14';
const ASSETS_TO_CACHE = [
  './',
  './92adeac7-32d0-4dcc-9b34-d052fc222f8e-resized-380x512.jpg',
  './Ab Crunch Machine.jpg',
  './Ab Wheel Rollouts.jpg',
  './app.js',
  './Arnold Press (Dumbbells).jpg',
  './Barbell Bench Press.jpg',
  './Barbell Bicep Curls.jpg',
  './Barbell Squat.jpg',
  './bench-press.jpg',
  './Bent-over Barbell Row.jpg',
  './Bulgarian Split Squats.jpg',
  './Cable Crunches.jpg',
  './Cable Lateral Raises.jpg',
  './Cable Woodchoppers.jpg',
  './Calf Press op Leg Press Machine.jpg',
  './Chest-Supported Machine Row.jpg',
  './Chest-Supported Row.jpg',
  './Close-Grip Pulldown (V-Bar).jpg',
  './Conventional Deadlift.jpg',
  './data.js',
  './Dead Hangs (Aan stang hangen).jpg',
  './Decline Bench Crunches.jpg',
  './Dips (Lichaamsgewicht of extra).jpg',
  './Dumbbell Hammer Curls.jpg',
  './Dumbbell Lateral Raises.jpg',
  './Dumbbell Romanian Deadlift.jpg',
  './Dumbbell Wrist Curls (Polsen).jpg',
  './EZ-Bar Preacher Curls.jpg',
  './Face Pulls.jpg',
  './Farmer Walks.jpg',
  './Flat Dumbbell Press.jpg',
  './Goblet Squats (Kettlebell).jpg',
  './Hack Squat (of Front Squat).jpg',
  './Hanging Leg Raises.jpg',
  './Hip Thrusts (Machine of Barbell).jpg',
  './icon.png',
  './icon.svg',
  './Incline Barbell Press.jpg',
  './Incline Dumbbell Curls.jpg',
  './Incline Dumbbell Press.jpg',
  './index.html',
  './Lat Pulldown.jpg',
  './Leg Extensions.jpg',
  './Leg Press.jpg',
  './logo.jpg',
  './Lying Leg Curls.jpg',
  './Machine Flyes (Pec Deck).jpg',
  './Machine Shoulder Press.jpg',
  './manifest.json',
  './Overhead Cable Tricep Extensions.jpg',
  './Pallof Press.jpg',
  './Pull-ups.jpg',
  './Reverse Barbell Curls.jpg',
  './Reverse Crunches.jpg',
  './Reverse Pec Deck (Machine).jpg',
  './Romanian Deadlift (RDL).jpg',
  './Russian Twists (met gewicht).jpg',
  './Seated Cable Row.jpg',
  './Seated Calf Raises.jpg',
  './Seated Dumbbell Press.jpg',
  './Seated Leg Curls.jpg',
  './Single Arm Dumbbell Row.jpg',
  './Single Leg Calf Raises (Bodyweight).jpg',
  './Skullcrushers (EZ-Bar).jpg',
  './Standing Calf Raises.jpg',
  './Straight Arm Pulldowns.jpg',
  './style.css',
  './sw.js',
  './T-Bar Row (of Machine Row).jpg',
  './Tricep Rope Pushdowns.jpg',
  './Walking Lunges (met Dumbbells).jpg',
  './Weighted Plank (Schijf op rug).jpg'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(async (cache) => {
      for (const asset of ASSETS_TO_CACHE) {
        try {
          await cache.add(asset);
        } catch (e) {
          console.warn('Caching overgeslagen voor:', asset);
        }
      }
    })
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.map((key) => {
          if (key !== CACHE_NAME) {
            return caches.delete(key);
          }
        })
      );
    })
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;

  const url = new URL(event.request.url);
  const isCodeFile = event.request.mode === 'navigate' ||
    url.pathname.endsWith('.html') ||
    url.pathname.endsWith('.js') ||
    url.pathname.endsWith('.css') ||
    url.pathname.endsWith('.json');

  // Network-first voor HTML/JS/CSS zodat schema-updates direct doorkomen, met 100% offline fallback
  if (isCodeFile) {
    event.respondWith(
      fetch(event.request).then((networkResponse) => {
        if (networkResponse && networkResponse.status === 200) {
          const clone = networkResponse.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
        }
        return networkResponse;
      }).catch(() => {
        return caches.match(event.request, { ignoreSearch: true }).then((cached) => {
          return cached || caches.match('./index.html', { ignoreSearch: true });
        });
      })
    );
    return;
  }

  // Cache-first voor afbeeldingen en overige assets (razendsnel in de gym)
  event.respondWith(
    caches.match(event.request, { ignoreSearch: true }).then((cachedResponse) => {
      if (cachedResponse) {
        return cachedResponse;
      }
      return fetch(event.request).then((networkResponse) => {
        if (networkResponse && networkResponse.status === 200) {
          const clone = networkResponse.clone();
          caches.open(CACHE_NAME).then((cache) => {
            cache.put(event.request, clone);
          });
        }
        return networkResponse;
      });
    })
  );
});
