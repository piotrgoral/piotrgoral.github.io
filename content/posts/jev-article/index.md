---
title: "Have you heard about Jev?"
date: 2026-09-25T00:35:00-04:00
slug: jev-article
tags: ["linkedin", "llm", "automation", "structured-output"]
summary: "It punches in the LLM weight class, but in a category it created itself."
ShowToc: false
---

<img src="typesafe-jev.png" alt="Jev: An LLM That Can't Chat" style="display:block;width:100%;max-width:380px;margin:0 auto;">

Have you heard about Jev? It punches in the LLM weight class, but in a category it created itself.

So, after almost 4 years of LLM dominance that started from chat, TypeSafe released a model that can't hold a conversation. And I think this is what Jev is really about: current LLMs are built for human-in-the-loop assistance, while Jev is built for machine-in-the-loop automation. In a chat, a human reads every answer - we can wait, rephrase or just ignore a bad one. In automation, the answer goes straight into code and no one looks at it.

That's why Jev's main use case is smart software: instead of nested ifs, you call Jev and get a 'smart' response. Regular LLMs could do it in theory, but they're slow, expensive, overconfident and unreliable. Jev addresses all four:

- Response time -> 70-500ms end-to-end (per TypeSafe), thanks to a parallel sampler: all outputs in a single query, not token by token
- Cost -> relatively cheap input tokens and *free* output tokens (extremely bold compared to current LLMs)
- Overconfidence -> confidence scores for each class
- Reliability -> type-safe outputs: the response always matches your schema and that's what TypeSafe means by "no hallucinations" - it guarantees the shape of the answer, not the decision. Jev can't invent a category outside your list, but it can still pick the wrong one.

And this last part is crucial - to pick 'smart' decisions, the model itself must be 'smart'. Interestingly, TypeSafe doesn't evaluate Jev on public LLM benchmarks. So how did they compare Jev to existing models? They created their own workflow evals - on their turf, with tasks Jev was built for. Pick the battles you can win.

Last but not least, Jev doesn't do safety refusals. For TypeSafe, a model running in the background as a dependency can't just stochastically break because a user sent a weird message. Maybe (big maybe) safety alignment makes sense for a product like ChatGPT or Claude, but, as Diogo Almeida put it, intelligence served from an API will be more like a database than a coworker, and a database isn't responsible for how it's used. Bold take? Definitely. But new categories come with new rules.

---

*Originally posted on [LinkedIn](https://www.linkedin.com/feed/update/urn:li:share:7509108186130341888/).*
