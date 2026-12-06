---
title: P2P Vector Search
category: Search
tags: [Go, TypeScript, React, PostgreSQL, OpenSearch, Ollama, Docker]
order: 1
cover: { src: /images/projects/p2p-vector.svg, alt: A search lens picks out one node in a web of linked documents }
what: A docker-deployed search engine for web pages, mail and attachments. Index your web content and e-mail messages for free use by your local AI agent.
whyShort: Search engines restrict AI agents unless you pay. Host your own search engine instead!
whyLong: |-
  I've been working with agents like Open Claw and Hermes, and setting up both I've encountered blockers to getting effective web search going without paying a subscription. This project is intended to offer self-hosted search capabilities. I started thinking it could create a massively distributed index similar to projects like [YaCy](https://yacy.net/)

  A local AI agent needs to search material that a public search engine may not cover, including personal mail and attachments. Hosting the index gives the agent one place to look across those sources and selected web pages without relying on a paid search API.
---
Peer discovery and shared crawling are not implemented. The current crawler feeds OpenSearch and can use Ollama to generate embeddings.
