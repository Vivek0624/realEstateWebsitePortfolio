// Service Worker for CK Photography
const CACHE_NAME = "ck-photography-v1.0.0";
const STATIC_CACHE = "ck-static-v1.0.0";
const DYNAMIC_CACHE = "ck-dynamic-v1.0.0";

// Files to cache immediately
const STATIC_FILES = [
  "/",
  "/index-optimized.html",
  "/contact-optimized.html",
  "/css/style.min.css",
  "/js/app.min.js",
  "/js/contact.min.js",
  "/img/newLogo/TransparentBackground.png",
  "/img/favicon.ico",
  "https://fonts.googleapis.com/css2?family=Lato:wght@300;400;700&display=swap",
  "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css",
];

// Install event - cache static files
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(STATIC_CACHE)
      .then((cache) => {
        console.log("Caching static files");
        return cache.addAll(STATIC_FILES);
      })
      .then(() => {
        return self.skipWaiting();
      })
  );
});

// Activate event - clean up old caches
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((cacheNames) => {
        return Promise.all(
          cacheNames.map((cacheName) => {
            if (cacheName !== STATIC_CACHE && cacheName !== DYNAMIC_CACHE) {
              console.log("Deleting old cache:", cacheName);
              return caches.delete(cacheName);
            }
          })
        );
      })
      .then(() => {
        return self.clients.claim();
      })
  );
});

// Fetch event - serve from cache, fallback to network
self.addEventListener("fetch", (event) => {
  const { request } = event;
  const url = new URL(request.url);

  // Skip non-GET requests
  if (request.method !== "GET") {
    return;
  }

  // Skip external domains (except fonts and CDNs)
  if (
    url.origin !== location.origin &&
    !url.hostname.includes("fonts.googleapis.com") &&
    !url.hostname.includes("fonts.gstatic.com") &&
    !url.hostname.includes("cdnjs.cloudflare.com")
  ) {
    return;
  }

  event.respondWith(
    caches.match(request).then((cachedResponse) => {
      if (cachedResponse) {
        return cachedResponse;
      }

      return fetch(request)
        .then((networkResponse) => {
          // Don't cache if not a valid response
          if (
            !networkResponse ||
            networkResponse.status !== 200 ||
            networkResponse.type !== "basic"
          ) {
            return networkResponse;
          }

          // Clone the response
          const responseToCache = networkResponse.clone();

          // Determine cache strategy based on file type
          const cacheName = getCacheName(request.url);

          caches.open(cacheName).then((cache) => {
            cache.put(request, responseToCache);
          });

          return networkResponse;
        })
        .catch(() => {
          // Return offline fallback for HTML pages
          if (request.headers.get("accept").includes("text/html")) {
            return caches.match("/offline.html");
          }
        });
    })
  );
});

// Determine which cache to use based on file type
function getCacheName(url) {
  if (
    url.includes(".css") ||
    url.includes(".js") ||
    url.includes(".png") ||
    url.includes(".jpg") ||
    url.includes(".jpeg") ||
    url.includes(".gif") ||
    url.includes(".svg") ||
    url.includes(".webp") ||
    url.includes(".woff") ||
    url.includes(".woff2")
  ) {
    return STATIC_CACHE;
  }
  return DYNAMIC_CACHE;
}

// Background sync for form submissions
self.addEventListener("sync", (event) => {
  if (event.tag === "contact-form-sync") {
    event.waitUntil(syncContactForm());
  }
});

async function syncContactForm() {
  try {
    const formData = await getStoredFormData();
    if (formData) {
      await submitFormData(formData);
      await clearStoredFormData();
    }
  } catch (error) {
    console.error("Background sync failed:", error);
  }
}

// Push notifications (if needed in future)
self.addEventListener("push", (event) => {
  if (event.data) {
    const data = event.data.json();
    const options = {
      body: data.body,
      icon: "/img/newLogo/TransparentBackground.png",
      badge: "/img/favicon.ico",
      vibrate: [100, 50, 100],
      data: {
        dateOfArrival: Date.now(),
        primaryKey: data.primaryKey,
      },
      actions: [
        {
          action: "explore",
          title: "View Portfolio",
          icon: "/img/icons/checkmark.png",
        },
        {
          action: "close",
          title: "Close",
          icon: "/img/icons/xmark.png",
        },
      ],
    };

    event.waitUntil(self.registration.showNotification(data.title, options));
  }
});

// Notification click handler
self.addEventListener("notificationclick", (event) => {
  event.notification.close();

  if (event.action === "explore") {
    event.waitUntil(clients.openWindow("/photography-optimized.html"));
  }
});

// Helper functions for IndexedDB operations
async function getStoredFormData() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open("ck-photography-db", 1);

    request.onerror = () => reject(request.error);

    request.onsuccess = () => {
      const db = request.result;
      const transaction = db.transaction(["formData"], "readonly");
      const store = transaction.objectStore("formData");
      const getRequest = store.get("pending-form");

      getRequest.onsuccess = () => resolve(getRequest.result);
      getRequest.onerror = () => reject(getRequest.error);
    };

    request.onupgradeneeded = () => {
      const db = request.result;
      db.createObjectStore("formData");
    };
  });
}

async function clearStoredFormData() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open("ck-photography-db", 1);

    request.onsuccess = () => {
      const db = request.result;
      const transaction = db.transaction(["formData"], "readwrite");
      const store = transaction.objectStore("formData");
      const deleteRequest = store.delete("pending-form");

      deleteRequest.onsuccess = () => resolve();
      deleteRequest.onerror = () => reject(deleteRequest.error);
    };
  });
}

async function submitFormData(formData) {
  // Replace with actual form submission endpoint
  const response = await fetch("/api/contact", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(formData),
  });

  if (!response.ok) {
    throw new Error("Form submission failed");
  }

  return response.json();
}
