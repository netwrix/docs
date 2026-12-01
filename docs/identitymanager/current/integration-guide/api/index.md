---
title: "API"
description: "Learn how to use the Identity Manager REST API exposed by the agent and server, and explore and test it on the Swagger UI page from OpenAPI definition files."
sidebar_position: 170
---

# API

Agent and server expose a REST API.

## OpenAPI Definition

This feature is optional and must be activated by the Swagger settings section. See the [Application Settings](../../integration-guide/network-configuration/server-configuration/general-purpose) topic for additional information.

The page `[Usercube application's URL]/swagger` can be used to explore and test the API.

This page is built by the [Swagger UI tool](https://swagger.io/tools/swagger-ui/) from the Identity Manager [OpenAPI](https://swagger.io/specification/) definition.

![Usercube server swagger page](/images/identitymanager/swagger.webp)

A function can have several versions. This is why the API description is split into several OpenAPI definition files.

Each definition file is accessible in JSON format on URL `[Usercube application's URL]/swagger/{version}/swagger.json`.

The Swagger UI page is accessible anonymously but each call from this page to the API must have an authenticated context. To do so, you only need to be logged to the application from the same browser instance (Authentication is carried by a cookie).

