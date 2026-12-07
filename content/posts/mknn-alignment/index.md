---
title: "How the Platonic Representation Hypothesis Measures Alignment"
date: 2026-12-07T18:24:00-05:00
slug: mknn-alignment
tags: ["linkedin", "representations", "alignment", "papers"]
summary: "Over the last month, I've seen at least 3 new papers using the alignment metric from the Platonic Representation Hypothesis (PRH), so I think it's a good time to revisit how it works."
ShowToc: false
---

<video src="mknn-alignment-v2-60fps.mp4" autoplay muted loop playsinline controls style="width:100%;border-radius:8px;"></video>

Over the last month, I've seen at least 3 new papers using the alignment metric from the Platonic Representation Hypothesis (PRH), so I think it's a good time to revisit how it works.

To measure alignment, PRH uses the mutual k-nearest neighbour (mKNN) metric. In a nutshell, it captures the similarity of similarity structures. Confusing? Yes - so let's take it step by step:

1. we need paired data points (e.g. an image and its text caption) and we pass each side of the pair to its own model. From each model, we extract internal representations.

2. the key of the method is that we want to focus on relative distances between data points in each internal representation. This will be used to define neighbours of the data point.

3. next, PRH's claim is that alignment lives in local neighbourhoods. In practice, we want to compare if neighbours for "apple" in text space are the same as 🍎's neighbours in image space. I like the simplicity of this approach - plus, it has something from general pattern matching.

4. last but not least, the final score is the average across all data points. And what's important, the alignment metric is computed for all layer pairs between models. Interestingly, only the best pair is later reported as the alignment between models (e.g. the best mKNN result in PRH between image and text models was ~0.16, compared to ~0.01 as random chance, and you can expect that there were a lot of pairs with worse results).

Why is this interesting? Because models trained on completely different data and modalities can end up surprisingly aligned. And it has some interesting implications:

- Proving and Improving the PRH with JEPAs - showed that LLMs are not the most efficient way to get alignment between text and images. Surprisingly, a good-view JEPA is much more efficient, though preparing the paired dataset might be a bottleneck for scaling it.
- Plato's Key - focused on LLM <-> LLM alignment, and specifically on swapping facts in internal representations from one LLM to another. Although mKNN performed poorly here, this might be impacted by how the internal representation was prepared (a single token vs. the average of all tokens in PRH). This could be a starting point for Neuralese -> models communicating with each other without using natural language.

Either way, it feels like we're just scratching the surface of AI <-> AI alignment - and understanding the metric behind it is the best place to start. Hopefully, some of these findings will eventually help with Human <-> AI alignment too.

---

*Originally posted on [LinkedIn](https://lnkd.in/p/g_A-4gWE). Related talk: [The Platonic Representation: From Hypothesis to Keys](/talks/platonic-representation/) ([The Toronto ML Systems Group](https://luma.com/09g65dvq), December 2026).*
