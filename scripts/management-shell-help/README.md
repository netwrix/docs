# Management Shell help

The Directory Manager Management Shell help is written once, as the cmdlet pages under `docs/directorymanager/<version>/managementshell/`. Those pages are the docs site pages, and they're also the source of `Get-Help`. These scripts turn them into `Imanami.GroupID.Management.dll-Help.xml`, the file that PowerShell reads from beside the module DLL.

Don't edit the XML by hand. The next build of the file replaces your change.

## When to regenerate

Regenerate the file when you change a cmdlet page.

When a developer adds, removes, or renames a cmdlet or parameter, update the page first. The product's help test, in the Directory Manager source code, fails until the names in the help file match the module. It compares names only, so check descriptions, examples, and defaults yourself.

## What you need

| Step | Needs |
|---|---|
| 1 and 3 | Node.js 22 or later. The scripts need no packages |
| 2 | PowerShell 7.4 or later with `Microsoft.PowerShell.PlatyPS` **1.0.3** |
| 4 | Windows, a build of the module, and a PowerShell version that can load it. For 11.2, which targets .NET 10, use PowerShell 7.6 or later |

The scripts correct specific behavior of PlatyPS 1.0.3. If you move to another version, rerun every step and compare the new file with the old one.

```powershell
Install-PSResource Microsoft.PowerShell.PlatyPS -Version 1.0.3
```

## Build the help file

Run these from the repository root. The example builds the 11.2 help. First create an empty working folder outside the repository.

In PowerShell:

```powershell
$work = (New-Item -ItemType Directory (Join-Path ([IO.Path]::GetTempPath()) ([IO.Path]::GetRandomFileName()))).FullName
```

In bash or zsh:

```bash
work=$(mktemp -d)
```

The commands in steps 1 through 4 then work in either shell. Run all four steps, in order. If a step fails, stop and fix the cause: a file from an earlier run might still be in the folder. After you change a page, start again at step 1 with a new working folder.

1. Copy the cmdlet pages into a staging folder. This step turns page links into full URLs. The folder must be new or empty.

   ```text
   node scripts/management-shell-help/stage.mjs --docs docs/directorymanager/11.2/managementshell --out "$work/staged"
   ```

2. Import the pages with PlatyPS and export the XML.

   ```text
   pwsh scripts/management-shell-help/export.ps1 -Pages "$work/staged" -Out "$work/raw.xml"
   ```

   If this computer doesn't have PlatyPS, copy the staging folder and `export.ps1` to one that does. Run `export.ps1` there with the paths of those copies, and then copy `raw.xml` back to `$work`.

3. Clean the exported XML and add parameter defaults. This step stops with an error if the result doesn't match the pages.

   ```text
   node scripts/management-shell-help/finalize.mjs --raw "$work/raw.xml" --docs docs/directorymanager/11.2/managementshell --out "$work/Imanami.GroupID.Management.dll-Help.xml"
   ```

4. Check what `Get-Help` shows. Don't skip this step. Replace `BUILD_FOLDER` with the folder that contains the built `Imanami.GroupID.Management.dll`. The script works on a temporary copy, so it doesn't change that folder.

   ```text
   pwsh scripts/management-shell-help/check-help.ps1 -ModuleFolder "BUILD_FOLDER" -HelpFile "$work/Imanami.GroupID.Management.dll-Help.xml"
   ```

   If this computer can't load the module, copy `check-help.ps1`, the new help file, and the build folder to a Windows computer that can. Run the script there with the paths of those copies.

5. In the Directory Manager source code, replace the product's help file, `Imanami.GroupID.Management.dll-Help.xml`, with the new file. In the commit message or pull request, name the docs commit or pull request you built it from, and run the tests.

## What step 3 fixes

PlatyPS 1.0.3 output needs these corrections:

- Examples: moves the code and the explanation to the elements that `Get-Help` reads.
- Backticks: removes inline code marks, and keeps the ones in type names such as ``Nullable`1``.
- Command names that end in an underscore: restores the underscore.
- Parameter defaults: copies `DefaultValue` from each page's parameter YAML.

## Rules for cmdlet pages

- A page is a cmdlet page when its frontmatter has `external help file: Imanami.GroupID.Management.dll-Help.xml`. Its `title` is the cmdlet name, and its `HelpUri` is the page's published URL.
- Keep the PlatyPS headings and their order, from `SYNOPSIS` through `RELATED LINKS`. Don't add other second-level headings.
- Don't add an "Online Version" link. PlatyPS adds it from `HelpUri`.
- Write links as full `https://` URLs or as site paths that start with `/docs/` and end in `.md`.
- Put the code of every example in a ``` fence.
- Set `DefaultValue` only when the code uses that value. Leave it as `''` otherwise.
- Cmdlet names, parameter names, accepted values, and quoted product messages must match the product exactly. Check them after any automated style change.
- `Get-Help` shows text as plain text, so keep formatting simple. Don't use tables, admonitions, or HTML.

## Test the scripts

```powershell
node --test scripts/management-shell-help/help.test.mjs
```
