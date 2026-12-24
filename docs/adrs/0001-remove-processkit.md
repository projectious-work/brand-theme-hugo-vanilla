# 1. Remove processkit

- Status: accepted
- Date: 2026-12-24

## Context

This repository used processkit for its process records and agent skills. It
installed several thousand files under `context/`, about 30 `pk-*` skills,
session hooks, and an MCP gateway. Every agent session had to load the contract,
and most of the files were upstream mirrors that said nothing about this product.

The company standards now define how work is planned, reviewed, and released.
Decisions belong in ADRs, open work in GitHub issues, and history in Git.

## Decision

We remove processkit and run aibox in `harness-only` mode.

- The tag `processkit-final` marks the last state with processkit
  (`bdaa95387202e41b6910f29708d93258883797f0`).
- Records written in this repository move to `archive/processkit/` as plain,
  read-only files. Files identical to the upstream template are not kept.
- Skills, commands, derived agents, hooks, schemas, templates, manifests, and the
  MCP configuration are deleted.
- New architecture decisions are recorded as ADRs in `docs/adrs/`.

## Consequences

- Agents start with a short `AGENTS.md` and no session hooks.
- Entity tools and `pk-*` commands are gone. Records are searched with `grep`.
- Links inside archived records keep their old `context/` paths. The archive
  README explains how to read them.
- Anything not archived can be restored from the tag.
