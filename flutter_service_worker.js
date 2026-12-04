'use strict';
const MANIFEST = 'flutter-app-manifest';
const TEMP = 'flutter-temp-cache';
const CACHE_NAME = 'flutter-app-cache';

const RESOURCES = {"assets/AssetManifest.bin": "e9bd5ecd7525562e015060e5e88784ba",
"assets/AssetManifest.bin.json": "73b84515372fb5cc3ec42fda192d4fb8",
"assets/AssetManifest.json": "a9ffe1e9ad994e1b2e6537b79a7def84",
"assets/assets/fonts/Vazirmatn-Black.ttf": "3b7f59df1ae573e0c8282ff8a9d96c0e",
"assets/assets/fonts/Vazirmatn-Bold.ttf": "3b473f8b485ac4832f58cbc616e504da",
"assets/assets/fonts/Vazirmatn-ExtraBold.ttf": "511c894ccd6573e3b00246dad9fb09ae",
"assets/assets/fonts/Vazirmatn-ExtraLight.ttf": "bf59ec7e26ecee44bacde906b6504998",
"assets/assets/fonts/Vazirmatn-Light.ttf": "7e678a35fa5e979f4408551921952b4c",
"assets/assets/fonts/Vazirmatn-Medium.ttf": "a9e5448a1bad625abb12731328158e31",
"assets/assets/fonts/Vazirmatn-Regular.ttf": "de3af78a57898bf4295e1345d7e135ac",
"assets/assets/fonts/Vazirmatn-SemiBold.ttf": "bbb80bbad2071d4e3a3783aac00621a5",
"assets/assets/fonts/Vazirmatn-Thin.ttf": "3bcfb498ab4b085a687afcdb997d9c0c",
"assets/assets/images/checkmark-circle-sparkle-24-regular.png": "42829ccfdcdc3148f3f1945cc5c1b2c5",
"assets/assets/images/icons/accesspermissions/accesspermissions_icon.svg": "4ebcab26e67a401b7e97f501c98a42d5",
"assets/assets/images/icons/accesspermissions/pageaccessrequestdetails/bx_error-circle.svg": "584ec1b9fdf6b98714c1265e64b5a419",
"assets/assets/images/icons/accesspermissions/pageaccessrequestdetails/famicons_radio-button-off-sharp.svg": "14a5f423a3c280e012ba50f9100d2945",
"assets/assets/images/icons/accesspermissions/pageaccessrequestdetails/famicons_radio-button-on.svg": "ae2d4d8182f7ba6fb37318741bdafecd",
"assets/assets/images/icons/accesspermissions/pageaccessrequestdetails/Frame%25201.svg": "c3007547968a0a49247e4686564603b8",
"assets/assets/images/icons/accesspermissions/pageaccessrequestdetails/Frame%25202.svg": "30763f683501003cde85cd6d8f3179f8",
"assets/assets/images/icons/accesspermissions/pageaccessrequestdetails/Frame%25203.svg": "e37a159ac9608c7423e3293f1c8b3a70",
"assets/assets/images/icons/auth/akar-icons_radio-fill.svg": "d452076b0af75951a1dec87e8e7cb19c",
"assets/assets/images/icons/auth/akar-icons_search.svg": "db33933cadd5a7cd0e19768b58e4a413",
"assets/assets/images/icons/auth/ant-design_caret-up-filled.svg": "273759dddae0712c472dd2cb65b5a9fe",
"assets/assets/images/icons/auth/basil_user-plus-outline.svg": "bd0b689ab47b03f1137920218c48422e",
"assets/assets/images/icons/auth/bi_eye.svg": "b99b326d8f22b9a8b34f4f6014d6f4fa",
"assets/assets/images/icons/auth/calender.svg": "16bbb3de7df0734423b47dc46bb939b0",
"assets/assets/images/icons/auth/carbon_phone-incoming.svg": "2550ab0ea585ef89f33566aadd224470",
"assets/assets/images/icons/auth/checkmark-circle-sparkle-24-regular.svg": "1b1c2c754b4f3007a1917f1edd62b1b2",
"assets/assets/images/icons/auth/Circule.svg": "2114ef6272dfd8f57bc379607e344c03",
"assets/assets/images/icons/auth/clarity_error-standard-solid.svg": "9bd8e0bbcbf0f37635de7afcf5b3583d",
"assets/assets/images/icons/auth/close_eye-slash.svg": "66fb0445aa3aaf543c685a759881167d",
"assets/assets/images/icons/auth/codicon_sign-in.svg": "fc642a399607a340c6925b7d9ba4b221",
"assets/assets/images/icons/auth/delete.svg": "e8f117f2b60dbbe43aa42346b12f5884",
"assets/assets/images/icons/auth/dropdown.svg": "7b32d8e602d9d5d36eb81a261ca88434",
"assets/assets/images/icons/auth/error-circle.svg": "caf1e819eb9a778e2e4af563f42bdd35",
"assets/assets/images/icons/auth/eva_arrow-back-outline.svg": "2e6f979669de3063c87fcc88264fab90",
"assets/assets/images/icons/auth/isloading.svg": "3cad59e11a53c4525ae8ea6f565cfb6d",
"assets/assets/images/icons/auth/isselect.svg": "1a68257b7527b0951358840b35f05d29",
"assets/assets/images/icons/auth/mdi_check-circle.svg": "f2127545457834cebf8619d7920a0caa",
"assets/assets/images/icons/auth/noselect.svg": "e35d35351b02fbd0a1ba9d0b55897d4a",
"assets/assets/images/icons/auth/true.svg": "08e636e745138b67c3563ede21a59682",
"assets/assets/images/icons/auth/truegreen.svg": "0b75e62fba957e02a9f0781d110178a0",
"assets/assets/images/icons/homescreen/akar-icons_chevron-down.svg": "fe3a40da832b095c228a7f1e9a2e61d7",
"assets/assets/images/icons/homescreen/clarity_notification-line.svg": "d6578f1610dfbbaeeb30840c4d72c54b",
"assets/assets/images/icons/homescreen/clarity_notification-outline-badged.svg": "3625ae8b908e2cc3f4c29cfeaa1bf95e",
"assets/assets/images/icons/homescreen/eva_arrow-back-outline.svg": "7baf8e51aeb467e43abb55a8e278155b",
"assets/assets/images/icons/homescreen/Frame%25201.svg": "3a253d36bb7f7e1cc290aec8dc597c8a",
"assets/assets/images/icons/homescreen/Sejilly%2520Logo%2520-%2520Light%25201.svg": "a013dcaf56531fc5e9b5132a1476ceea",
"assets/assets/images/icons/medical_checkups/hugeicons_filter-vertical.svg": "981ea7b93361d86568615216e0cba087",
"assets/assets/images/icons/navigationbar/basil_lock-time-outline.svg": "e8c2518625cf2e68d120d2a35d52ef59",
"assets/assets/images/icons/navigationbar/basil_lock-time-solid.svg": "9b41dcbaccab49797f9979cf1896fdf1",
"assets/assets/images/icons/navigationbar/clarity_flask-line.svg": "89958fee6297bb07b5a953c207aa827f",
"assets/assets/images/icons/navigationbar/clarity_flask-solid.svg": "6d69816ac6187d6fa17bd5f0f2e8569a",
"assets/assets/images/icons/navigationbar/ep_user.svg": "791d7dbf1d911357c21b99f41444e668",
"assets/assets/images/icons/navigationbar/fluent_home-32-filled.svg": "f210769a6cf8be10c91690ebae757cdf",
"assets/assets/images/icons/navigationbar/fluent_home-32-regular.svg": "e295046378d7ec57522bf55726a70026",
"assets/assets/images/icons/notifications/notificationcard/access.svg": "541fdab11383b8014a9747b13a0c71bf",
"assets/assets/images/icons/notifications/notificationcard/Ellipse%25201.svg": "d0624b7d47b4a4c1af9f6938f7bc0c13",
"assets/assets/images/icons/notifications/notificationcard/hugeicons_system_update.svg": "6e30aba597876db43ae9935a8b8255c8",
"assets/assets/images/icons/notifications/notificationcard/light.svg": "7de3c17b8a90fb2e941d11df674888ab",
"assets/assets/images/icons/notifications/notificationcard/report.svg": "631656733d78321242cdc41b6d686ce6",
"assets/assets/images/icons/notifications/streamline-plump-color_notification-alarm-snooze.svg": "37ef88cef8864aabedfc4c6180ccd2ea",
"assets/assets/images/onboarding_screen/Onboarding_Screen_1.png": "abbfb510c73545daad4b70d41d706f99",
"assets/assets/images/onboarding_screen/Onboarding_Screen_2.png": "e48f9557ad01b392be7716ab47813eb9",
"assets/assets/images/onboarding_screen/Onboarding_Screen_3.png": "f7b4c2e861490055592c6c1da9fa2a93",
"assets/assets/images/sejilly_logo.png": "9e02f86599745692637ed9e32b34ed41",
"assets/assets/images/Sejilly_Logo.svg": "483ac7e1260782acf74f215ba571cda5",
"assets/assets/images/transparent.png": "89cad5580b5f0cfb9548d1cee8612b7c",
"assets/assets/json/icd11.json": "e861bd7392a2880a4238dc24c8e2c6f2",
"assets/FontManifest.json": "945fd8e587664951c4243cafb1d61a53",
"assets/fonts/MaterialIcons-Regular.otf": "0db35ae7a415370b89e807027510caf0",
"assets/NOTICES": "fe5f529d596e75ca8ef4900a90f37df5",
"assets/packages/cupertino_icons/assets/CupertinoIcons.ttf": "e986ebe42ef785b27164c36a9abc7818",
"assets/packages/flutter_lucide/lib/fonts/lucide.ttf": "74ef05efb5e80e61ec40b72903d29acb",
"assets/shaders/ink_sparkle.frag": "ecc85a2e95f5e9f53123dcaf8cb9b6ce",
"canvaskit/canvaskit.js": "66177750aff65a66cb07bb44b8c6422b",
"canvaskit/canvaskit.js.symbols": "48c83a2ce573d9692e8d970e288d75f7",
"canvaskit/canvaskit.wasm": "1f237a213d7370cf95f443d896176460",
"canvaskit/chromium/canvaskit.js": "671c6b4f8fcc199dcc551c7bb125f239",
"canvaskit/chromium/canvaskit.js.symbols": "a012ed99ccba193cf96bb2643003f6fc",
"canvaskit/chromium/canvaskit.wasm": "b1ac05b29c127d86df4bcfbf50dd902a",
"canvaskit/skwasm.js": "694fda5704053957c2594de355805228",
"canvaskit/skwasm.js.symbols": "262f4827a1317abb59d71d6c587a93e2",
"canvaskit/skwasm.wasm": "9f0c0c02b82a910d12ce0543ec130e60",
"canvaskit/skwasm.worker.js": "89990e8c92bcb123999aa81f7e203b1c",
"favicon.png": "5dcef449791fa27946b3d35ad8803796",
"flutter.js": "f393d3c16b631f36852323de8e583132",
"flutter_bootstrap.js": "4c539ca7ae0725d2d98d83458fa4732d",
"icons/Icon-192.png": "ac9a721a12bbc803b44f645561ecb1e1",
"icons/Icon-512.png": "96e752610906ba2a93c65f8abe1645f1",
"icons/Icon-maskable-192.png": "c457ef57daa1d16f64b27b786ec2ea3c",
"icons/Icon-maskable-512.png": "301a7604d45b3e739efc881eb04896ea",
"index.html": "cc9e629fe1d7b833ebebe5bf6c3b20f5",
"/": "cc9e629fe1d7b833ebebe5bf6c3b20f5",
"main.dart.js": "a8527a7251f5f3a9eb03ea37e23d01e2",
"manifest.json": "6818dc0048f086a6849c17ab04b5b189",
"version.json": "9ed43ffa08b5c3b81f0154dc4943c58e"};
// The application shell files that are downloaded before a service worker can
// start.
const CORE = ["main.dart.js",
"index.html",
"flutter_bootstrap.js",
"assets/AssetManifest.bin.json",
"assets/FontManifest.json"];

