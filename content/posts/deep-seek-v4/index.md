---
title: "DeepSeek V4: Beyond Attention"
date: 2026-05-05T10:47:00-04:00
slug: deep-seek-v4
tags: ["linkedin", "llm", "papers-in-the-park", "training", "moe"]
summary: "DeepSeek V4 landed almost quietly in the media (and stocks) - but not in Toronto."
ShowToc: false
---

DeepSeek V4 landed almost quietly in the media (and stocks) - but not in Toronto. It kicked off a new season of Papers in the Park, where last Saturday ~30 AI enthusiasts and evangelist gathered (despite terrible weather) to unpack its 60-page report - powered, of course, by pizza sponsored Cohere Labs

As expected with the LLM paper, much of the attention went straight to the “Attention”. But after seeking deep discussion, I’m convinced that the equally important contributions may lie also in the other parts - particularly in techniques enabling stable and predictable training, especially for long-context models and FP4 Quantized Aware Training.

**1. Deterministic kernels**

It might be surprising but training reproducibility was not a main priority for many years in the community. With hardware constraints, every batch counts and determinism is crucial. It also unlocks something equally important: the ability to debug and iterate on a system as complex as DeepSeek V4. This may also explain the architecture's heavily stacked nature - it was simply far easier to experiment with various approaches, and by the end, it felt like a shame to discard the clever tricks that emerged along the way.

**2. SwiGLU clamping**

Used previously in OpenAI’s GPT-OSS series (underrated open source contribution), this is a simple but powerful trick to stabilize activations during training. What’s interesting is that DeepSeek-V4 uses a wider range: [-10, 10] vs. [-7, 7]. A possible explanation: the first three MoE layers use hash-based routing - adding another layer of determinism. That added stability may allow the model to safely expand the activation range and capture richer signals.

**3. Anticipatory Routing**

try/catch for model training. When training starts to go off-track, the system can automatically roll back and redirect computation toward experts which were reliable in the previous iterations. Combined with deterministic kernels, this enables something every LLM team wants but rarely achieves: avoiding loss spikes with minimal overhead.

Interestingly, both SwiGLU and Anticipatory Routing are related to the Mixture of Experts layers and are rather empirical findings than science (alchemy), so we can expect more interesting research to cover in the next Papers in the park!

<div style="max-width:560px;margin:2rem auto;">
<iframe src="https://www.linkedin.com/embed/feed/update/urn:li:share:7457440777883906048" height="800" width="100%" frameborder="0" allowfullscreen loading="lazy" title="Original LinkedIn post" style="border:1px solid #ddd;border-radius:8px;"></iframe>
</div>

---

*Originally posted on [LinkedIn](https://www.linkedin.com/feed/update/urn:li:share:7457440777883906048/).*
