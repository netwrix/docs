---
title: "Standard Field Impact Analysis"
description: "Run the Standard Field Impact Analysis tool in Strongpoint to find customizations that use a standard field, filtered by customization type and script ID."
sidebar_position: 20
---

# Standard Field Impact Analysis

You can manually run an impact analysis from the Tools menu. Impact analysis runs automatically from
a Change Request. Results can be viewed on the **Impact Analysis** tab on the Change Request.

To manually run the standard field impact analysis tool:

1. Open **Strongpoint** > **Tools** > **Standard Field Impact Analysis
   ![tools_menu](/images/platgovnetsuite/tools/tools_menu.webp)**
2. On the **Impact Analysis Fields** screen, fill out the following:
   ![impactanalysisfieldstool-2](/images/platgovnetsuite/tools/impactanalysisfieldstool-2.webp)
    - **Customization Type**: Leave this field blank to pull all customizations using the given
      standard field or select a particular customization type to pull only customizations of that
      type for a given standard field.
    - **Standard Field Script ID**: Enter the Standard Field Script ID to find results.
3. Click **Run**.
4. Customizations using standard fields are listed in the results.
   ![impactanalysisresults](/images/platgovnetsuite/tools/impactanalysisresults.webp)
