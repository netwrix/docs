---
title: "Agent"
description: "Review the Agent properties in Identity Manager, including DisplayName_L1, Identifier, State (Unknown, Online, or Offline), and URI for running agents."
sidebar_position: 10
---

# Agent

Contains all the running agents.

## Properties

| Property                | Details                                                                                |
| ----------------------- | -------------------------------------------------------------------------------------- |
| DisplayName_L1 required | **Type** String **Description** Display name of the agent in language 1 (up to 16).    |
| Identifier required     | **Type** String **Description** Agent Identifier.                                      |
| State default value: 0  | **Type** Int32 **Description** Agent Status ("Unknown"=0, "Online"=1 and "Offline"=2). |
| URI optional            | **Type** String **Description** Agent URI.                                             |