// During install, the TEMP cache is populated with the application shell files.
self.addEventListener("install", (event) => {
  self.skipWaiting();
  return event.waitUntil(
    caches.open(TEMP).then((cache) => {
      return cache.addAll(
        CORE.map((value) => new Request(value, {'cache': 'reload'})));
    })
  );
});
// During activate, the cache is populated with the temp files downloaded in
// install. If this service worker is upgrading from one with a saved
// MANIFEST, then use this to retain unchanged resource files.
self.addEventListener("activate", function(event) {
  return event.waitUntil(async function() {
    try {
      var contentCache = await caches.open(CACHE_NAME);
      var tempCache = await caches.open(TEMP);
      var manifestCache = await caches.open(MANIFEST);
      var manifest = await manifestCache.match('manifest');
      // When there is no prior manifest, clear the entire cache.
      if (!manifest) {
        await caches.delete(CACHE_NAME);
        contentCache = await caches.open(CACHE_NAME);
        for (var request of await tempCache.keys()) {
          var response = await tempCache.match(request);
          await contentCache.put(request, response);
        }
        await caches.delete(TEMP);
        // Save the manifest to make future upgrades efficient.
        await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
        // Claim client to enable caching on first launch
        self.clients.claim();
        return;
      }
      var oldManifest = await manifest.json();
      var origin = self.location.origin;
      for (var request of await contentCache.keys()) {
        var key = request.url.substring(origin.length + 1);
        if (key == "") {
          key = "/";
        }
        // If a resource from the old manifest is not in the new cache, or if
        // the MD5 sum has changed, delete it. Otherwise the resource is left
        // in the cache and can be reused by the new service worker.
        if (!RESOURCES[key] || RESOURCES[key] != oldManifest[key]) {
          await contentCache.delete(request);
        }
      }
      // Populate the cache with the app shell TEMP files, potentially overwriting
      // cache files preserved above.
      for (var request of await tempCache.keys()) {
        var response = await tempCache.match(request);
        await contentCache.put(request, response);
      }
      await caches.delete(TEMP);
      // Save the manifest to make future upgrades efficient.
      await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
      // Claim client to enable caching on first launch
      self.clients.claim();
      return;
    } catch (err) {
      // On an unhandled exception the state of the cache cannot be guaranteed.
      console.error('Failed to upgrade service worker: ' + err);
      await caches.delete(CACHE_NAME);
      await caches.delete(TEMP);
      await caches.delete(MANIFEST);
    }
  }());
});
// The fetch handler redirects requests for RESOURCE files to the service
// worker cache.
self.addEventListener("fetch", (event) => {
  if (event.request.method !== 'GET') {
    return;
  }
  var origin = self.location.origin;
  var key = event.request.url.substring(origin.length + 1);
  // Redirect URLs to the index.html
  if (key.indexOf('?v=') != -1) {
    key = key.split('?v=')[0];
  }
  if (event.request.url == origin || event.request.url.startsWith(origin + '/#') || key == '') {
    key = '/';
  }
  // If the URL is not the RESOURCE list then return to signal that the
  // browser should take over.
  if (!RESOURCES[key]) {
    return;
  }
  // If the URL is the index.html, perform an online-first request.
  if (key == '/') {
    return onlineFirst(event);
  }
  event.respondWith(caches.open(CACHE_NAME)
    .then((cache) =>  {
      return cache.match(event.request).then((response) => {
        // Either respond with the cached resource, or perform a fetch and
        // lazily populate the cache only if the resource was successfully fetched.
        return response || fetch(event.request).then((response) => {
          if (response && Boolean(response.ok)) {
            cache.put(event.request, response.clone());
          }
          return response;
        });
      })
    })
  );
});
self.addEventListener('message', (event) => {
  // SkipWaiting can be used to immediately activate a waiting service worker.
  // This will also require a page refresh triggered by the main worker.
  if (event.data === 'skipWaiting') {
    self.skipWaiting();
    return;
  }
  if (event.data === 'downloadOffline') {
    downloadOffline();
    return;
  }
});
// Download offline will check the RESOURCES for all files not in the cache
// and populate them.
async function downloadOffline() {
  var resources = [];
  var contentCache = await caches.open(CACHE_NAME);
  var currentContent = {};
  for (var request of await contentCache.keys()) {
    var key = request.url.substring(origin.length + 1);
    if (key == "") {
      key = "/";
    }
    currentContent[key] = true;
  }
  for (var resourceKey of Object.keys(RESOURCES)) {
    if (!currentContent[resourceKey]) {
      resources.push(resourceKey);
    }
  }
  return contentCache.addAll(resources);
}
// Attempt to download the resource online before falling back to
// the offline cache.
function onlineFirst(event) {
  return event.respondWith(
    fetch(event.request).then((response) => {
      return caches.open(CACHE_NAME).then((cache) => {
        cache.put(event.request, response.clone());
        return response;
      });
    }).catch((error) => {
      return caches.open(CACHE_NAME).then((cache) => {
        return cache.match(event.request).then((response) => {
          if (response != null) {
            return response;
          }
          throw error;
        });
      });
    })
  );
}
