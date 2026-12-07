---
title: "From Jira to GitHub: Where My Product Work Lives Now"
description: "A year ago my product work lived in Jira, Confluence and slide decks. Today it lives in a GitHub repository. That is not a gimmick or a side effect of playing with new toys. It is where the data, my own experiments and four quarterly rundowns on this blog have led me. Atlassian has just [&hellip;]"
date: 2026-10-07T11:00:27Z
updated: 2026-10-07T11:00:27Z
categories: ["ai", "product"]
tags: []
wpId: 359
---
A year ago my product work lived in Jira, Confluence and slide decks. Today it lives in a GitHub repository.

That is not a gimmick or a side effect of playing with new toys. It is where the data, my own experiments and four quarterly rundowns on this blog have led me. Atlassian has just published its second State of Product report, so it is a good moment to look back at what actually changed in product management and what it means for where we work.

## 2025: the year of the paradox

Atlassian’s first [State of Product 2026](https://www.atlassian.com/software/jira/product-discovery/resources/state-of-product-2026) report surveyed over 1,000 product people in the US and Europe. Its headline was uncomfortable: 84% of product teams worried their products would not succeed in the market, even though 85% felt empowered to shape strategy.

The rest of the picture explained why:

-   **No time to think.** 49% of teams said they lacked time for strategy, roadmaps or deeper analysis.
-   **Engineers joined too late.** 80% of teams did not involve engineering in ideation, problem definition or roadmap creation.
-   **AI helped with the easy stuff.** AI saved teams somewhere between 10 minutes and an hour a day, mostly on documentation (60%), market research (34%) and data analysis (25%). Only 23% used it to handle shifting priorities, the very place PMs felt the most pressure.
-   **Opinions still won.** Only 31% of organisations prioritised rapid experimentation.

In short: we got faster at writing documents about products, but not faster at learning what to build.

## What I saw happen on this blog

Looking back at my own posts, the shift is visible quarter by quarter. Each one moved a little further from documents and a little closer to working software.

| When | Post | What it was really about |
| --- | --- | --- |
| Nov 2025 | [Small Automations > One Big One](/small-automations-one-big-one-n8n-for-product-managers/) | PMs automating their own chores with n8n |
| Nov 2025 | [From Prompts to Agents](/prompts-ai-agents-ai-workflow/) | Moving from one-off prompts to repeatable AI workflows |
| Jan 2026 | [The Agentic Friendly Revolution](/the-agentic-friendly-revolution-2026-why-wcag-is-your-secret-weapon/) | Products now have AI agents as users, not only people |
| Apr 2026 | [AI in PM: Q1 2026](/ai-in-product-management-q1-2026-quick-rundown/) | AI tools becoming everyday PM equipment |
| Jul 2026 | [AI in PM: Q2 2026](/ai-in-product-management-q2-2026-quick-rundown/) | MCP, vibe coding and Claude Code: PMs building themselves |

In Q2 I wrote that we were moving from managing a backlog to orchestrating agents. What I did not say clearly enough is where that orchestration happens. Agents do not read slide decks. They read files, folders and code.

## 2026: the bottleneck moved

The new [State of Product 2027](https://www.atlassian.com/software/jira/product-discovery/resources/state-of-product-2027) report, again based on 1,000 product professionals, tells a different story from last year. The headline: 86% of PMs agree that deciding what to build matters more than ever.

Three findings stand out:

1.  **Shipping more is not the same as delivering more value.** Teams say AI helps them ship faster, but customers are not getting value any sooner.
2.  **Silos are fading.** AI is blurring the lines between product, design and engineering. Teams are becoming more cross-functional and less hierarchical.
3.  **Gut feeling still beats customer data.** The teams that do better are the ones with stronger feedback loops behind their bets.

Atlassian’s own framing in the [launch webinar](https://www.atlassian.com/webinars/software/state-of-product-2027) is simple: as writing code gets cheaper, the hard part is still figuring out what is worth building. AI is not killing product management. It is pushing it back to its core.

## Three shifts in how product work gets done

Put the two reports next to my own last twelve months and three shifts come out.

| From | To | Why it matters |
| --- | --- | --- |
| Describing the product (PRDs, specs, decks) | Showing the product (clickable prototypes, small working tools) | Customers react to something they can use, not to a document |
| Handing work over to engineering | Working in the same place as engineering | The “80% involve engineers too late” problem disappears when there is no handover |
| Opinions in a meeting room | Evidence from quick experiments | A prototype built in an afternoon is the cheapest experiment we have ever had |

None of these shifts is about AI replacing the PM. All three are about the PM getting closer to the real thing: the user and the working product.

## Why GitHub is now my workplace

If the job is to decide what to build and test it fast, the best place to do that job is where the building happens. For me, that place is now GitHub.

Here is what that looks like in practice, explained without the jargon:

-   **The repository is my product folder.** Research notes, decisions, prototypes and the working code sit in one place instead of five tools.
-   **The README is my strategy page.** It says what the product is, who it is for and why it exists. Anyone, human or AI, reads it first.
-   **A simple instructions file is my product voice.** A `CLAUDE.md` file tells my AI assistant about the audience, goals and rules, so every draft starts from the same context.
-   **Issues are my backlog, pull requests are my decisions.** Every change has a reason written next to it, and the history never gets lost in a chat thread.
-   **Prototypes are my discovery.** Instead of describing an idea, I build a small version and put it in front of people.

Two examples from my own side projects. [Help By Play](https://helpbyplay.com), a charity browser gaming platform, went from an idea to nine working mini games and a live site, built with Claude Code and published as open source. [mailbell](https://github.com/ProductPope/mailbell) is a small tool that listens to my inbox, uses a local AI model to judge which emails really matter and plays a sound only for those. Both started as a hunch and became something people can use within days, not quarters.

The tools I used to live in have not disappeared. Jira, Confluence and others now connect straight into AI coding tools through MCP, as I described in the Q2 rundown. But the centre of gravity has moved. The plan points to the repo, not the other way round.

**You can see what I am working on here: [github.com/ProductPope](https://github.com/ProductPope).** Feel free to look around, open an issue or steal an idea.

## What has not changed

A repository does not talk to customers. Building faster also means you can build the wrong thing faster, and pile up product debt along the way. Discovery, real conversations and honest evidence are still the job. GitHub just makes the distance between an insight and a test much shorter.

So here is my takeaway after a year of watching this unfold: the PM role is not shrinking, it is moving. It moved out of the document and into the product. If you are a PM who has never opened a repository, start small. Create one for your next idea, write a README and build the smallest thing you can show someone.

See you on [GitHub](https://github.com/ProductPope).

## Sources

-   [Atlassian: State of Product 2026](https://www.atlassian.com/software/jira/product-discovery/resources/state-of-product-2026)
-   [Mind the Product: Four things we learned from Atlassian’s State of Product 2026](https://www.mindtheproduct.com/inside-atlassians-state-of-product-2026-key-takeaways/)
-   [diginomica: Product teams under pressure](https://diginomica.com/node/29263)
-   [Atlassian: State of Product 2027](https://www.atlassian.com/software/jira/product-discovery/resources/state-of-product-2027)
-   [Atlassian webinar: State of Product 2027](https://www.atlassian.com/webinars/software/state-of-product-2027)
