# Brazilian Portuguese (pt-br)

Use "você" (third-person conjugation) as the standard form of address throughout — this is the default register in Brazilian Portuguese and appropriate for both formal and informal contexts. Target Brazilian Portuguese (pt-BR) — prefer Brazilian spelling, vocabulary, and idiomatic expressions over European Portuguese.

## Glossary

| English | Brazilian Portuguese | Notes |
|---|---|---|
| election / voting process | eleição / processo de votação | Use consistently — don't mix the two |
| census | lista de participantes | Not "censo" |
| label | etiqueta | A name a member can carry, to group members (not a census) |
| quick list | lista rápida | A ready-made filter of the members list, built from each member's data |
| organization | organização | |
| voter | eleitor / eleitora | Use "eleitor(a)" when gender-neutral form fits |
| voting power / weight | peso do voto | |
| weighted voting | votação ponderada | |
| approval voting | votação por aprovação | |
| anonymous voting | votação anônima | Prefer the natural Brazilian term — note "anônimo" (not "anónimo" as in pt-PT) |
| ballot secrecy / secret vote | sigilo do voto / voto secreto | **Distinct concept: do not conflate with anonymity.** Secrecy means the ballot content stays hidden; anonymity means a vote can't be linked to a voter |
| private vote / pseudonymous | voto privado / pseudônimo | The default mode, opposite the anonymous one: the ballot carries a one-time code instead of a name, but platform records could still connect it to a member. Never use "anônimo" (that is the other mode) nor "secreto" (that is ballot secrecy) |
| explorer | Explorer | Keep in English — common in blockchain UIs |
| wallet (prepaid credit balance) | wallet | Keep in English, so it is not confused with a crypto wallet |
| overwrite vote / correct vote | alterar voto / corrigir voto | Prefer "alterar" for buttons, "corrigir" for descriptions |
| abstain | abster-se | |
| census size | número de participantes | Avoid "tamanho do censo". Where it could read as turnout, write "participantes elegíveis" |
| transaction | transação | Latin origin but universally understood in digital contexts — keep |
| dashboard | painel | Prefer the Portuguese word; "dashboard" may be kept in very technical contexts |
| account | conta | Not "account" |
| process | processo | In the context of a voting process |
| results | resultados | |
| cancel (a process) | cancelar | For destructive/irreversible actions |
| cancel (a form/dialog) | cancelar | Same word, context will clarify |
| pause | pausar | |
| end / finish | encerrar | |
| resume | retomar | |
| sign (cryptographic) | assinar | Technical term in common use — keep |

## Names

Established Brazilian Portuguese forms: Belarus → Bielorrússia, Catalonia → Catalunha.

## Spelling notes (Brazilian vs. European Portuguese)

- Use Brazilian spelling throughout: "anônimo" (not "anónimo"), "econômico" (not "económico"), "registro"/"registrar" (not "registo"/"registar") — watch the circumflex/acute accent differences typical of Brazilian Portuguese.
- Avoid European Portuguese forms like "ecrã" (use "tela"), "senha" vs "palavra-passe" (use "senha"), "telemóvel" (use "celular").

## Plurals

CLDR categories: `one`, `many` and `other`. `one` covers 0 and 1, unlike English: never hardcode "1" or "Um" in a `one` form whose count can be 0; use the count placeholder (`{{count}}` in i18next). `many` applies to large round numbers such as 1,000,000 and takes the `other` text.

## Numbers and punctuation

- Decimal separator: comma (e.g. "77,12%").
- Thousands separator: dot (e.g. "6.349", "6.723").
- Percent: no space before "%" (e.g. "77,12%", "90%").
- Quotation marks: use the curly double quotes “…” for quoted text inside strings. Do not use guillemets «…» or straight (") quotes for quoting.
