# Salon Booking Demo

The web page of a small hair salon: the services with their times and prices, and a small JSON API. Node.js without npm dependencies.

It is the example project of Jira Companion, a Claude Code plugin that goes from an idea to a specification, a planned backlog in Jira and a pull request. The salon is made up.

## Run it

```bash
npm start     # http://localhost:3000 (PORT changes the port)
npm test      # node:test, Node.js 22+
```

## What is where

| Path | What it holds |
| --- | --- |
| `data/services.json` | the services: name, category, minutes, price in euros |
| `data/hairdressers.json` | the hairdressers, in the salon's order: name, best at, service ids |
| `data/salon.json` | the salon's phone and opening hours |
| `src/services.mjs` | reading and grouping the services |
| `src/hairdressers.mjs` | reading the hairdressers |
| `src/salon.mjs` | reading the phone and opening hours |
| `src/page.mjs` | the HTML of the page |
| `src/server.mjs` | the web server: `/` and `GET /api/services` |
| `test/` | the tests |
| `.claude/jira-companion.json` | the team's settings for Jira Companion |

## License

[MIT](LICENSE)
