<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://ai.google.dev/static/site-assets/images/share-ais-513315318.png" />
</div>



# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/c0bb81db-3e60-41b0-a552-684cc00f6ebe

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`

## Install ChatPro

Build and preview the installable PWA locally:

1. Run `npm run build`.
2. Run `npm run preview` and open the displayed URL in a supported browser.
3. On Android Chrome, open the browser menu and choose **Install app** (or **Add to Home screen**). On iOS, open the site in Safari and choose **Share > Add to Home Screen**.

The production site is deployed from the GitHub `main` branch to [chat-ay.vercel.app](https://chat-ay.vercel.app). The PWA caches the app shell and static assets for offline launch; Firestore chat data remains network-only so private messages are not served from a stale cache.
