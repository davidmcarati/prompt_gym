<p align="center">
  <strong>⚡ Prompt GYM</strong><br>
  <em>AI-powered recursive prompt fine-tuning using a genetic algorithm</em>
</p>

<p align="center">
  <a href="#features">Features</a> •
  <a href="#how-it-works">How It Works</a> •
  <a href="#getting-started">Getting Started</a> •
  <a href="#privacy--security">Privacy</a> •
  <a href="#contributing">Contributing</a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/license-MIT-blue.svg" alt="License">
  <img src="https://img.shields.io/badge/zero--install-browser--only-brightgreen" alt="Zero Install">
  <img src="https://img.shields.io/badge/dependencies-0-orange" alt="Zero Dependencies">
  <img src="https://img.shields.io/badge/privacy-100%25%20client--side-blueviolet" alt="Privacy">
</p>

---

## The Problem

Writing good prompts is hard. You tweak, test, tweak again — and the results are inconsistent. Most prompt "optimization" tools either require a backend, store your data, or just do simple A/B testing.

## The Solution

**Prompt GYM** takes a genetic algorithm approach to prompt engineering. It evolves your prompts automatically — mutating, evaluating, and selecting — until the output matches your expectations. All of it runs **entirely in your browser**.

---

## Features

- **Live variable detection** — Write `{placeholders}` in your prompt and input fields appear automatically
- **Genetic prompt evolution** — The trainer model iterates on your prompt, improving it each generation
- **Two-model architecture** — A *target model* (the one you're writing the prompt for) and a *trainer model* (the brain that optimizes it)
- **No overfitting by design** — The optimizer is not allowed to inject specific examples, only general language that handles the case
- **Project files** — Export/import `.pgym` files to save and share your work
- **Zero install** — Open `index.html` in a browser. Done.
- **Fully private** — No backend, no telemetry, no sign-up. API keys go straight to the provider and nowhere else.

---

## How It Works

```
┌─────────────────────────────────────────────────┐
│  1. Write a prompt with {variables}             │
│  2. Fill in variable values + expected result    │
│  3. Trainer model evaluates target model output  │
│  4. Trainer mutates the prompt                   │
│  5. Repeat until output matches expectations     │
└─────────────────────────────────────────────────┘
```

The key insight: the trainer **never adds specific examples** to the prompt. It can only craft general, descriptive language — so the resulting prompt *generalizes* instead of overfitting to one test case.

---

## Supported Providers

| Role | Provider | Models |
|------|----------|--------|
| **Target** | [Together.ai](https://together.ai), [Replicate](https://replicate.com) | Any model the provider offers |
| **Trainer** | [Anthropic](https://anthropic.com), [OpenAI](https://openai.com), [Together.ai](https://together.ai) | Claude Sonnet 4, Claude 3.5 Sonnet, GPT-4o |

---

## Getting Started

```bash
git clone https://github.com/your-username/prompt_gym.git
cd prompt_gym
```

Open `index.html` in your browser. No npm, no build step, no server needed.

1. Enter your API keys for both the **target** and **trainer** models
2. Write a prompt using `{variable}` syntax for dynamic parts
3. Fill in the variable values and describe your expected output
4. Hit **Run** and watch the trainer evolve your prompt

---

## Privacy & Security

| Concern | Answer |
|---------|--------|
| Where does my data go? | **Nowhere.** Everything stays in your browser. |
| Are API keys stored? | Only in **localStorage** on your machine — never transmitted to us. |
| Is there a backend? | **No.** Zero server components. |
| Telemetry? | **None.** |
| Sign-up required? | **No.** |

---

## Tech Stack

- Vanilla JavaScript (ES6+ classes, no framework)
- HTML5 / CSS3
- Zero dependencies
- Zero build step

---

## Contributing

Contributions are welcome! Please open an issue first to discuss what you'd like to change.

---

## License

MIT

---

<p align="center">
  <strong>Stop guessing prompts. Evolve them.</strong>
</p>
