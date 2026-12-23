# Bookmarks Search & Export for X (Firefox Extension)

![Privacy: 100% Local](https://img.shields.io/badge/privacy-100%25%20local-2ea44f)
![Data Collection: None](https://img.shields.io/badge/data%20collection-none-blue)
![Firefox 140+](https://img.shields.io/badge/firefox-140%2B-FF7139)
![License: MIT](https://img.shields.io/badge/license-MIT-lightgrey)

Search, filter, sort, and export your X (Twitter) bookmarks & saved posts to **CSV**, **JSON**, or **Markdown** — **100% locally in Firefox**, with zero third-party APIs or tracking.

![Bookmarks Search & Export for X Preview](docs/screenshot-1-main.png)

## Features

- **Modern X support**: works seamlessly on both `x.com/i/history` (*Saved Items / Likes*) and classic `x.com/i/bookmarks`.
- **Resilient Auto-Scroll & Collect**: collapses into a slim floating progress bar with adaptive **Normal / Fast / Turbo** scroll speeds while X loads your saved timeline natively — immune to private GraphQL changes. Stop anytime without losing progress.
- **Instant local cache**: already-collected bookmarks load immediately on revisit, even for quick offline searching.
- **Search, Filter & Sort**:
  - Instant search across post text, author name, `@handle`, hashtags, and expanded links.
  - Filter by **Photos**, **Videos**, **Links**, or **Text-only**.
  - Sort by **Saved Order**, **Newest**, **Oldest**, **Most Likes**, **Most Reposts**, or **Most Views**.
- **4 Export Options** (with live hover explanations):
  - **CSV (`.csv`)** — ready for Excel and Google Sheets (including image URLs).
  - **JSON (`.json`)** — full structured backup with `images` array.
  - **Markdown (`.md`)** — Obsidian & Notion ready with headings, embedded images, stats, and clickable links.
  - **Photos and videos (`.zip`)** — downloads them in your browser, straight from X, and bundles them into a `.zip`.

## Privacy & Security

- Zero telemetry, zero external servers, zero credential sharing (`data_collection_permissions: { required: ["none"] }`).
- Zero `innerHTML` usage — pure DOM construction (`document.createElement` + `textContent`).
- Runs only on `x.com` and `twitter.com`. `activeTab` opens the window from the toolbar icon; `storage` keeps the lists on your device.
- Besides bookmarks, it can collect the posts of any profile you can see (type the @ in the popup, or open the profile).

## Load Locally in Firefox

1. Clone or download this repository.
2. Open `about:debugging#/runtime/this-firefox` in Firefox.
3. Click **Load Temporary Add-on…** and select `manifest.json`.

## Support

Built by **SaudaLabs** — 100% free & open source.
If it saved you time or you'd like to request a new feature, tweak, or new app: [☕ Support on Ko-fi](https://ko-fi.com/saudalabs)

**Install on Firefox Add-ons (AMO):** https://addons.mozilla.org/en-US/firefox/addon/x-bookmarks-search-export/

## More Free Open-Source Tools by SaudaLabs

- [Top Posts for Instagram – Sort & Search](https://addons.mozilla.org/en-US/firefox/addon/top-posts-for-instagram/)
- [YouTube Transcript Exporter – Copy & SRT](https://addons.mozilla.org/en-US/firefox/addon/youtube-transcript-exporter/)
- [Bookmarks Search & Export for X (Twitter)](https://addons.mozilla.org/en-US/firefox/addon/x-bookmarks-search-export/)
- [AI Chat Exporter – ChatGPT, Claude & Gemini](https://addons.mozilla.org/en-US/firefox/addon/ai-chat-exporter-saudalabs/)
- [Full Page Capture – PNG, JPG & PDF](https://addons.mozilla.org/en-US/firefox/addon/full-page-capture-png-jpg-pdf/)

Built by **SaudaLabs** — 100% free, local, zero-tracking tools that let you own your data.
Want a new feature, tweak, or new app? [Support or request on Ko-fi](https://ko-fi.com/saudalabs) · [Free DMCA-safe music (WAV + MIDI) on Gumroad](https://saudalabs.gumroad.com)
