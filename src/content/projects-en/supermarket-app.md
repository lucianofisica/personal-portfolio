---
subtitle: Crowdsourced price tracking
description: An experimental backend that combines local computer vision and geospatial queries to record supermarket prices.
---

## Context and proposal

Prices vary across nearby stores. The proposal is to use consumer-submitted photos of price labels and receipts to support price comparisons and estimate the cost of a shopping trip. The current scope is an experimental backend that can be explored locally through the interactive API documentation or a Bruno collection.

## Architecture

FastAPI exposes the API, RethinkDB stores markets, prices, and carts, and Ollama runs the `llama3.2-vision` multimodal model locally. The OCR service sends images as Base64 and turns the model’s response into structured data. A geospatial index supports searches for markets within a given radius. Docker Compose manages the local services.

## Implemented

- Uploads for label or receipt images and extraction of product, price, unit, brand, and date. The model prompt distinguishes the sale price from the price per kilogram or liter.
- Market registration with coordinates and searches by latitude, longitude, and radius.
- Crowdsourced price submissions, deduplication of identical submissions within 24 hours, and a `trust_score` that records confirmations.
- A demonstration cart that lets users add items and calculate an estimated total.

## Limitations and next steps

OCR, submissions, and the shopping cart still operate as partly separate workflows. Future work includes cross-market comparison, calculating the cart total for each market, price expiration, and using the `trust_score` in responses. Persistent identity, individual carts, authentication, a frontend, reliable automated tests, CI, and a production environment are pending.
