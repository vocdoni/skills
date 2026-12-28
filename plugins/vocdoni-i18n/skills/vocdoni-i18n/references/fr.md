# French (fr)

Target standard metropolitan French (neutral, suitable for France and other Francophone audiences). Prefer natural everyday French words over English borrowings unless the English form is universally established in the tech/blockchain domain.

Address the user with formal **vous / votre** throughout — in French this is the neutral, standard register for a serious product and is *not* read as overly polite (do not use **tu**). The goal is to sound serious and respectful without being obsequious: avoid deferential filler such as "Veuillez bien vouloir…", "Nous vous prions de…", or "Merci de votre compréhension". Prefer direct imperatives ("Sélectionnez…", "Saisissez votre adresse", "Confirmez votre vote") and concise wording over wordy courtesy formulas.

## Glossary

| English | French | Notes |
|---|---|---|
| election / voting process | élection / processus de vote | Use these consistently; don't drift to "scrutin" or a bare "vote" for the process |
| census | liste électorale | The established French electoral term — equivalent of Spanish "censo" / Catalan "cens". Not "recensement" (that means a population census and is confusing here) |
| label | étiquette | A name a member can carry, to group members (not a census) |
| quick list | liste rapide | A ready-made filter of the members list, built from each member's data |
| organization | organisation | |
| voter | électeur / électrice | Use "les électeurs" as the generic plural; add "(trices)" only in formal written contexts |
| voting power / weight | poids de vote | |
| weighted voting | vote pondéré | |
| approval voting | vote par approbation | |
| anonymous voting | vote anonyme | Prefer "vote anonyme" over "vote secret" for accuracy |
| ballot secrecy / secret vote | secret du vote / vote secret | **Distinct concept: do not conflate with anonymity.** Secrecy means the ballot content stays hidden; anonymity means a vote can't be linked to a voter |
| private vote / pseudonymous | vote privé / pseudonyme | The default mode, opposite the anonymous one: the ballot carries a one-time code instead of a name, but platform records could still connect it to a member. Never use "anonyme" (that is the other mode) nor "secret" (that is ballot secrecy) |
| explorer | Explorer | Keep in English — common in blockchain UIs |
| wallet (prepaid credit balance) | wallet | Keep in English, so it is not confused with a crypto wallet |
| open source | open source | Keep in English — the calques "code ouvert" and "logiciel libre" are barely used in this domain. Use it as an adjective ("un protocole open source", "une infrastructure open source") or noun ("l'open source") |
| overwrite vote / correct vote | modifier son vote / corriger son vote | Prefer "modifier" for buttons, "corriger" for descriptions |
| abstain | s'abstenir | |
| census size | nombre d'inscrits | Or "nombre d'électeurs". Avoid "taille du recensement" and "taille de la liste" |
| transaction | transaction | Universally understood in digital contexts — keep |
| dashboard | Dashboard | Keep in English |
| account | compte | Not "account" |
| process | processus | In the context of a voting process |
| results | résultats | |
| cancel (a process) | annuler | For destructive/irreversible actions |
| cancel (a form/dialog) | annuler | Same word, context will clarify |
| pause | mettre en pause | |
| end / finish | terminer | |
| resume | reprendre | |
| sign (cryptographic) | signer | Technical term in common use — keep |

## Names

Established French forms: Belarus → Biélorussie, Catalonia → Catalogne.

## Plurals

CLDR categories: `one`, `many` and `other`. `one` covers 0 and 1, unlike English: never hardcode "1" or "Un" in a `one` form whose count can be 0; use the count placeholder (`{{count}}` in i18next) so 0 renders as "0". `many` applies to large round numbers such as 1,000,000 and takes the `other` text.

## Numbers and punctuation

- Decimal separator: comma (e.g. "77,12 %").
- Thousands separator: a narrow no-break space (e.g. "6 349", "6 723"), never a dot.
- Percent: a (narrow) no-break space before "%" (e.g. "77,12 %", "90 %"). Same for ":" "?" "!" ";" per French typography.
- Quotation marks: use French guillemets with a no-break space inside « … » consistently. Do not mix straight ("), curly and guillemets.
