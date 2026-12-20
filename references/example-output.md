# Example output (condensed)

This shows the expected depth and tone. It is abridged: a real output fills every applicable template section at this level of detail. Domain: a chat-based order tracker for home-based food sellers.

## Example clarification turn (Phase 2)

> User: I want an app for small sellers to manage orders.
>
> Assistant: Which sellers feel this most? I'd start with **home-based food sellers who take orders through Messenger and Viber**. They handle orders every day, they track downpayments by hand, and they're easy to reach in local Facebook groups. Is that right, or did you have a different group in mind?

## Example brief (Phase 7)

> **Problem:** Home bakers lose track of orders, downpayments, and pickup times buried in chat threads.
> **User:** Home-based food sellers who take 10–60 orders a week through chat.
> **Solution:** The seller pastes a chat message or types shorthand. A deterministic parser turns it into a draft order for the seller to confirm. A prep board shows totals per product for the day.
> **MVP:** capture → confirm → order list → payments → prep board → CSV/JSON export.
> **Stack:** local-first PWA (React, TypeScript, Vite, shadcn, Dexie) on static hosting. Costs ₱0.
> **Money:** free up to 15 orders a week. Pro is a ₱199–399 one-time purchase (a hypothesis to test).
> **Skills:** ask-emil + emil-design-engineering (UI), shadcn, graphify (architecture), webapp-testing (to install).
> **Agents:** one lead plus at most 2 helpers (research/frontend, data/review).
> **Assumptions:** no Facebook API integration; Asia/Manila timezone; Taglish input.
> Reply **ok** or send corrections.

## Example prompt excerpt (Phase 8)

````markdown
# PROJECT INITIALIZATION — OrderTala: turn chat orders into a prep board

## 1. Your role and working mode
Act as my senior engineer, data engineer, product designer, and mentor. We are building a mobile-first order tracker for Filipino home-based food sellers who take orders over chat...
Do not start implementing. Research, plan, and propose first; wait for my approval before creating files.

## 2. Problem analysis
### The problem
By 10 pm a home baker is scrolling through 200 Messenger messages trying to remember who paid a ₱500 downpayment through GCash, who asked for no nuts, and how many tubs of mango float to make tomorrow...
### Current workarounds and why they fail
- Scrolling chats: slow, and orders get missed when threads move.
- Notebook: no totals, and you can't search it.
- Spreadsheet: too slow to use on a phone in the middle of a conversation.

## 5. Product scope
### Feature details — Quick capture
Input: "Ana 2 mango 1 ube 500 dp gcash sat 4pm centro"
Expected draft: Customer Ana; Mango ×2, Ube ×1; paid ₱500 via GCash; Saturday 4:00 PM (confirm the date); location Centro; total unknown until prices are confirmed.
Never invent missing prices, names, or amounts. Never auto-confirm an uncertain order.

## 6. Architecture
```mermaid
flowchart TB
  subgraph Browser["Browser (PWA)"]
    ui[React + shadcn UI] --> app[Application services]
    app --> parser[Parser: normalize → extract → validate]
    app --> money[Money and order domain]
    app --> repo[Dexie repositories]
  end
  repo --> idb[(IndexedDB)]
  ui -.export.-> files[CSV / JSON backup]
```

## 7. Data
```mermaid
erDiagram
  CUSTOMER ||--o{ ORDER : places
  ORDER ||--|{ ORDER_ITEM : contains
  PRODUCT ||--o{ ORDER_ITEM : "sold as"
  ORDER ||--o{ PAYMENT : receives
  ORDER {
    string id PK
    string customer_id FK
    string status
    int total_centavos
    datetime fulfill_at
  }
```
```mermaid
stateDiagram-v2
  [*] --> Draft
  Draft --> Confirmed
  Confirmed --> Preparing
  Preparing --> Ready
  Ready --> Completed
  Confirmed --> Cancelled
  Preparing --> Cancelled
```
Store all money as integer centavos. Outstanding balance = order total − (payments − refunds).

## 12. Skills
| Phase | Skill | Scope | Status | Use it for |
| --- | --- | --- | --- | --- |
| Every phase (ambient) | ponytail | always, ambient | installed | smallest complete change |
| Design routing | ask-emil | when: web-ui | installed | pick the right design skill for each screen |
| UI | emil-design-engineering | when: web-ui | installed | forms, states, touch, final UI review |
| Components | shadcn | when: web-ui | installed | find and theme components |
| Architecture | graphify | always | installed | map modules and data flow once code exists |
| E2E | webapp-testing | when: web-ui and standard | recommended: `npx skills add anthropics/skills@webapp-testing -g` | Playwright journeys |
Rules: load a skill only for its task; at most two non-ambient skills loaded for the current task (routers stop counting after handing off; a specialist replaces the general skill); opt-in only with my approval; if a listed skill is missing, continue and tell me.
When a recurring task has no skill, run `npx skills find <query>`, vet the result, and propose it to me before installing.
In M1, create or merge `AGENTS.md` (`## Skills` with this table and rules) and a `CLAUDE.md` containing `@AGENTS.md`.

## 19. Your first response
1. Executive assessment ... 12. Open questions. Then stop and wait for approval.
````
