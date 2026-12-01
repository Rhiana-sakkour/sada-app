# صدى | Sada 💬

**Sada (صدى)** is a lightweight, responsive, zero-dependency web chat application built with pure **HTML5, CSS3, and Vanilla JavaScript**[cite: 1]. It features full bilingual support (**Arabic & English** with automatic `RTL`/`LTR` layout switching), an offline rule-based smart reply engine, client-side image compression, and persistent local storage[cite: 1].

---

##  Features

* **Bilingual & Bidirectional (`RTL` / `LTR`):** Seamless switching between Arabic (**صدى**) and English (**Sada**) with automatic text direction (`dir="auto"`) for mixed-language messages.
* **Adaptive Dark & Light Themes:** Respects system color scheme preferences (`prefers-color-scheme`) by default, with a manual toggle for Light and Dark modes.
* **Smart Auto-Reply Engine:** Built-in bilingual NLP rule engine (`RAR` & `REN`) that normalizes Arabic/English text and generates context-aware responses with realistic typing indicators and read receipts (`✓` / `✓✓`).
* **Rich Messaging Interactions:**
  * Reply/Quote specific messages.
  * Edit sent messages with an `(edited)` indicator.
  * React to messages with emojis (`❤️`, `👍`, `😂`).
  * Copy text, delete messages locally, or unsend ("wipe") messages for everyone.
* **Client-Side Image Compression:** Attach and share photos in chats or set a custom profile avatar; images are automatically resized and compressed via HTML5 `<canvas>` before saving to `localStorage`.
* **Contact & Profile Management:** Customize your username, bio, and avatar, search conversations in real time, and add new contacts on the fly.
* **Zero Dependencies & Offline-First:** Packaged in a single self-contained HTML file with zero external libraries, frameworks, or backend setup required.

---

##  Tech Stack

* **Markup:** Semantic HTML5
* **Styling:** Modern CSS3 (CSS Custom Properties, CSS Grid & Flexbox, logical properties `inline-start`/`inline-end`, safe-area insets for mobile viewports)
* **Logic & Storage:** Vanilla JavaScript (ES5/ES6+), HTML5 Canvas API (image resizing), Web Storage API (`localStorage`)

---

##  Getting Started

No build tools, package managers, or servers are required.
