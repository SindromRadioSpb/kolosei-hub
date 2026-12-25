---
title: LinguistPro
tagline: Turn real-world Hebrew into a learning workspace
tagline_ru: Превращайте живой иврит в учебное пространство
description_ru: "Среда для изучения иврита: Студия для собственных источников, Читальный зал с литературой, задачниками и инженерными атласами, Медиатека и Новости, которые ежедневно пополняет ИИ-агент-редактор. Перевод, огласовки, разбор слов и повторение остаются рядом с материалом."
description: "A Hebrew learning workspace — a Studio for your sources, a Reading Room with literature, problem books and engineering atlases, plus a Mediatheque and News replenished daily by an AI editor agent. Translation, niqqud, word explanations and review stay beside the material."
status: active
productType: product
version: v3.11
publishDate: 2024-09-01
updateDate: 2026-12-25
domain: linguistpro.kolosei.com
repo: https://github.com/SindromRadioSpb/tts-prototype-android
statusPage: https://stats.uptimerobot.com/hzdU5PQBqp
detailUrl: /products/linguistpro
featured: true
order: 1
gcpServices:
  - Gemini API
  - Cloud Text-to-Speech
  - Cloud Translation v3
gcpPlanned:
  - Vertex AI
changelog:
  - date: "2026-12-25"
    text: "Learning section: grammar from alef to bet with spoken examples, ready lessons, a session for today and the All Grammar program. The ChatGPT plugin 1.5.0 adds word review in chat and grammar cards."
  - date: "2026-12-03"
    text: "The AI editor agent now creates and corrects public corpora itself; first one published: YAEL exam preparation with interactive lessons and a diagnostic."
  - date: "2026-12-02"
    text: "Live corpora: the AI agent corrects published Mediatheque lessons, News articles, the engineering atlases and Ben-Yehuda works in place, with an audit trail."
  - date: "2026-11-30"
    text: "Contextual glosses published for 729 Ben-Yehuda works (corpus v13)."
  - date: "2026-11-27"
    text: "Automatic Mediatheque: YouTube links and channel candidates go through a speech-recognition pipeline; the AI agent picks up to five a day, prepares lessons and publishes them to «Video of the day» (96 lessons so far)."
  - date: "2026-11-26"
    text: "News: readers choose their own outlets; the registry covers national outlets including ynet, Walla, Maariv, N12 and Channel 14."
  - date: "2026-11-21"
    text: "News findability: one screen for the day overview and every outlet, 45-day full-text search, tags, favourites and owner orders to the agent."
  - date: "2026-11-14"
    text: "News launched: a daily harvester gathers Israeli articles as candidates; the AI editor selects, translates and publishes bilingual cards with niqqud and word explanations."
  - date: "2026-11-08"
    text: "Engineering atlas 97001 became a learning corpus: 203 pages, 21 sections, translation, formulas, glossary, 425 search tasks and server narration. Atlas 97002 (564 pages) follows in the same reader."
  - date: "2026-09-29"
    text: "Added the public Mediatheque: topics, episode collections and video-based study, alongside personal organization of saved material."
  - date: "2026-09-08"
    text: "Updated public reference: Study Songs and Materials Science collections, shared discovery, recorded vocabulary familiarity and derived Obsidian study packages."
  - date: "2026-08-29"
    text: "The open Physics — Year 1 Problem Book is live in the Reading Room: 9 chapters, 74 bilingual cards, reviewed answers and complete exam-format solutions."
  - date: "2026-07-30"
    text: "v3.11 — multimodal Studio import: articles, documents, photos, audio, video and captions; long-media processing, progressive tables and source-aware karaoke."
  - date: "2026-07-29"
    text: 'Graded retelling: simplify a source to A1–B2 as a separate derived text, with measured vocabulary coverage before and after.'
  - date: "2026-07-24"
    text: "Reading Room and Studio now share one canonical personal word note while keeping machine reference meaning separate."
  - date: "2026-07-11"
    text: "Reading-to-memory loop shipped: FSRS-6, contextual review across surfaces and production-grade Anki export/read-back."
---

A premium learning workstation for Hebrew, built around one idea: **start with the language you actually want to understand**. The core workspace lives in browser-local OPFS + SQLite WASM. Optional cloud sync, research and agent integrations are separate, consent-controlled capabilities.

Unlike textbook apps that march everyone through one curriculum, LinguistPro works with real sources: paste text, fetch an article, open a document or photo, or bring audio, video and captions. It creates a line-by-line workspace with niqqud, translation, audio, morphology and source-aware review.

**Status (December 2026):** the v3.11 series is in production on Hetzner + Coolify. The shipped product includes multimodal Studio import, the Reading Room (Ben-Yehuda literature, Study Songs, Physics and Materials Science problem books, engineering atlases 97001 and 97002, YAEL preparation), the Mediatheque (466 published items), News, the Learning section (grammar, lessons and study plan), honest morphology, FSRS-6 retention and optional consent-controlled account and agent surfaces.

**AI editor agent:** an autonomous agent harvests candidate news articles and YouTube videos, selects a bounded number per day, translates and prepares them as lessons, publishes them to News and the Mediatheque «Video of the day», and corrects published material in place. The owner sets interests, places orders and reviews corrections; every agent action is logged.

**The Reading Room:** literature from Project Ben-Yehuda, Study Songs, Physics and Materials Science, sharing morphology and contextual review with the Studio. The dated public counts and sources are maintained in `src/data/linguistpro.ts` and rendered on the product and reference pages.

**Research mode:** opt-in, cohort-based analytics with IRB-style consent, supporting a Hebrew-ulpan pedagogy diploma project. Preregistered at OSF (`osf.io/zdv9j`). Preregistration does not establish measured learning effectiveness.
