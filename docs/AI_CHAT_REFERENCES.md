# Ask-AI chat UI references

The floating «از هوش مصنوعی بپرسید» widget is a static demo implemented in vanilla HTML/CSS/JS. No code from the projects below was copied; they were reviewed for common AI-chat interaction patterns only.

| Reference | License | Patterns adopted |
|---|---|---|
| [kokonut-labs/kokonutui — AI Chat / AI Suggestions](https://github.com/kokonut-labs/kokonutui) | MIT | Prompt suggestion chips, user/assistant message bubbles, retry/replay-style controls, streaming text/status mental model |
| [assistant-ui/assistant-ui — chat basic block](https://github.com/assistant-ui/assistant-ui) | MIT | Clear thread structure, composer/empty-state discipline, accessible message grouping, restrained neutral surfaces |
| [vercel/ai-chatbot](https://github.com/vercel/ai-chatbot) | repo license (NOASSERTION at research time) | Only high-level familiarity: suggestion prompts and conversation-first layout; no code or assets used |
| [lucide-icons/lucide](https://github.com/lucide-icons/lucide) | ISC | `sparkles`, `message-circle`, `bot`, `user-round`, `rotate-ccw`, `send`, `close` icons |

## Implemented pattern

- Floating pill launcher with sparkles icon and short label.
- Non-modal popover panel with pinned header, pinned static-demo disclaimer, sample chips, scrollable transcript, pinned footer with replay and disclaimer.
- Three-dot typing indicator (`aiTypingDot`), then character-by-character answer reveal; helper actions and visual extras appear when the final assistant turn completes.
- Three sample scenarios: fatty-liver package with a primary lab-report action to `#test/lft`; FBS 118 with an inline range chart (below / normal 70–99 / borderline IFG 100–125 / above ≥126; marker at 118, numeric legend and role="img" aria-label); hard multi-turn conversation (creatinine 1.9 + high BP + leg swelling → kidney-failure question → assistant says it is complex and shows a support/experts contact card with a clearly marked demo number and emergency note).
- Multi-turn runner is data-driven (`turns` array) with the same timer/token cancellation and reduced-motion behavior. Support number is a placeholder (`SUPPORT_PHONE` in `js/tools.js`); replace it with the owner's official line before publishing. Do not invent a real number.
- Pinned-near-bottom auto-scroll: the transcript only follows while within 40px of the bottom; user can scroll up to re-read.
- `prefers-reduced-motion` bypasses typing animation; Escape/outside click/hash navigation close the widget and return focus to the launcher.
- No network, no real LLM, no user input field in the demo; answers are built from local dataset objects and visibly disclaimed.
