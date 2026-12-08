# FSP Hannover - Clinical Studio (PWA)

Upload the contents of this folder (not the folder itself or the ZIP) to the root of your GitHub repository. In Settings > Pages, select Deploy from a branch > main > / (root). Open the published HTTPS URL in Chrome or Edge and use Install app, or on iOS use Safari > Share > Add to Home Screen. The app icon and standalone display are configured in manifest.webmanifest.

Once the first online visit completes service-worker caching, the embedded study content can be opened offline. Remote AI services and any network-dependent functions still require internet. Study progress stays on the local device/browser; use the app backup/export feature when moving to a different URL or device. Do not commit personal data or API keys. For future releases, update the service worker cache version when changing app assets.
