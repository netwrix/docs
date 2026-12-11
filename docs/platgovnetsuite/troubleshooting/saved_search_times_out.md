---
title: "Saved Search Times Out"
description: "Fix a Saved Search that times out in NetSuite by scheduling it, emailing the results as a CSV to a recipient, or using the Persist (CSV) link."
sidebar_position: 40
---

# Saved Search Times Out

If your Saved Search times out, there are three things you can do:

1. Create a schedule for the saved search to run in the future.
2. Send the results to a recipient.
3. Use the Persist CSV link.

## Schedule the Saved Search

To schedule the saved search to run:

1. Open the **Email** tab of the saved search.
2. Open the **Schedule** tab and schedule the saved search to run.

    ![saved_search_timeout1](/images/platgovnetsuite/troubleshooting/saved_search_timeout1.webp)

## Send Results

To send the results to a recipient:

1. Go to the **Email** tab of the saved search.
2. Select the **Specific Recipients** tab.
3. Fill out the recipient’s information including:

- **Recipient**: add their name.
- **Check the boxes**: Send emails according to schedule and summarize scheduled emails.

    ![saved_search_timeout2](/images/platgovnetsuite/troubleshooting/saved_search_timeout2.webp)

4. Click **Customize Message** tab.
5. Select **Send as CSV**.

    ![saved_search_timeout3](/images/platgovnetsuite/troubleshooting/saved_search_timeout3.webp)

6. Open **Schedule** tab.
7. Schedule the saved search.
8. The user receives an email with the CSV file.

## Use the Persist CSV link

1. Open **Lists** > **Search** > **Saved Searches**
2. Locate your saved search on the list.
3. Click **Persist (CSV)**.

    ![saved_search_timeout4](/images/platgovnetsuite/troubleshooting/saved_search_timeout4.webp)

The search is executed in the background and the CSV file saved in the NetSuite File Cabinet.
