---
title: "Projects"
url: "/projects/"
aliases: ["/research/"]
layout: "cards"
ShowReadingTime: false
ShowToc: false
ShowPostNavLinks: false
ShowBreadCrumbs: false
items:
  - title: "Why is AI-generated language so hard to understand?"
    url: "https://github.com/piotrgoral/why-is-ai-generated-language-so-hard-to-understand"
    date: "November 2026"
    summary: "A reproduction of Clark et al.'s round-trip translation method applied across models from `gpt-3.5-turbo` to frontier reasoning models, measuring how the round-trip readability gap changes across releases and training paradigms (RLHF vs. RLVR)."
    links:
      - kind: "code"
        label: "Code"
        url: "https://github.com/piotrgoral/why-is-ai-generated-language-so-hard-to-understand"
      - kind: "post"
        label: "Post: Why Is AI Language So Hard to Understand?"
        url: "/posts/why-ai-language-is-so-hard-to-understand/"

  - title: "Study: What Is a Harness?"
    url: "/posts/what-is-a-harness/"
    date: "September 2026"
    summary: "A survey of how papers, blogs, books and podcasts define an agent *harness*, a proposed framework (environment, turn lifecycle, verification, plus memory, interfaces and observability), and an analysis of ten real harness implementations against it."
    links:
      - kind: "post"
        label: "Read post"
        url: "/posts/what-is-a-harness/"

  - title: "context-reviewer"
    url: "https://github.com/piotrgoral/context-reviewer"
    date: "July 2026"
    summary: "An open-source CLI tool for inspecting what context coding agents (Claude Code, Cursor) actually used across a session — showing file access counts, recency, and exact line ranges."
    links:
      - kind: "code"
        label: "Code"
        url: "https://github.com/piotrgoral/context-reviewer"
      - kind: "post"
        label: "Post: Did Your Coding Agent Use the Right Context?"
        url: "/posts/context-reviewer/"

  - title: "smolagents-local-python-debugger-tool"
    url: "https://github.com/piotrgoral/smolagents-local-python-debugger-tool"
    date: "February 2025"
    summary: "An open-source Python debugger tool for Hugging Face `smolagents` that lets code agents inspect internal execution state before an error occurs instead of relying on trial and error."
    links:
      - kind: "code"
        label: "Code"
        url: "https://github.com/piotrgoral/smolagents-local-python-debugger-tool"
      - kind: "post"
        label: "Post: I Built a Debugger for AI Agents"
        url: "/posts/debugger-for-agents/"
---
