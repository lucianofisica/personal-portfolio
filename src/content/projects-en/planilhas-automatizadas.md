---
description: Administrative automation that extracts and validates data from payment receipts, prevents duplicate records, and regenerates Excel spreadsheets from SQLite.
---

## Context and objective

Recording payment receipts manually can introduce typos, duplicates, and corrections that are hard to track. The prototype organizes intake, review, and data export. An incoming receipt is evidence awaiting review. Bank credits are still verified separately.

## Architecture

The workflow is **Telegram or local folder → preserve the document → extract and validate → SQLite → Excel**. The bot uses Python’s standard library. SQLite is the source of truth, and the Excel spreadsheet can be regenerated. An export failure leaves stored records intact. Ambiguous cases go to human review.

## Implemented

- PDF intake through an authorized group or a local folder. Documents with selectable text are processed individually. The Telegram caption can supplement extracted fields.
- Extraction of customer, order, date, amount, payment method, and transaction ID. Amounts are stored in cents. Original documents are preserved, and SHA-256 helps detect duplicate files. Deduplication also checks the transaction and Telegram update.
- Customer registration via CLI and CSV import. Pending items can be corrected or dismissed with a record in the audit history. Export refreshes the spreadsheet and treats formulas from user input as text.
- Installation diagnostics, size limits, and failure isolation. Tokens, local configuration, receipts, databases, and actual spreadsheets stay out of version control. Examples use synthetic data.

## Historical validation and next steps

In version 0.2.0, 21 automated tests passed, and the prototype was tested in a private Telegram group, as reported by the maintainer. The prototype still needs to be adapted to the actual spreadsheet and validated in the operational workflow. The next step is a supervised pilot to check fields, formats, errors, and pending items.

OCR, a graphical interface, a Windows installer, automatic updates, and cloud hosting were outside the validated version. Backup, retention, and automated distribution can be evaluated after the pilot.
