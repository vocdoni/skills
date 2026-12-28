# Catalan (ca)

Use informal address (tu, et, el teu/la teva) throughout — this is the standard register for a modern product and is not read as disrespectful. Target standard Central Catalan, suitable for a general Catalan-speaking audience. Prefer natural, everyday Catalan words over English or Castilian borrowings unless the foreign form is universally established in the tech/blockchain domain.

## Glossary

| English | Catalan | Notes |
|---|---|---|
| election / voting process | elecció / procés de votació | Use consistently — don't drift to a bare "votació" for the process |
| census | cens | The established Catalan electoral term — list of eligible voters |
| label | etiqueta | A name a member can carry, to group members (not a census) |
| quick list | Llista ràpida | A ready-made filter of the members list, built from each member's data |
| organization | organització | |
| voter | votant | Gender-neutral; prefer over "elector/electora" in most contexts |
| voting power / weight | pes del vot | |
| weighted voting | votació ponderada | |
| approval voting | votació per aprovació | |
| anonymous voting | votació anònima | "anonymous"/"anonymity" → "anònim"/"anonimat" (noun) |
| ballot secrecy / secret vote | secret del vot | **Distinct concept — do not conflate with anonymity.** English "secret"/"secrecy" → "secret" ("el vot és completament secret", "el secret del vot"). Anonymity means a vote can't be linked to a voter; secrecy means the ballot content stays hidden. Translate each English term with its matching Catalan term — never use "secret" for the anonymous-voting feature, nor "anònim" for ballot secrecy |
| private vote / pseudonymous | vot privat / pseudònim | The default mode, opposite the anonymous one: the ballot carries a one-time code instead of a name, but platform records could still connect it to a member. Translate "private vote" as "vot privat" and "pseudonymous" as "pseudònim" — never as "anònim" (that is the other mode) nor "secret" (that is ballot secrecy) |
| explorer | Explorer | Keep in English — common in blockchain UIs |
| wallet (prepaid credit balance) | wallet | Keep in English, so it is not confused with a crypto wallet |
| wallet gender | el wallet, del wallet, al wallet | "wallet" is masculine in Catalan: never "la wallet" nor "la" with its articles |
| overwrite vote / correct vote | modificar el vot / corregir el vot | Prefer "modificar" for buttons, "corregir" for descriptions |
| abstain | abstenir-se / abstenció | Use "abstenir-se" for actions, "abstenció" for the noun form |
| census size | mida del cens | Or "nombre de votants" |
| transaction | transacció | Universally understood in digital contexts — keep |
| dashboard | tauler / panell | The Vocdoni app's translations mix "tauler", "panell" and "Dashboard"; prefer "tauler" and keep it consistent |
| account | compte | The user account |
| password | contrasenya | Not "password" |
| settings | configuració | Or "paràmetres" |
| download | baixar | Or "descarregar" |
| spreadsheet | full de càlcul | |
| log in / sign in | iniciar sessió | Not "entrar" |
| log out / sign out | tancar sessió | On voter-facing voting pages (in vocdoni-app, the `voter.*` keys) the short forms win: "Surt", "Identifica't", "votació" |
| process | procés | In the context of a voting process |
| results | resultats | |
| cancel (a process) | cancel·lar | Note the "l·l" (ela geminada). For destructive/irreversible actions |
| cancel (a form/dialog) | cancel·lar | Same word, context will clarify |
| pause | pausar | |
| end / finish | finalitzar | |
| resume | reprendre | |
| sign (cryptographic) | signar | Common in digital contexts — keep |

## Names

Established Catalan forms: Belarus → Bielorússia, Catalonia → Catalunya.

## Grammatical notes

### Gender agreement
Catalan nouns have grammatical gender. Articles, adjectives, and past participles must agree:
- "el procés s'ha creat" (masc.) vs "la votació s'ha creat" (fem.)
- Watch for adjectives in UI messages that describe gendered nouns — ensure agreement.

### Apostrophe and contractions
Catalan elides articles and prepositions before vowels — these are mandatory:
- el/la + vowel → l' ("l'organització", "l'elecció"), except feminine "la" before unstressed i or u, with or without h ("la identitat", "la importació", "la humanitat")
- de + el → del, de + els → dels; a + el → al, a + els → als
- "de" → "d'" before a vowel ("d'aquest procés")
- Do not leave unelided forms (e.g. "de el" or "la elecció" are incorrect).

### Special characters
- Use the ela geminada "l·l" (with the middle dot) where required: "cancel·lar", "instal·lar", "cèl·lula".
- Use accents and the dièresi correctly ("què", "perquè", "veïns").

### Informal address (tu)
Use "tu" and its forms consistently:
- Subject/verb: tu ("pots votar")
- Weak object pronouns: et/t' ("per identificar-te")
- Possessives: el teu / la teva / els teus / les teves ("el teu vot")
- Avoid "vostè" and its forms unless a truly formal context is required.

## Plurals

CLDR categories: `one`, `many` and `other`. `one` is 1 only. `many` applies to large round numbers such as 1,000,000 and takes the `other` text.

## Numbers and punctuation

- Decimal separator: comma (e.g. "77,12%").
- Thousands separator: dot (e.g. "6.349", "6.723").
- Percent: no space before "%" (e.g. "77,12%", "90%").
- Quotation marks: use the angular guillemets «…» consistently for quoted text inside strings. Do not mix straight ("), curly (“…”) and guillemets.
