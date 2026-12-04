# IT Support Request Auto-Reply

A small business-automation project built with **Google Forms, Google Sheets and Google Apps Script**. When someone submits an IT support request, the response is logged automatically and the requester receives a confirmation email with a tip based on their issue type.

## Problem
Support requests came in with no confirmation to the user and no organized log for the team. Replying manually to each one is repetitive and easy to forget.

## Solution
1. A user fills in the **Google Form** (email, full name, issue type, description).
2. The response is logged automatically in a linked **Google Sheet**.
3. An **Apps Script installable trigger** (`On form submit`) runs `onFormSubmit()`, which sends an automated confirmation email using `MailApp`.
4. The email content changes depending on the selected issue type.

## Tools used
- Google Forms
- Google Sheets
- Google Apps Script (JavaScript, `MailApp`, installable triggers)

## Issue types handled
Password / Account Access · Email Issue · Software Installation · Hardware Problem · Printer / Scanner · Other (default message)

## Setup
1. Create a Google Form with: **Full Name** (short answer), **Issue Type** (dropdown), **Descriptions** (paragraph). Turn on **Collect email addresses**.
2. In **Responses**, click **Link to Sheets** to create the response sheet.
3. In the Sheet, open **Extensions > Apps Script** and paste the contents of [`Code.gs`](Code.gs).
4. Open **Triggers** (clock icon) > **Add Trigger**: function `onFormSubmit`, event source **From spreadsheet**, event type **On form submit**.
5. Authorize the script, making sure **Send email as you** is ticked.
6. Submit a test response and check your inbox.

> Column headers in the Sheet (`Email Address`, `Full Name`, `Issue Type`) must match the names used in the script.

## Screenshots

| Form | Test response |
|---|---|
| ![Form](screenshots/1-form.png) | ![Response](screenshots/2-response.png) |

| Apps Script code | Trigger |
|---|---|
| ![Code](screenshots/3-code.png) | ![Trigger](screenshots/4-trigger.png) |

| Confirmation email received | Successful execution |
|---|---|
| ![Email](screenshots/5-email.png) | ![Executions](screenshots/6-executions.png) |

**Response logged automatically in the linked Sheet**

![Sheet](screenshots/7-sheet.png)

## What I learned
- Setting up **installable triggers** and granting the right authorization scopes (including permission to send email).
- **Debugging** a `TypeError` in the Executions log: the first run failed because the script could not read a field from the form data. I made the script more robust by normalizing header names before looking them up.
- Testing end to end: form submission, Sheet logging and email delivery.

## Possible improvements
- Add a "Status" column and a notification email to an admin or support team.
- Assign tickets automatically based on issue type.
- Build the same workflow in Microsoft Power Automate with Microsoft Forms.
