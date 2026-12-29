# Threat model: <feature>

Date:
People:
Design document:

## What are we working on?

```mermaid
flowchart LR
  user([User])
  subgraph boundary [Trust boundary: our servers]
    service[Service]
    store[(Data store)]
  end
  user -->|request| service
  service -->|read and write| store
```

Data we have to protect:

## What can go wrong, and what are we going to do about it?

Response is one of: eliminate, mitigate, transfer, accept.

| Id | Threat | Where in the drawing | Evidence | Response | Action or reason | Owner | Test |
|---|---|---|---|---|---|---|---|
| T1 | | | | | | | |

## Did we do a good enough job?

- [ ] The drawing matches what is built or planned.
- [ ] Every threat has a response.
- [ ] Every mitigation can be tested.
- [ ] Every accepted risk names who accepted it.

Open this model again when:
