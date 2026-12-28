# Portuguese (pt)

Use informal address (tu, te, teu/tua) throughout. Target European Portuguese (PT-PT) — not Brazilian Portuguese. Prefer natural, everyday Portuguese words over Latin-derived or bureaucratic equivalents where a simpler option exists.

## Glossary

| English | Portuguese (PT-PT) | Notes |
|---|---|---|
| election / voting process | votação / processo de votação | Use consistently — avoid "eleição", which implies a formal political election |
| census | lista de participantes | Avoid "censo" — it sounds bureaucratic and implies population data |
| label | etiqueta | A name a member can carry, to group members (not a census) |
| quick list | lista rápida | A ready-made filter of the members list, built from each member's data |
| organization | organização | |
| voter | votante | Gender-neutral; prefer over "eleitor/eleitora" in most contexts |
| voting power / weight | peso de voto | |
| weighted voting | votação ponderada | |
| approval voting | votação de aprovação | |
| anonymous voting | votação anónima | Note PT-PT spelling: "anónima", not "anônima" (Brazilian) |
| ballot secrecy / secret vote | segredo de voto / voto secreto | **Distinct concept: do not conflate with anonymity.** Secrecy means the ballot content stays hidden; anonymity means a vote can't be linked to a voter |
| private vote / pseudonymous | voto privado / pseudónimo | The default mode, opposite the anonymous one: the ballot carries a one-time code instead of a name, but platform records could still connect it to a member. Never use "anónimo" (that is the other mode) nor "secreto" (that is ballot secrecy) |
| explorer | Explorer | Keep in English — common in blockchain UIs |
| wallet (prepaid credit balance) | wallet | Keep in English, so it is not confused with a crypto wallet |
| open source | código aberto | Use the idiomatic PT-PT "código aberto". As an adjective use "de código aberto" (e.g. "infraestrutura de código aberto", "protocolo de votação de código aberto"). Do not use "fonte aberta" and do not leave it in English |
| overwrite vote / correct vote | alterar voto / corrigir voto | Prefer "alterar" for buttons, "corrigir" for descriptions |
| abstain | abster-se / abstenção | Use "abster-se" for actions, "abstenção" for the noun form |
| census size | número de participantes | Avoid "tamanho do censo". Where it could read as turnout, write "participantes elegíveis" |
| transaction | transação | Universally understood in digital contexts — keep |
| dashboard | Dashboard | Keep in English |
| account | conta | Not "account" |
| password | palavra-passe | PT-PT standard — not "senha" (Brazilian) or "password" |
| settings | definições | PT-PT standard — not "configurações" (Brazilian) |
| download | transferir | PT-PT standard — not "baixar" or "descarregar" |
| spreadsheet | folha de cálculo | PT-PT standard — not "planilha" (Brazilian) |
| log in / sign in | iniciar sessão | PT-PT standard — not "entrar" or "fazer login" |
| log out / sign out | terminar sessão | PT-PT standard — not "sair" |
| process | processo | In the context of a voting process |
| results | resultados | |
| cancel (a process) | cancelar | For destructive/irreversible actions |
| cancel (a form/dialog) | cancelar | Same word, context will clarify |
| pause | pausar | |
| end / finish | terminar / concluir | Use "terminar" for actions, "concluir" when the process reaches completion |
| resume | retomar | |
| sign (cryptographic) | assinar | Common in digital contexts — keep |

## Names

Established Portuguese forms: Belarus → Bielorrússia, Catalonia → Catalunha.

## Grammatical notes

### Gender agreement
Portuguese nouns have grammatical gender. Adjectives, articles, and past participles must agree:
- "o processo foi criado" (masc.) vs "a votação foi criada" (fem.)
- Watch for adjectives in UI messages that describe gendered nouns — ensure agreement.

### Preposition contractions
Portuguese contracts prepositions with articles and pronouns — these are mandatory, not optional:
- de + o/a → do/da, de + os/as → dos/das
- em + o/a → no/na, em + os/as → nos/nas
- a + o/a → ao/à, a + os/as → aos/às
- Contractions with "este/esse/aquele" also apply: deste, nesse, àquele, etc.
- Do not leave uncontracted forms (e.g. "de o" is incorrect).

### Informal address (tu)
Use "tu" and its forms consistently:
- Subject: tu ("podes votar")
- Direct object: te ("para te identificar")
- Possessives: teu/tua/teus/tuas ("o teu voto")
- Avoid "você" (formal) and "vocês" unless a truly formal context is required.

## Spelling — PT-PT orthography

Follow the 1990 Orthographic Agreement as ratified in Portugal:
- Use accents where required: "anónimo", "óptimo" → "ótimo" (silent consonants removed), "facto" → "facto" (retained in PT-PT where pronunciation supports it)
- Use "contacto" (not "contato") — the silent consonant is standard in PT-PT
- Use "direcção" → "direção" (updated spelling)
- Use "acção" → "ação" (updated spelling)
- When in doubt, prefer the PT-PT European variant over the Brazilian spelling.

## Plurals

CLDR categories: `one`, `many` and `other`. `one` covers 0 and 1 under the code `pt` or `pt-BR`; under `pt-PT`, `one` is 1 only. Check which code the project uses, and never hardcode "1" or "Um" in a `one` form whose count can be 0; use the count placeholder (`{{count}}` in i18next). `many` applies to large round numbers such as 1,000,000 and takes the `other` text. `other` covers all other quantities (2, 3, …).

## Numbers and punctuation

- Decimal separator: comma (e.g. "77,12%").
- Thousands separator: dot (e.g. "6.349", "6.723").
- Percent: no space before "%" (e.g. "77,12%", "90%").
- Quotation marks: use PT-PT guillemets «…» consistently for quoted text inside strings. Do not mix curly “…”, guillemets and escaped straight quotes.
