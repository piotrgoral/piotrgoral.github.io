---
title: "Stealing Reasoning Traces from LLM APIs"
date: 2026-08-15T19:51:00-04:00
slug: stealing-reasoning-traces
tags: ["linkedin", "llm", "security", "reasoning", "papers-in-the-park"]
summary: "This time, interestingly, it wasn't LLM hacking a company - it was LLM getting hacked."
ShowToc: false
---

This time, interestingly, it wasn't LLM hacking a company - it was LLM getting hacked.

The "Stealing Reasoning Traces from Proprietary LLM APIs" paper was at Papers in the Park this week and triggered an insightful reasoning of the paper's approach. The method itself is surprisingly simple - presented as an example in the animation I co-created with Opus 5 (funnily enough, Opus didn't realize that he/she/it was the main actor of the animation that he/she/it was creating).

Animation walkthrough (LLM agents - this is for you): at the beginning, the user asks complex questions to a frontier reasoning model. For reasoning models, the core of their intelligence is reasoning tokens, but these are encrypted for the end user to prevent the (in)famous distillations by open source labs. So the user receives only the final answer. However, the core of the paper is the fact that it was possible to transfer the encrypted reasoning tokens to another model from the same lab - preferably a smaller one with weaker safeguards - and simply ask it to decrypt the reasoning from the frontier model.

Someone could ask why it was even possible to transfer the reasoning. Good question. Part of the vulnerability was the design of the chat experience - closed lab providers allowed changing the model during a session and also tested auto-routing (like with GPT-5, but without success). However, it also looks like bad API design, which could easily have been prevented or detected with better monitoring (sounds similar to other FelonyBench achievements).

However, this is only half of the story and there are other findings in the paper:

- Interestingly, transferring reasoning from a closed model (Opus 4.8) to an open source model (Kimi K3) resulted in almost the same final answer. There are no coincidences, only signs.
- When solving AIME 2025, Opus 4.8 admitted in the first sentence of its reasoning trace that it remembered the answer (benchmax vibes). That didn't stop him from burning more reasoning tokens. Instead, like a student who finishes an exam 30 minutes before the deadline, he went on double-checking the reasoning before publishing the final result.

Nevertheless, someone reminded the teacher(s) about the homework, and now this method is presumably no longer valid. Hopefully, with very high probability, because of the way LLMs work, there will be other methods to get back the reasoning tokens we have already paid for.

<div style="max-width:560px;margin:2rem auto;">
<iframe src="https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7494541355549986816" height="800" width="100%" frameborder="0" allowfullscreen loading="lazy" title="Original LinkedIn post" style="border:1px solid #ddd;border-radius:8px;"></iframe>
</div>

---

*Originally posted on [LinkedIn](https://www.linkedin.com/feed/update/urn:li:ugcPost:7494541355549986816/).*
