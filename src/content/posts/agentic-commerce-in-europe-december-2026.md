---
title: "Agentic Commerce in Europe: Where We Actually Are in December 2026"
description: "The agents have arrived in Europe. The mandate has not. What I can verify about agentic commerce in Europe as of 8 December 2026: live launches, payment methods, delegated payments, demand and regulation."
date: 2026-12-08T09:00:00Z
categories: ["ai"]
tags: []
---

The agents have arrived in Europe. The mandate has not.

On 7 December 2026 Meta opened its Muse agent to adults across the EU, and it can buy things. That one launch ends the phase in which European agentic commerce was a set of press releases about pilots. What it does not end is the harder question: the production purchases I could verify in Europe still stop and wait for a human to approve them. An agent that pays on its own, inside limits the customer set earlier, exists only in controlled trials.

I work on agentic commerce at Autopay, a Polish payment service provider, so I read this market from the acceptance side. Below is what I can verify as of 8 December 2026, with sources, and what I cannot.

## Approved purchases are in production, not in pilots

Three developments, the latest of them this week, change the baseline.

- **A consumer agent with checkout is live EU-wide.** Meta made Muse available to adults across the EU on 7 December, two weeks after the UK ([The Next Web](https://thenextweb.com/news/meta-muse-ai-agent-eu-launch)). In Germany its payments run through Stripe and PayPal ([dpa](https://de.nachrichten.yahoo.com/reisen-buchen-mails-schreiben-metas-140012110.html)); in Poland it can pay with Stripe's Link ([ISBnews](https://biznes24.pl/meta-udostepnila-w-polsce-muse-osobistego-agenta-ai/)). Meta says it asks for approval before a purchase.
- **The card schemes moved from issuers to acceptance.** Visa reported live agentic transactions with 31 named European issuing banks in [July](https://www.visa.co.uk/about-visa/newsroom/press-releases.3457328.html). On 18 November it extended its Agentic Ready programme to merchants, PSPs and acquirers, with more than 85 initial participants ([Visa](https://www.visa.co.uk/about-visa/newsroom/press-releases.3478924.html)). Mastercard says all of its European issuers are enabled for Agent Pay at network level ([Mastercard](https://www.mastercard.com/europe/en/news-and-trends/stories/2026/europe-trusted-agentic-commerce.html)).
- **National pilots ran on real traffic.** In Poland, Visa's November pilot put issuers, acquirers and merchants into one flow under real sales conditions, with each purchase authorised by the buyer ([Visa via PAP](https://www.pap.pl/mediaroom/visa-rozwija-handel-agentowy-w-polsce-przeprowadzajac-pilotaz-z-udzialem-przedstawicieli)). Disclosure: Autopay took part in that pilot and is among the acceptance participants Visa names.

Not everyone is in. OpenAI's ChatGPT Wallet launched for US Pro subscribers with US-issued cards ([OpenAI](https://openai.com/index/introducing-chatgpt-wallet/)), and Google kept its agent out of Europe in September, according to The Next Web. So the European consumer has one mass-market agent that can pay, and it arrived this week.

## Cards and wallets go first; local methods follow, with confirmation

Agent checkout in Europe is a card and wallet story so far. Klarna and Adyen say as much: most shopping agents complete purchases with a stored credit or debit card ([Klarna](https://investors.klarna.com/News--Events/news/news-details/2026/Adyen-Merchants-Can-Now-Offer-Klarna-in-AI-Agent-Checkout/default.aspx)). That is a company claim, not a measurement, but it matches every launch listed above.

In markets where BLIK, iDEAL or Bancontact is the default at checkout, this is the gap that matters. November brought the first moves to close it:

- Klarna became the first non-card option in Adyen's agentic suite on 20 November. The shopper reviews and confirms every purchase. The announcement names no markets.
- In Poland, paymove announced BLIK payments started by AI assistants on 26 November, available in more than 2,000 locations. The customer approves each payment in the banking app ([paymove](https://clear-communication-group-sp-z-o-o.prowly.com/479259-paymove-umozliwia-placenie-blikiem-w-asystentach-ai)). The release does not name the assistants or any volumes.
- PPRO set up a Local Payments Council for Agentic Commerce in October with BLIK, EPI, Bancontact Company and DIAS, to define how local methods plug into agent protocols ([The Paypers](https://thepaypers.com/payments/news/ppro-launches-local-payments-council-for-agentic-commerce)).

I found no production deployment of Wero or iDEAL in agent checkout. That is an absence in my search, not proof that none exists.

## Delegated payment is still a pilot

The line that separates today's market from the one in the keynote slides is who presses the button. In every deployment above, the customer does.

The closest Europe has come to the alternative is BLIK's pilot from September, run with Juo, PayU and the merchant Your KAYA. The user gave consent once, with a BLIK code and an approval in the banking app. The agent then waited for a sold-out product to return and paid PLN 19.99 with no further action from the user ([BLIK](https://www.blik.com/en/first-pilot-blik-transaction-completed-independently-by-an-ai-agent)). One transaction, one merchant, but it shows the model: consent up front, limits attached, execution later.

Mastercard describes its European bank transactions as controlled and live, authenticated with passkeys. The European Banking Authority's autumn 2026 questionnaire gives the wider picture: 14% of EU and EEA banks are working on agentic AI in payments, split into 5% with it in use, 8% in pilot testing and 1% in development ([EBA](https://www.eba.europa.eu/sites/default/files/2026-12/32cc4974-3358-4712-b2ff-2b6b46565e48/EBA%20innovation%20trends%20factsheet.pdf)).

## Supply is ahead of demand

The infrastructure is arriving faster than the wish to use it.

- **Consumers want the veto.** In a Signicat survey of 4,050 consumers in nine European countries, 69% were uncomfortable letting AI make purchases for them. 19% would trust it with a small purchase and 8% with a high-value one ([Signicat](https://www.signicat.com/press-releases/consumers-arent-ready-for-ai-agents-to-make-purchases-on-their-behalf-signicat-reveals-ahead-of-black-friday), fieldwork August 2026). In Visa's Polish survey of 1,008 consumers, 62% worried that an agent could buy without their consent.
- **Volumes are small and mostly not European.** Forter attributes 5% of the agent-placed orders in its merchant network to Europe and 86% to North America, for the week of 30 November to 6 December ([Forter](https://ai.forter.com/agentic-commerce-statistics)). That is a share of agent orders, not of all orders. Accertify saw agents place orders at 55% of the retailers in its Black Friday sample while accounting for well under 1% of purchases ([CoinDesk](https://www.coindesk.com/business/2026/11/30/ai-shopping-agents-reached-half-of-black-friday-merchants-but-handled-under-1-of-orders)); the article does not give the geography of that sample.
- **Merchants are not ready to be bought from.** Digitree Group's Agentic Readiness Index assessed 1,665 Polish online shops in August. 97.3% scored zero in the category covering agent actions and transactions, as reported by [MamStartup](https://mamstartup.pl/polski-e-commerce-w-oslej-lawce/). I have not seen an equivalent index for other EU markets.

Two caveats. All of these surveys predate Muse in the EU, so nobody has measured European behaviour with a real agent in hand. And I could not find a public figure for the number or value of agent purchases in Europe. Anyone quoting one should show the source.

## The rulebook is about to change; the agent question stays open

Europe's next payments framework is one vote from adoption. The Council adopted its first-reading positions on PSD3 and the Payment Services Regulation on 29 October. Parliament's economic affairs committee backed them on 1 December, and the plenary vote is indicatively set for 14 December ([The Paypers](https://thepaypers.com/regulations/news/eu-parliament-committee-backs-psd3-and-psr-ahead-of-plenary-vote)). The PSR applies 21 months after entry into force, which puts it in late 2028 or early 2029 depending on the publication date ([FinTech Weekly](https://www.fintechweekly.com/magazine/articles/psd3-psr-final-vote-fraud-liability-timeline-2026)).

Until then PSD2 and its strong customer authentication rules govern every agent purchase. That explains the shape of the market. A purchase the customer approves fits the existing rules, which is why the schemes lean on passkeys and why BLIK confirmations land in the banking app.

What I could not find is a rule or a supervisory position that addresses agent-initiated payments directly. The coverage of the PSR timeline I read does not mention AI agents, and I found no EBA opinion on authentication when an agent pays. I have not read the full Council text, so treat this as an open item, not a finding.

My reading, and it is an opinion: the industry is building the delegated model on the logic of existing mandates. Authenticate once, attach limits, execute later. Whether supervisors accept that analogy for an AI agent is the single biggest regulatory unknown for 2027.

## Three jobs for PSPs and acquirers in 2027

This part is my view, not a set of facts.

1. **Recognise the agent.** Checkout, fraud and bot rules were built to tell humans from scripts. A third category now arrives with the customer's consent. Visa's Trusted Agent Protocol and Agent Directory exist so merchants can identify verified agents. A PSP that cannot tell its merchants which orders came from an agent will be explaining chargebacks instead.
2. **Bring local methods in, with consent built in.** Global wallets reached European agents first because they travel with the platform. Local schemes hold the customer's trust and the bank-app confirmation. The first one to turn that confirmation into a reusable, limited mandate sets the pattern for the rest.
3. **Design the mandate before you are asked for it.** Limits, expiry, revocation, and the evidence trail for a dispute when an agent bought the wrong thing. The surveys say consumers want control more than convenience. The product that wins gives them both: approval by default, delegation by choice.

Three dates and data points worth watching: the Parliament vote on 14 December, the first usage numbers from Muse in the EU, and the first local payment method that goes to production without a confirmation on every transaction.

Europe spent 2026 proving that an agent can pay. 2027 will decide on whose authority.

## Sources

All pages were opened and checked on 8 December 2026. Company announcements describe the companies' own products; I mark them as claims where no independent measurement exists.

- Meta Muse in the EU: [The Next Web](https://thenextweb.com/news/meta-muse-ai-agent-eu-launch), [dpa via Yahoo Nachrichten](https://de.nachrichten.yahoo.com/reisen-buchen-mails-schreiben-metas-140012110.html), [ISBnews via biznes24.pl](https://biznes24.pl/meta-udostepnila-w-polsce-muse-osobistego-agenta-ai/), all 7 December 2026
- Visa: [live transactions in Europe](https://www.visa.co.uk/about-visa/newsroom/press-releases.3457328.html), 2 July 2026; [Agentic Ready acceptance phase](https://www.visa.co.uk/about-visa/newsroom/press-releases.3478924.html), 18 November 2026; [pilot in Poland and consumer survey](https://www.pap.pl/mediaroom/visa-rozwija-handel-agentowy-w-polsce-przeprowadzajac-pilotaz-z-udzialem-przedstawicieli), November 2026
- Mastercard: [Agent Pay in Europe](https://www.mastercard.com/europe/en/news-and-trends/stories/2026/europe-trusted-agentic-commerce.html), 2 June 2026
- OpenAI: [ChatGPT Wallet](https://openai.com/index/introducing-chatgpt-wallet/), 13 November 2026
- Klarna and Adyen: [Klarna in Adyen Agentic](https://investors.klarna.com/News--Events/news/news-details/2026/Adyen-Merchants-Can-Now-Offer-Klarna-in-AI-Agent-Checkout/default.aspx), 20 November 2026
- paymove: [BLIK in AI assistants](https://clear-communication-group-sp-z-o-o.prowly.com/479259-paymove-umozliwia-placenie-blikiem-w-asystentach-ai), 26 November 2026
- BLIK: [first pilot transaction completed by an AI agent](https://www.blik.com/en/first-pilot-blik-transaction-completed-independently-by-an-ai-agent), 9 September 2026
- PPRO: [Local Payments Council, reported by The Paypers](https://thepaypers.com/payments/news/ppro-launches-local-payments-council-for-agentic-commerce), 22 October 2026
- EBA: [Innovation trends factsheet](https://www.eba.europa.eu/sites/default/files/2026-12/32cc4974-3358-4712-b2ff-2b6b46565e48/EBA%20innovation%20trends%20factsheet.pdf), December 2026
- Signicat: [consumer survey](https://www.signicat.com/press-releases/consumers-arent-ready-for-ai-agents-to-make-purchases-on-their-behalf-signicat-reveals-ahead-of-black-friday), published 19 November 2026
- Forter: [agentic commerce statistics](https://ai.forter.com/agentic-commerce-statistics), week of 30 November to 6 December 2026
- Accertify data: [CoinDesk](https://www.coindesk.com/business/2026/11/30/ai-shopping-agents-reached-half-of-black-friday-merchants-but-handled-under-1-of-orders), 30 November 2026
- Digitree Group index: [MamStartup](https://mamstartup.pl/polski-e-commerce-w-oslej-lawce/), study from August 2026
- PSD3 and PSR: [The Paypers](https://thepaypers.com/regulations/news/eu-parliament-committee-backs-psd3-and-psr-ahead-of-plenary-vote), 4 December 2026; [FinTech Weekly](https://www.fintechweekly.com/magazine/articles/psd3-psr-final-vote-fraud-liability-timeline-2026), 2 December 2026
