---
title: "TokenMAXxing or TokenMIXxing?"
date: 2026-08-05T21:34:00-04:00
slug: token-mixing
tags: ["linkedin", "llm", "cost", "pricing", "prompt-caching"]
summary: "Are you still TokenMAXxing, or should you consider TokenMIXxing?"
ShowToc: false
---

Are you still TokenMAXxing, or should you consider TokenMIXxing? Last week I had a chance to present this concept and other LLM cost optimization insights at the Senior Tech Meetup.

So what's TokenMIXxing? It's a simple concept that allows comparison of LLM costs for a given use case. It combines the pricing of each token type - so instead of 3 values (input uncached, input cached, output), it takes a weighted average to get a single TokenMIX score. The weights here are the share of each token type in the total token count. Those proportions are also useful for finding:

- type of use case (e.g. heavy output could be one-shot generation, while heavy input most likely means long multi-turn conversations)
- potential optimizations - improving input cached vs input uncached, or input/output ratios

Why might TokenMIXxing be interesting? The answer is on the chart (I know, you probably need to zoom it). Each column is a different use case, position in the column represents ranking (cheapest at the top), and the lines show how a given LLM's ranking changes between use cases.

With TokenMIX scores you can see that optimizing from heavy input uncached to input cached use case, could help in reducing *the same* LLM cost by ~50% (or more). So prompt caching is a must-have. That said, with recent changes to cache breakpoints, cache write pricing and retention windows from some providers, this leverage might shift.

Another interesting finding is the difference between the ranking changes at the top (cheapest models) and the relatively static rankings at the bottom (most expensive, frontier models). Especially for the cost-effective cohort, it shows that different labs are approaching and positioning pricing very differently, and it's worth applying TokenMIX to find the most optimal solution.

Last but not least, with the current hype about Kimi K3, it's worth noting that this model's API pricing is on par with frontier models. Of course, it's open-source and possible to self-host, but with a model this size, that's not trivial. But this is for another post.

PS. It's crazy that the LLMs on this chart will be obsolete in ~1 week. It is what it is ¯\\\_(ツ)\_/¯

<div style="max-width:560px;margin:2rem auto;">
<iframe src="https://www.linkedin.com/embed/feed/update/urn:li:share:7490943284152791041" height="800" width="100%" frameborder="0" allowfullscreen loading="lazy" title="Original LinkedIn post" style="border:1px solid #ddd;border-radius:8px;"></iframe>
</div>

---

*Originally posted on [LinkedIn](https://www.linkedin.com/feed/update/urn:li:share:7490943284152791041/).*
