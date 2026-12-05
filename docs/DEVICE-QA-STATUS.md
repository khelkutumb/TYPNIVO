# Typerekha device and release QA status

This record separates automated verification from checks that require a real browser, keyboard, mouse, or touch device.

## Automated checks added or present

- The route registry test verifies the current set of 46 routes, route uniqueness, unique page titles, and useful descriptions.
- The typing tests cover WPM/CPM/accuracy calculations, Unicode grapheme handling, Devanagari and Kannada conjuncts, Japanese kana normalization, Korean jamo composition, emoji sequences, and canonical Unicode equivalence.
- The language-content tests verify usable paragraph/sentence/word passages for all 17 language choices and check each sample against its expected script or accented Latin text.
- Mouse practice tests verify 20 randomized target positions, board-safe coordinates, and generated surprise-route variation.
- The exam tests verify the 180-item bank structure, difficulty distribution, valid answer data, unique choices/stems/IDs, and paper selection. Separate scoring tests cover correct, incorrect, unanswered, and negative-marking cases.
- The production build runs prerendering, sitemap generation, route metadata checks, and robots/sitemap consistency checks.

## Manual device checks still required

| Device/input | Checks |
|---|---|
| Android Chrome | Hindi and regional-language keyboard/IME composition, committed text, paste blocking, typing metrics, touch tracing |
| iPhone/iPad Safari | Virtual keyboard resizing, composition, focus and touch tracing |
| Windows desktop | Hardware keyboard entry, Japanese/Korean IME composition, mouse drag tracing and target practice |
| macOS desktop | Browser keyboard focus, IME composition, mouse/trackpad gestures |
| Narrow and wide viewports | Menu, homepage hero, test workspace, exam palette, tracing controls, footer and overflow |

The code handles compositionstart and compositionend so intermediate IME composition text is not committed as final input. Automated Unicode tests exercise the text and grapheme logic, but they do not emulate each operating system's native keyboard.

## Visual inspection limitation for this review

Automated production build and code-level QA can run in GitHub Actions. A Cloudflare Browser Run screenshot request was rate-limited by the account API with a retry-after interval of 4,544 seconds. Direct network access to the Pages host was also unavailable from the local environment. For that reason, this review does not claim that desktop or mobile screenshots were visually inspected. A fresh screenshot pass is still needed when browser access is available.

## Release state at the time of this review

- Production remains on the last successful main deployment.
- The current refinement branch is not yet merged or deployed.
- Do not describe the outstanding native-device checks or screenshot review as passed.
