# Sada (صدى)

A lightweight, bilingual (Arabic / English) chat application that runs entirely in the browser. Built with plain HTML, CSS and JavaScript, with no frameworks, no build step and no backend.

Sada simulates a messaging app: you can chat with contacts, reply to or react to messages, edit and delete them, send images, and switch between Arabic (RTL) and English (LTR) at runtime. Contacts answer with simple rule-based replies, so the project works fully offline.

> **Status:** educational / demo project. Messages are stored locally in your browser only.

**Live demo:** https://rhiana-sakkour.github.io/sada-app/sada/ (available once GitHub Pages is enabled, see [Deployment](#deployment))

---

## Repository layout

This repository contains two versions of the same app. They behave identically.

```
sada-app/
├── Sada.html        # Original version: HTML, CSS and JavaScript in a single file
├── sada/            # Refactored version: the same app split into separate files
│   ├── index.html   #   Page structure: sidebar, chat room and modal dialogs
│   ├── style.css    #   Theming (CSS variables), layout, RTL/LTR rules, responsive styles
│   └── script.js    #   State, rendering, chat actions, smart replies, settings
├── .gitignore
├── LICENSE
└── README.md
```

| Version        | Entry point      | When to use it                                             |
| -------------- | ---------------- | ---------------------------------------------------------- |
| Single file    | `Sada.html`      | Quick sharing: one file you can send or open anywhere      |
| Separated files | `sada/index.html` | Development: easier to read, edit and maintain            |

`Sada.html` is kept as the original reference. New work should go into the `sada/` folder.

## Features

- **Bilingual interface** with a live switch between Arabic (RTL) and English (LTR), including layout mirroring
- **Light and dark themes**, following the system preference by default and overridable from the header or settings
- **Chat tools:** reply to a message, react with emoji, edit, copy, "delete for everyone" (leaves a placeholder) and local delete
- **Image sharing:** attach photos, which are resized client-side before being stored
- **User profile:** username, bio and profile photo
- **Contacts:** add new contacts, search the chat list, unread badges and last-message previews
- **Simulated conversation:** typing indicator, read receipts and rule-based auto-replies in Arabic and English
- **Responsive layout:** two-pane view on desktop, single-pane navigation with a back button on mobile
- **Persistent state** through `localStorage`
- **Accessibility basics:** visible focus outlines, `aria-label` and `title` on icon buttons, `prefers-reduced-motion` support

## Getting started

No installation is required.

**Option 1: open the file**

Clone or download the repository, then open `sada/index.html` (or `Sada.html`) in a modern browser.

**Option 2: serve it locally**

```bash
git clone https://github.com/Rhiana-sakkour/sada-app.git
cd sada-app/sada

# any static server works, for example:
python3 -m http.server 8000
# then open http://localhost:8000
```

## Deployment

The app is static, so it can be hosted on GitHub Pages:

1. Open the repository on GitHub and go to **Settings → Pages**.
2. Under **Build and deployment**, choose **Deploy from a branch**.
3. Select the `main` branch and the `/ (root)` folder, then save.
4. After a minute or so the app is available at:
   - Refactored version: `https://rhiana-sakkour.github.io/sada-app/sada/`
   - Single-file version: `https://rhiana-sakkour.github.io/sada-app/Sada.html`

The repository root has no `index.html`, so the bare root address will not show the app. Use one of the two links above.

## How it works

### State and storage

All data lives in `localStorage` under four keys:

| Key       | Content                                            |
| --------- | -------------------------------------------------- |
| `chats`   | Contacts and their messages                        |
| `profile` | Username, bio and profile photo (as a data URL)    |
| `lang`    | `ar` or `en`                                       |
| `theme`   | `light` or `dark` (absent means follow the system) |

On first launch the app seeds three sample chats. Clearing the site data in your browser resets everything.

Both versions use the same keys. Because `localStorage` is scoped per origin and path, opening them from different addresses gives each its own separate data.

