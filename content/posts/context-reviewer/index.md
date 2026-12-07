---
title: "Did Your Coding Agent Use the Right Context?"
date: 2026-07-19T21:47:00-04:00
slug: context-reviewer
tags: ["linkedin", "coding-agents", "context", "open-source", "harness"]
summary: "How do you know your coding agent used the right context - not just some context?"
ShowToc: false
---

How do you know your coding agent used the right context - not just some context? With today's UIs, checking it usually means scrolling endlessly through a wall of text. So I built **context-reviewer** - an open-source CLI tool for navigating what coding agents (Claude Code, Cursor) actually used to generate their answers and code.

Let's walk through an example from the screenshot. It shows a summary of every file used across 10+ turns of me asking Cursor different questions about my code. This compact structure packs a lot of signal into a small space. Take one line:

![Did Your Coding Agent Use the Right Context?](example.png)

`extractor.py [2 read] [ • • •   ] - L1-L80, L133-L139`

Let’s cover each part step by step:

`extractor.py` - the file path. Looks trivial, but it often reveals interesting things: for instance, files the agent was never supposed to touch. These models were trained to maximize benchmark scores, where the answer sometimes lived in the next folder over - so they learned to poke around everywhere, just in case. In real tasks, though, that habit can pollute your context with information that may no longer be valid, while the LLM stubbornly insists you should follow it anyway. Sound familiar?

`[2 read]` - how many times the agent used the file. A high number can signal that the file matters for the query, or that the model had some internal conflict about it. For critical files, that's a cue to double-check the LLM's understanding, or even restart the session with a rephrased query.

`[ • • •    ]` - recency dots, showing when the file was last used in the conversation. `[ •        ]` means it came up only at the start; `[ • • • • • ]` means it was used in the last turn. This is especially handy in longer sessions, where you can make sure critical files are still fresh in the context. Yes, LLMs technically have a 1M-token context window - but the high-quality answers mostly live within the last 300k tokens.

`L1-L80, L133-L139` - finally, the actual lines fed to the model. Colors reflect the coding agent's tools: yellow for read, orange for search. Line-level detail is useful too - you might discover that the relevant part of the code was never actually accessed.

That's it. One command gives you a quick overview of your context: what was used, when, and how. I've wired it into my own harness and now use it to verify context across every phase - Plan, Execute, Review.

It's open source ([github.com/piotrgoral/context-reviewer](https://github.com/piotrgoral/context-reviewer)) - please try it, and I'd love to hear your feedback. Let's make working with coding agents a little smoother (Cursor, Anthropic - no pressure 👀).

---

*Originally posted on [LinkedIn](https://www.linkedin.com/feed/update/urn:li:share:7484786119792840704/).*
