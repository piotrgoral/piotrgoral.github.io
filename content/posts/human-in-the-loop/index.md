---
title: "Human in the Loop: The One Tool to Rule Them All"
date: 2025-03-22T22:43:00-04:00
slug: human-in-the-loop
tags: ["linkedin", "agents", "human-in-the-loop", "langgraph"]
summary: "As AI agents gain access to powerful/dangerous tools - like the Model Context Protocol (MCP) - it’s important to remember the one tool to rule them all: the Human."
ShowToc: false
---

As AI agents gain access to powerful/dangerous tools - like the Model Context Protocol (MCP) - it’s important to remember the one tool to rule them all: the Human. In this short video, I demonstrate LangGraph’s human-in-the-loop capabilities, available both during and after task execution. To showcase these features, I used a customized Open Deep Researcher agent integrated into the Agent Chat React.js app (code in the comments).

Let’s start with how AI agents can interact with humans during task execution using LangGraph Server’s multitask strategy. There are four supported modes:

- Interrupt - Stops the current task but preserves the session state. A new input is added, and the AI agent re-executes. Useful when a long-running or expensive task goes off track but you want to retain context from the current session.
- Enqueue - Adds a new task to the queue to run after the current one. It shares the previous state, which is helpful when exploring alternative directions while preserving earlier reasoning.
- Rollback - Cancels the current task and starts a new one without using the prior state. Useful when you see that current reasoning is totally wrong and you want to reset completely.
- Reject - A backend configuration that prevents interruptions of the current task.

Once the task is completed, human feedback can be requested using the \*Interrupt function (not to be confused with the multitask strategy mentioned earlier - or with LangChain's Interrupt conference in May - PS. see you there!). With the introduction of HumanResponse in LangGraph 0.3, Interrupt now supports richer feedback through four options:

- Edit - Modify the Agent's response and submit the revised version for the next steps.
- Response - Provide feedback or instructions for the Agent to generate a new response from scratch.
- Accept - Approve the current output as-is, allowing the Agent to proceed to the next tasks.
- Ignore - Skip or bypass the current step, typically used in multi-agent systems where several sub-agents compete to generate the best answer.

As you can see, LangGraph offers multiple ways to still keep humans in the loop, even when working with AI agents. It all depends on your use case - but for production-ready systems, I believe it’s a must-have.

Lastly, I wanted to highlight the Open Deep Researcher open source project to implement OpenAI’s Deep Research and Agent Chat UI that simplifies integration of LangGraph Server with any LangGraph agent. Thanks also to the AI Makerspace community for the positive push to build, ship, and share from weekly accountability meetings.

\*Fun fact: Interrupt is an error in langgraph’s python implementation.

<div style="max-width:560px;margin:2rem auto;">
<iframe src="https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7309404494662963200" height="800" width="100%" frameborder="0" allowfullscreen loading="lazy" title="Original LinkedIn post" style="border:1px solid #ddd;border-radius:8px;"></iframe>
</div>

---

*Originally posted on [LinkedIn](https://www.linkedin.com/feed/update/urn:li:ugcPost:7309404494662963200/).*
