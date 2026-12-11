---
title: "Antivirus Exclusions"
description: "Review the recommended antivirus exclusions for Access Analyzer, including the console server, target hosts, proxy servers, and Access Information Center files."
sidebar_position: 10
---

# Antivirus Exclusions

Your antivirus suite can slow down or even prevent correct operation. The following items are
recommended exclusions for your antivirus solution.

## Access Analyzer Console Server

These files are located within the Access Analyzer installation directory:
`…\STEALTHbits\StealthAUDIT\`

- StealthAUDIT.exe
- StealthAUDITStart.exe
- Web\WebServer.exe
- VaultService.exe

These files are located within the following directory: `…\STEALTHbits\StealthAUDIT\FSAA\`

- FSAAAppletServer.exe
- FSAAScanHost.exe
- FSAATagHelper.exe

This file is located within the following directory: `…\STEALTHbits\StealthAUDIT\SensitiveData\`

- SDDScanHost.exe

This file is located within the following directory: `…\STEALTHbits\StealthAUDIT\DC\`

- UpdateFSAAService.exe

## Target Hosts

These files are located within the following directory:` …\STEALTHbits\StealthAUDIT\`

- StealthAUDIT.exe
- FSAA\FSAAAppletServer.exe

## File System Proxy Server

This file is located within the following directory: `…\STEALTHbits\StealthAUDIT\FSAA\`

- FSAAAppletServer.exe

## SharePoint Agent Server

This file is located within the following directory: `...\Program Files\STEALTHbits\StealthAUDIT\SPAA\`

- Stealthbits.StealthAUDIT.Agent.Service.exe

## Access Information Center

This file is located within the following directory: `…\STEALTHbits\Access Information Center\`

- AccessInformationCenter.Service.exe

## Activity Monitor

This file is located within the following directory on the console server:
`…\STEALTHbits\File Monitoring\`

- Configuration.exe

## Activity Agent Server

These files are located within the following directory: `…\STEALTHbits\StealthAUDIT\FSAC\`

- CelerraServerSvc.exe
- ConfigurationAgent.exe
- FPolicyServerSvc.exe
- FSACLoggingSvc.exe
- HitachiService.exe
- IsilonAudit.exe
- MonitorService.exe
- SBTService.exe
