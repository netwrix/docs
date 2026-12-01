---
title: "Agent"
description: "Look up the Agent entity in Identity Manager, which holds all running agents, with properties such as DisplayName_L1, Identifier, State, and URI."
sidebar_position: 1
---

Contains all the running agents.

## Properties

|Property|Details|
|---|---|
| DisplayName_L1 required | **Type:** String **Description:** Display name of the agent in language 1 (up to 16). |
| Identifier required | **Type:** String **Description:** Agent Identifier. |
| State <span class="optionalAttribute">default value: 0</span> | **Type:** Int32 **Description:** Agent Status ("Unknown"=0, "Online"=1 and "Offline"=2). |
| URI optional | **Type:** String **Description:** Agent URI. |
