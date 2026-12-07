---
title: "Neural Networks Are Already Clean"
date: 2026-11-01T10:11:00-05:00
slug: neural-nets-are-already-clean
tags: ["linkedin", "interpretability", "neural-networks", "papers"]
summary: "Neural Networks Are Already Clean by Nick Cammarata - this essay hits hard, giving a feeling of hope that we are closer to interpreting how \"AI\" works."
ShowToc: false
---

<video src="cat-vs-car-quiz-60fps.mp4" autoplay muted loop playsinline controls style="width:100%;border-radius:8px;"></video>

Neural Networks Are Already Clean by Nick Cammarata - this essay hits hard, giving a feeling of hope that we are closer to interpreting how "AI" works. Most importantly, it suggests a shift in approach: just study the network as it is. If that holds, it might be the start of a bitter lesson for mechanistic interpretability.

But first, how did we get here? 6 years ago, Nick and colleagues described the famous neuron 4e:55 in InceptionV1, which fired for both animals and cars. The conclusion: one neuron can hold several unrelated concepts (polysemanticity). The leading explanation: a network has to store more concepts than it has neurons, so it packs unrelated ones into the same neuron (superposition). So the field focused on untangling networks into one concept per unit (monosemanticity), mostly by training other networks to do it. This brought some wins, but it was costly and hard to scale, and meant interpreting yet another network rather than the original.

Now Nick revisited 4e:55 and other polysemantic neurons, mainly combining three tools:

- Neuron poles - not only what makes a neuron fire (positive pole), but also what pushes it the opposite way (negative pole). For 4e:55, the negative pole is round O-shapes; its natural opposite, pointed V-shapes, is the positive pole. So a neuron is not about what it sees (e.g. cars), but what it does - this neuron passes V-shapes to the next layer and keeps O-shapes out, like a gate.
- Circuits - not only a single neuron poles, but how neurons connect: which feed into 4e:55 and which read from it. In the next layer, 4e:55 is read by neurons for V-shaped flames and martini glasses.
- Recursive generalization - not only how neurons are connected, but how they grew during training. A neuron starts with one concept and spreads step by step along training data. E.g. a neuron that starts on yellow fields grows into golf balls (lying on grass) and dogs (often photographed in fields) - every step is small and sensible, yet the final neuron looks like noise.

With these tools, nearly every neuron turned out to be readable as a single concept, no untangling needed. What made this possible now? First, architectural improvements such as residual connections and LayerNorm, added to help deep networks train, improved interpretability as a side effect. Second, models got bigger: in smaller ones, neurons are squeezed into coarser, harder-to-read concepts. Third, AI got good enough to interpret other AI.

So can we say we know what "AI" thinks? Not yet. In my view, the essay shows an example of explained network for images, where we can literally see what a neuron responds to. For language, it looks like a much earlier stage - Nick himself calls the essay a working hypothesis, and open questions remain (e.g. how to interpret attention, concepts vs memorized facts, and how removing weak activations affects model performance). Still, a precedent has been set, and it's clearer where to push next.

---

*Originally posted on [LinkedIn](https://www.linkedin.com/feed/update/urn:li:ugcPost:7522676708441907200/).*
