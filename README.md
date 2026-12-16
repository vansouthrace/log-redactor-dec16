# Log Secret Redactor

Fast exact log sanitizer: masks API keys, emails, and card numbers in the single `/input/<id>.in` file and writes `/output/<id>.out`, leaving everything else byte-for-byte untouched.

Entry for the make.fun bounty: https://make.fun/bounty/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f

[![make.fun](https://make.fun/badge/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f.svg)](https://make.fun/bounty/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f)
[![rank](https://make.fun/badge/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f/vansouthrace/log-redactor-dec16/rank.svg)](https://make.fun/bounty/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f)
[![reward](https://make.fun/badge/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f/vansouthrace/log-redactor-dec16/reward.svg)](https://make.fun/bounty/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f)

## Replacements (applied in this exact order)

| Pattern | Replacement |
| --- | --- |
| `(sk\|pk\|mfk)_[A-Za-z0-9_-]{12,}` | `[KEY]` |
| Email address | `[EMAIL]` |
| 16-digit card number (optional `-` or space separators) | `[CARD]` |

All non-sensitive characters are left untouched, byte-for-byte. Example:

```text
user=alice@example.com token=sk_1234567890abcdef card=4532-1111-2222-3333 ok=200
```
becomes
```text
user=[EMAIL] token=[KEY] card=[CARD] ok=200
```

## Speed

Single `readFileSync`, then the three regex passes in order, each guarded by a cheap pre-check (`includes("_")`, `includes("@")`, digit test) that only skips a pass when a match is impossible. Node standard library only, no network.

## Run

```sh
node main.ts
```
