---
title: "Why Is AI Language So Hard to Understand?"
date: 2026-11-21T21:27:00-05:00
slug: why-ai-language-is-so-hard-to-understand
tags: ["linkedin", "llm", "evaluation", "readability", "reproduction"]
summary: "Did you recently have a hard time understanding what Opus wrote?"
ShowToc: false
---

Did you recently have a hard time understanding what Opus wrote? "Why is AI-generated language so hard to understand?" by Clark et al. puts numbers on this feeling - with new, smarter models it sometimes seems that we need a translator from AI-ish to human. But was it always like this? To find out, I reproduced the paper's method and applied it to models from the prehistoric gpt-3.5-turbo to today's frontier.

The method in a nutshell: translate a model's English answer to Japanese, then translate it back to English. Japanese is very different from English, so this round trip keeps the meaning but swaps fancy words and tricky sentences for common, plain ones. Then compare the original with the round-trip version using psycholinguistic features known to correlate with human processing difficulty, averaged into one score - the round-trip gap. The bigger the gap, the more often the model picked harder wording when a plainer one was available.

With the method covered, let's interpret some stories about the models (details on the simplistic chart):

![Why Is AI Language So Hard to Understand?](rt_sd_vs_release_linkedin.png)

**1. Catching the vibes**

- The most important check - Opus 5 has the highest gap of all models. Remember the "Claudese" complaints? With Opus 5.5, where the gap is much lower, I see far fewer complaints about its style.

**2. (recent) Release pattern**

- A major new release starts with a high gap (GPT-5, Opus 5, GPT-6 Sol), and the next iterations bring it down (GPT-5.6 Sol, Opus 5.5, GPT-6.2 Sol). My guess: a major release is first focused on benchmaxxing, then user feedback tunes the next iterations back toward people.

![Release pattern: major releases start with a high gap, next iterations bring it down](rt_sd_release_pattern_linkedin.png)

**3. The paradigm shift is clearly visible**

- Models before 2025 were focused on a chatbot experience, trained with people rating the answers (RLHF). This focus seems visible on the chart: each gpt-4o update lowered the gap a bit more.
- After the o1 release, the focus shifted to reasoning, with rewards for answers that can be checked automatically, like in math or code (RLVR). o3 - the first reasoning model here - jumps up sharply. Reasoning models are rewarded for the right answer, not clarity. With humans mostly out of the loop, the limited context window pushes models to pack more information into every token. Communication is no longer their primary objective.
- The exception to the paradigm shift: the gpt-4.1 family. Released around o3, but still without reasoning effort - and it has some of the lowest gaps on the chart.

![Paradigm shift: RLHF lowered the gap, the switch to RLVR raised it](rt_sd_paradigm_shift_linkedin.png)

**4. Model size is not related to the gap**

- GPT-5 nano has the highest gap in its family, while gpt-4.1 nano has the lowest of all models.
- My take: distillation can be steered toward different goals - reasoning on verifiable tasks (GPT-5 nano) or general performance (gpt-4.1 nano).

To sum up, the round-trip gap seems like a useful way to evaluate models - not for how smart they are, but for how easy they are to follow. In the end, it's great to have highly intelligent AI, but it's even better to have intelligence we can understand.

---

*Originally posted on [LinkedIn](https://www.linkedin.com/feed/update/urn:li:ugcPost:7530094636858597376/).*
