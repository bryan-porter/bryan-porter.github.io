---
layout: post
title: "From Zero to an AI-Powered Dev Workstation"
description: "A casual, step-by-step guide to setting up Codex, connecting your tools, planning an idea and building your first project."
date: 2026-12-21 11:00:00 -0600
tags: [how-to-ai, codex, development]
categories: [how-to-ai]
---

here are a few thoughts to get started:

<!--more-->

## step 1

sign up for these. stay on the free tier for all except codex. $20/mo is a good start, and you'll know when you're ready to upgrade. the $200/mo pays for itself many times over once you're up the learning curve.

- [https://developers.openai.com/codex/app](https://developers.openai.com/codex/app)
- [https://github.com/](https://github.com/)
- [https://vercel.com/](https://vercel.com/)
- [https://neon.com/](https://neon.com/)
- [https://www.cloudflare.com/](https://www.cloudflare.com/)

## step 2

install and initiate codex. after installing, make a new root folder (e.g. `my-projects`) and put it wherever you want to keep all your codex projects. then, in codex, make a new project (File → New Project) and create a folder inside `my-projects` with the same name as the codex project.

## step 3

connect everything. make sure the project is selected and set permissions (bottom left of the chat bar). if "ask for approval" is selected, change it to "approve for me." change the model to "6 Luna Extra High."

then tell codex:

<div class="prompt-box" data-prompt-box>
<pre><code>Open the in-app browser and help me connect to GitHub, Vercel, Neon and Cloudflare. I want you to walk me through creating a new private repo and connecting each of these tools to this project.

Before you start, create a global AGENTS.md that applies to all my projects. Write in it that I'm new to AI development, so teach me along the way in plain English and always do things for me when you can, including computer use, APIs and CLI access, depending on the most efficient path.

Default to autonomy and don't bottleneck me with routine decisions or blockers. Make those decisions for me using good engineering practices, including test-driven development, parallel execution and independent code review. Ask me before making consequential, irreversible or paid decisions.

Work with me as a visionary and thought partner, while you're the technical lead.

Now open the in-app browser so I can log you in. Set a goal to work until all those tools are connected to this project and you've verified that each connection works. Set up secure credential management and make sure no passwords or API keys are committed to GitHub.</code></pre>
<button type="button" class="copy-prompt" hidden>Copy prompt</button>
<span class="copy-status" role="status" aria-live="polite"></span>
</div>

## step 3b

install tools. tell codex:

<div class="prompt-box" data-prompt-box>
<pre><code>Hey Codex. This is a new dev workstation. Install and configure the basic tools I'll need, including:

- Git and GitHub CLI
- Python and uv (Python package management)
- Node.js and pnpm (JavaScript development)
- Linux / WSL2 if I'm on Windows
- Playwright (browser automation and testing)
- Vercel CLI, Neon CLI and Cloudflare Wrangler
- Superpowers plugin (engineering best practices, planning, TDD, debugging and subagents)
- Context7 plugin (access to up-to-date technical documentation)
- Playwright MCP (AI-controlled browser automation)
- GitHub plugin / MCP (repository and issue management)

Check what's already installed, use official sources, configure everything for my operating system, and verify that each tool works. Walk me through anything that requires my participation. Default to free and open-source tools.</code></pre>
<button type="button" class="copy-prompt" hidden>Copy prompt</button>
<span class="copy-status" role="status" aria-live="polite"></span>
</div>

Superpowers, Context7 and Playwright MCP are particularly useful additions to Codex.


<aside class="milestone-callout" role="note"><strong>CONGRATS, YOU NOW HAVE A WORKING DEV STATION</strong></aside>

## step 4

make a plan → spec. switch to ChatGPT voice mode, take a walk, and talk through an idea. have it challenge your assumptions, brainstorm features and help you think through what you're trying to accomplish.

when ready, exit voice mode and type:

<div class="prompt-box" data-prompt-box>
<pre><code>Write the plan and create a comprehensive handoff zip for Codex, including our major decisions, requirements, features, assumptions, unresolved questions and priorities.</code></pre>
<button type="button" class="copy-prompt" hidden>Copy prompt</button>
<span class="copy-status" role="status" aria-live="polite"></span>
</div>

copy that zip into your codex project. change the model to the highest thinking setting and have it review the handoff and create a technical spec.

best practice is to iterate back and forth with ChatGPT and Codex until you're sure they understand you. ask them to talk through all the key assumptions, features and trade-offs. continue to update the spec and maintain a record of your decisions as you go.

## step 5

build. change the model to "6 Sol High" and tell it:

<div class="prompt-box" data-prompt-box>
<pre><code>Push these planning docs to main. If GitHub is not already connected, either connect it for me or give me the clickstream to get you what you need.

Then be my orchestrator. Read the spec, break it into milestones, and establish a critical path to MVP. Define the acceptance criteria for each milestone. Maintain a prioritized backlog.

Do everything you can safely in parallel. Spin up as many subagents and subtasks in this project as you need to move efficiently to production. Set a clear goal for each subagent to complete its part of the milestone. Coordinate dependencies, use isolated worktrees where appropriate, and independently review and test their work.

Get my acceptance on progress only when necessary. Don't wait for me if there's other productive work you can be doing.

Set an hourly heartbeat to check in on your subtasks and a daily heartbeat to reevaluate the plan based on progress so far and refocus priorities toward efficient progress. If automated heartbeats aren't supported, establish an equivalent recurring review workflow.

You're approved to push to main as prudent, provided the code has been reviewed and the relevant tests pass.

Maintain an up-to-date record of progress, decisions, outstanding issues and next steps so we can pick up where we left off in any new thread.

Your goal is a working, tested and deployed product, not just working code.</code></pre>
<button type="button" class="copy-prompt" hidden>Copy prompt</button>
<span class="copy-status" role="status" aria-live="polite"></span>
</div>
