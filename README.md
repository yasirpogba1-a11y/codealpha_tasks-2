
Language Translation Tool
A static multilingual translation page using the public MyMemory free translation endpoint.

Files
index.html — accessible two-panel interface
styles.css — responsive layout and focus/error/loading styles
script.js — real MyMemory fetch, language selection, validation, swap, character count, and copy behavior
The language selectors include English, French, Hindi, Spanish, Somali, and many other languages. Choose any source and target language in the selectors; English can be translated to any listed language, and the swap button reverses the selected pair.

Run locally
Open index.html directly in a browser, or serve the folder with any static server:

python -m http.server 8000
Then visit http://localhost:8000/.

API
The app requests:

https://api.mymemory.translated.net/get?q=TEXT&langpair=en|fr
It uses q, langpair, and browser Accept: application/json headers. No API key or secret is used. Source text is sent to MyMemory only when Translate is activated.

The app requires an active internet connection. It does not perform offline translation and does not claim that translations are cached offline.

MyMemory limits
MyMemory's public free service has usage limits and may reject requests with HTTP 429, quota/rate-limit messages, or provider-specific API messages. Not every language pair may be available from the provider. The interface surfaces API errors. Limits and translation quality can vary, so verify important translations. If a request is limited, wait and retry later or reduce request frequency.

GitHub Pages
Push this repository to GitHub.
Open Settings → Pages.
Choose the main branch and / (root) as the publishing source.
Open the generated Pages URL.
Because this app is a plain static site, no build command or backend deployment is required.
