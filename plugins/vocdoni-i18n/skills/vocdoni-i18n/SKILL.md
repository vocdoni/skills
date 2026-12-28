---
name: vocdoni-i18n
description: 'Gives the per-language translation context for Vocdoni copy: tone and form of address, the glossary of voting terms (census, voter, anonymous vs private vote vs ballot secrecy, wallet), what is never translated (placeholders, tags, product names), plural categories, number formats and quotation marks, for Catalan, German, Greek, Spanish, Basque, French, Hindi, Italian, Portuguese (pt) and Brazilian Portuguese (pt-br). Use when translating, writing or reviewing user-facing text in a language other than English for any Vocdoni project (the Vocdoni app, SDK components, websites, emails, docs), when filling or editing a locale file (i18next JSON, .po, ICU messages), when adding a new language, or when asked whether a translation reads well or uses the right term. It sets what a translation says and how it reads. How a project extracts keys, where its locale files live and which checks it runs come from that project''s own instructions or translations skill, which this skill complements.'
---

# Vocdoni translation context

Before translating, writing or reviewing text in a language, read that language's file in `references/` in full, glossary included. Then apply the common rules below.

The reference holds what is specific to the language: register, glossary, grammar, plural categories, number and quote style. This file holds what every language shares. A translation that skips the reference picks plausible terms that are wrong here: a word for "census" that readers take as a population count, or "anonymous" for a vote that is only private.

## Languages

| Code | Reference | Target variant | Address |
| --- | --- | --- | --- |
| `ca` | `references/ca.md` | Central Catalan | informal, tu |
| `de` | `references/de.md` | DACH German | informal, du |
| `el` | `references/el.md` | Modern Greek | formal plural, εσείς |
| `es` | `references/es.md` | European Spanish (es-ES) | informal, tú |
| `eu` | `references/eu.md` | Batua | zu, never hika |
| `fr` | `references/fr.md` | Metropolitan French | formal, vous |
| `hi` | `references/hi.md` | Modern Standard Hindi | formal, आप |
| `it` | `references/it.md` | Standard Italian | informal, tu |
| `pt` | `references/pt.md` | European Portuguese (pt-PT) | informal, tu |
| `pt-br` | `references/pt-br.md` | Brazilian Portuguese | você |

Match a project's locale code to a file ignoring case and treating `_` as `-`: `pt-BR` and `pt_BR` are `pt-br.md`. Any other regional code falls back to its base language: `pt-PT` is `pt.md`, `de-AT` is `de.md`, `es-MX` is `es.md`. When the file targets another region, as `es.md` targets Spain, say so and ask before adapting it.

English is the source language and has no file. Its terms are the table under "Concepts".

## Precedence

1. The project's own written context wins: a glossary or `contexts/<locale>.md`, `BRAND.md`, `AGENTS.md` or `CLAUDE.md`, or its translations skill. Such a file only needs the project's additions and exceptions, not a copy of the reference.
2. Where the project wrote nothing, the reference wins for every new or edited string.
3. Existing strings that disagree with the reference are reported, not rewritten in a sweep. Fix the ones the change touches.
4. A convention that would serve other projects belongs here: propose it to `vocdoni/skills`.

## Common rules

**Tone.** Professional and approachable. The text is user-facing UI copy (buttons, labels, descriptions, error messages), so be clear and concise and prefer the shorter phrasing where it reads naturally. Follow the target language's own capitalization, never English title case. Do not add em dashes to copy; the ones in the reference notes are not a model.

**Never translate or modify:**

- Interpolation placeholders of whatever library the project uses (`{{ name }}`, `{{name}}`, `{name}`, `%s`). Copy them exactly, spacing included.
- Markup and component tags, numbered (`<0>`, `<1>`) or named (`<b>`, `<span>`, `<termsLink>`), with their closing counterparts. Keep their nesting and translate only the text between them. Tags may change order when the sentence needs it.
- `\n` newline sequences.
- **Vocdoni**, the **VOC** token, the **DAVINCI** protocol, and the product names, kept exactly as in English and never reordered: **Vocdoni app**, **Vocdoni Petitions**, **Vocdoni Passport**, **Vocdoni SDK**, **Vocdoni Global**, **Vocdoni Association**.
- Format tokens (date-fns `PPpp`, ICU skeletons, strftime patterns). They are not human-readable text.

**Names.** A place name (country, region, city) takes its established form in the target language when one exists. Each reference gives examples. Keep the original spelling when there is none, as for small towns such as Bellpuig. Organization, movement and brand names are not translated, even when they contain a place name: the movement "New Belarus" stays "New Belarus" while the country Belarus takes its local form. When unsure whether a name is a place or a brand, keep the original.

**Plurals.** Write every CLDR plural category the language has; each reference lists them. In i18next they are key suffixes such as `_one`, `_few`, `_many` and `_other`. Never leave a form empty: depending on the project it renders blank or falls back to English. In the references that list `many`, it only marks large round numbers and takes the `other` text; in languages such as Polish, Russian or Arabic it is a form of its own and needs its own translation. In a gettext `.po` file, fill exactly the forms its `Plural-Forms` header declares: with `nplurals=2`, a third form breaks the file. Where `one` includes 0, the form must read well for zero, so never hardcode "1" in it.

**Length.** Translations usually run longer than English. Keep buttons and labels short, and report a string that will not fit instead of abbreviating it.

## Concepts

Know what each term means before choosing a word for it. A glossary may have no row for one of them, or fold it into another ("election / voting process"). Then use the word the project already has for that meaning, or ask.

| English | Means |
| --- | --- |
| vote | What an organizer creates and members take part in |
| process, voting process | The same thing, where "vote" would be ambiguous (settings, results, an API) |
| election | The kind of decision (board elections), in marketing copy only |
| members | The people of an organization |
| census | A named list of members that votes use. Never a population census |
| label | A name a member can carry, to group members. Not a census |
| quick list | A ready-made filter of the members list, built from each member's data |
| wallet | The organization's prepaid balance that pays for votes. Not a crypto wallet |

Three privacy promises never share a word, in any language:

| English | Promise |
| --- | --- |
| anonymous vote | No record links a ballot to the voter who cast it |
| private vote, pseudonymous | The default mode: the ballot carries a one-time code instead of a name, but platform records could still connect it to a member |
| ballot secrecy | What a ballot says stays hidden |

Translate each with its own glossary term. Using the word for one where the source says another changes what the product promises.

"Hidden until the end" is a results setting, not one of these promises: the results stay hidden until the vote ends. Use the language's plain word for "hidden", never its word for "secret" or "anonymous".

## A language with no reference

For a language not in the table (Galician, say):

1. Apply the common rules.
2. Take terms from the translations the project already has in that language. Never borrow them from a neighbouring language's glossary.
3. State the variant and form of address you chose, and ask the user to confirm them.
4. Get the plural categories from CLDR: `new Intl.PluralRules('gl').resolvedOptions().pluralCategories`.
5. Offer to add `references/<locale>.md` to `vocdoni/skills`.

## Review checklist

- [ ] Placeholders and tags match the source: same names, same count, same nesting.
- [ ] Product names and format tokens are untouched.
- [ ] Every glossary term uses the reference's word, and anonymous, private and secret are not swapped.
- [ ] One form of address throughout.
- [ ] Every plural category the language has is filled, and a `one` form that covers 0 reads well for zero.
- [ ] Decimal and thousands separators, percent spacing and quotation marks follow the reference.

## Related

- [[vocdoni-ui-style]]: Vocdoni's voice and the copy rules for the English source.
- The project's own instructions or translations skill: how keys are extracted, where locale files live and which checks run.
