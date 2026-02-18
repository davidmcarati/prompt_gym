# Prompt GYM

A browser-based tool for recursive prompt fine-tuning using a genetic algorithm approach. Level up your prompt engineering — no installs, no backend, no data leaving your machine.

## What It Does

1. **Write a prompt** with dynamic `{variables}` — the editor detects them in real-time and generates input fields automatically.
2. **Describe your expected result** in free text, JSON, or both.
3. **Hit run** — Prompt GYM calls your chosen LLM provider, evaluates the output against your expectations, and iterates automatically until the results match.
4. **Export your work** as a `.pgym` project file to save, share, or pick up later.

The optimizer deliberately avoids injecting specific examples into prompts. It only crafts general language that handles the case — producing prompts that generalize, not overfit.

## Supported Providers

- [Together.ai](https://together.ai)
- [Replicate](https://replicate.com)

## Privacy & Security

- Runs **entirely in the browser** — no server, no backend.
- API keys are **never cached or transmitted** anywhere except directly to the provider you choose.
- Projects are saved in **localStorage** so your work survives page refreshes.
- No telemetry. No sign-up.

## Tech Stack

- Vanilla JavaScript
- HTML / CSS
- Zero dependencies, zero build step

## Getting Started

Clone the repo and open `index.html` in your browser. That's it.

```bash
git clone https://github.com/your-username/prompt_gym.git
cd prompt_gym
# open index.html in your browser
```

## License

TBD
