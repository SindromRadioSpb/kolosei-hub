import { facts, corpora, capabilities, faqs, corpusUrl } from './linguistpro';
export const publicFacts = {
  schema_version: '1.0.0',
  kind: 'public_product_reference',
  canonical_reference: 'https://kolosei.com/agents/',
  reviewed_at: facts.reviewed,
  name: facts.name,
  publisher: facts.publisher,
  description: facts.summary,
  entry_points: { studio: facts.studio, reading_room: facts.room, mediatheque: facts.mediatheque, website_en: 'https://kolosei.com/', website_ru: 'https://kolosei.com/ru/' },
  capabilities,
  catalog: { name: 'Project Ben-Yehuda catalog', entries: facts.catalogued, marked_prepared: facts.prepared, source: facts.catalogSource, count_semantics: 'Catalog preparation flag; not verification of every derivative or audio asset.' },
  public_corpora: corpora.map(c => ({ slug: c.slug, title: c.title, item_count: c.count, edition_id: 'edition' in c ? c.edition : null, description: c.description, url: corpusUrl(c.slug) })),
  learning: { grammar: facts.grammar, topics: facts.grammarTopics, chapters: facts.grammarChapters, plan: facts.studyPlan, lessons: facts.studyPlan + '?view=lessons', program: facts.studyPlan + '?view=course', explanations_language: 'ru', review: 'Dictionary-checked forms and a second-model review; not reviewed by a teacher or native speaker.' },
  agent_access: { status: facts.agentAccess, public_self_service_mcp_signup: facts.publicMcpSignup, public_reference_requires_authentication: false, mcp_requires_authentication_and_authorization: true, chatgpt_plugin: facts.chatgpt, chatgpt_name: facts.chatgptName, chatgpt_version: facts.chatgptVersion, chatgpt_tool_count: facts.chatgptToolCount, chatgpt_tools: facts.chatgptLesson + '?lang=en#tools', learning_plan: facts.studyPlan, chatgpt_reviewed_at: facts.chatgptReviewed, chatgpt_examples: facts.chatgptLesson, compatibility: 'Learner access through ChatGPT requires authorization. Editor access remains restricted. Other clients require separate verification.', rights: 'Public metadata does not grant permission to redistribute source texts, recordings or derivatives. Check per-item rights and the connected tool authorization.' },
  boundaries: facts.boundaries,
  frequently_asked_questions: faqs,
  sources: [facts.catalogSource, facts.publicationSource, facts.mediathequeSource, facts.repository + '/tree/' + facts.productSource, 'https://kolosei.com/privacy/'],
};

export function referenceMarkdown() {
  return `# LinguistPro — public product reference

> ${facts.summary.en}

Reviewed: ${facts.reviewed}. Publisher: Kolosei. Product maintainer: Peter Kolosei.
Canonical human reference: https://kolosei.com/agents/
Russian reference: https://kolosei.com/ru/agents/
Structured facts: https://kolosei.com/facts/linguistpro.json

## Entry points

- Studio: ${facts.studio}
- Reading Room: ${facts.room}
- Mediatheque: ${facts.mediatheque}
- Learning (today, lessons, plan): ${facts.studyPlan}
- Grammar, ${facts.grammarTopics} topics, no account needed: ${facts.grammar}
- English website: https://kolosei.com/
- Russian website: https://kolosei.com/ru/

## Capabilities / Возможности

${capabilities.map(c => `### ${c.title.en} / ${c.title.ru}\n\n${c.text.en}\n\n${c.text.ru}`).join('\n\n')}

## Published collections

${corpora.map(c => `- ${c.title.en} / ${c.title.ru}: ${c.count} items. ${c.description.en}${'edition' in c ? ` Edition: ${c.edition}.` : ''} Open: ${corpusUrl(c.slug)}`).join('\n')}
- Ben-Yehuda catalog: ${facts.catalogued} entries; ${facts.prepared} marked prepared. Preparation is a catalog flag, not proof of every translation, enrichment or audio asset. Source: ${facts.catalogSource}
- Live public publication metadata: ${facts.publicationSource}

## Access and privacy boundaries

${facts.boundaries.en}

${facts.boundaries.ru}

ChatGPT access checked ${facts.chatgptReviewed}. [${facts.chatgptName}](${facts.chatgpt}) v${facts.chatgptVersion} offers [${facts.chatgptToolCount} learner tools](${facts.chatgptLesson}?lang=en#tools). [Try a Hebrew lesson](${facts.chatgptLesson}?lang=en) or [create a learning plan](${facts.studyPlan}?lang=en). The connection screen lists what each assistant may read: the plan, word review, catalog, material search, known words and progress. Learners can untick any item, and access lasts until they revoke it. Learners confirm changes on LinguistPro. Authentication and learner consent are required for the plugin. Public reference pages do not confer editor access.

## Questions / Вопросы

${faqs.map(f => `### ${f.q.en}\n\n${f.a.en}\n\n### ${f.q.ru}\n\n${f.a.ru}`).join('\n\n')}

## Citation and freshness

Cite the relevant product page for product claims, the dated public facts for the snapshot, and the original source for corpus content. Cite https://osf.io/zdv9j only for the research preregistration; it is not evidence of learning effectiveness. Do not treat a future roadmap or an owner test as general availability. Source code snapshot: ${facts.repository}/tree/${facts.productSource}

## Useful pages

- https://kolosei.com/products/linguistpro/
- https://kolosei.com/products/reading-room/
- https://kolosei.com/products/mediatheque/
- https://kolosei.com/guides/hebrew-reading/
- https://kolosei.com/guides/hebrew-through-songs/
- https://kolosei.com/guides/technical-hebrew/
- https://kolosei.com/privacy/
- https://kolosei.com/contact/
`;
}