### Internationalization

Interface text is kept in a single dictionary `T` in `script.js`, with one entry per language. Elements in the HTML declare what they display through data attributes:

- `data-i` sets the element's text
- `data-p` sets the placeholder
- `data-a` sets `title` and `aria-label`

`applyLang()` reads these attributes, updates `<html lang dir>` and re-renders the lists. To add a language, add a new object to `T`, add a button in the settings dialog, and extend the direction check in `applyLang()`.

### Smart replies

When you send a message, `smart()` detects whether it is mostly Arabic or English, normalizes it (removes diacritics and tatweel, unifies alef, yaa and taa marbuta variants, strips punctuation), and matches it against the rule tables `RAR` (Arabic) and `REN` (English). Each rule is `[id, 'pattern|alternatives', reply]`, where the reply is a string or a function receiving the matched text and the contact. A rule marked `'low'` only applies when nothing else matched. Unrecognized messages receive an apology reply.

Example: adding a rule to the English table:

```js
['help', 'help|need help', function () { return 'Sure, what do you need?' }],
```

This is intentionally simple pattern matching, not a language model.

### Theming

Colors are CSS custom properties on `:root`. Dark values are applied either through `prefers-color-scheme` (when the user has not chosen a theme) or through `data-theme="dark"` on `<html>`. To change the look, edit the variables at the top of `style.css`.

## Browser support

Any current version of Chrome, Edge, Firefox or Safari. The code relies on:

- CSS `:has()`, logical properties (`inset-inline-*`, `border-end-*-radius`) and `env(safe-area-inset-*)`
- JavaScript Unicode property escapes in regular expressions (`\p{L}`)

Older browsers without these features will not render the app correctly.

## Known limitations

- Replies are scripted and cover only common greetings and phrases.
- `localStorage` is limited to roughly 5 MB; many large images will eventually fill it. Images are downscaled to reduce this.
- There is no real networking, so messages are never sent to other people.
- The script uses global variables and `var`, which keeps it dependency-free but would be worth refactoring into ES modules for a larger codebase.
- The two versions are maintained by hand, so a change in one is not applied to the other automatically.

## Ideas for future work

- Real-time messaging through WebSockets or Firebase
- Message search inside a conversation
- Voice messages and file attachments
- Group chats
- Export and import of chat history
- Unit tests for `norm()` and the reply rules

## Contributing

Issues and pull requests are welcome. For larger changes, please open an issue first to discuss what you would like to change.

1. Fork the repository
2. Create a branch: `git checkout -b feature/my-change`
3. Commit your changes: `git commit -m "Add my change"`
4. Push the branch: `git push origin feature/my-change`
5. Open a pull request

## License

Released under the [MIT License](LICENSE).

---

## نبذة بالعربية

**صدى** تطبيق محادثة خفيف يعمل بالكامل داخل المتصفح باستخدام HTML وCSS وJavaScript فقط، دون أي مكتبات أو خادم. يدعم الواجهة العربية (من اليمين لليسار) والإنجليزية، والوضعين الفاتح والداكن، والرد على الرسائل والتفاعل معها وتعديلها وحذفها، وإرسال الصور، وإضافة جهات اتصال، مع ردود تلقائية بسيطة تعتمد على قواعد نصية.

**بنية المستودع:** يحتوي على نسختين متطابقتين في السلوك:

- `Sada.html`: النسخة الأصلية في ملف واحد.
- مجلد `sada/`: النسخة المقسّمة إلى `index.html` و`style.css` و`script.js`.

**للتشغيل:** افتح `sada/index.html` في المتصفح، أو شغّل خادماً محلياً من داخل المجلد `sada` بالأمر `python3 -m http.server 8000`.

**ملاحظة:** تُحفظ البيانات في `localStorage` داخل متصفحك فقط، ولا تُرسل إلى أي جهة.
