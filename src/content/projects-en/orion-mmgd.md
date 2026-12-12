---
description: A collaborative data engineering project using local storage and exploratory analysis of ANEEL’s public data on distributed energy generation.
---

## Context and co-authorship

The project started in 2025 while I was taking part in the Data Engineering Study Group at [Laboratório Orion](https://orion.ufal.br/), part of Universidade Federal de Alagoas (UFAL). It applies data engineering to exploring and processing public data on distributed energy generation in Brazil.

Luciano Júnior and Magno Hortêncio co-authored this educational project. The study began with synthetic data and moved to public ANEEL records on distributed micro- and minigeneration, focusing on distributed solar photovoltaics in Brazil. The objective is to make data ingestion, storage, processing, and analysis reproducible.

## Implemented

- A local MinIO environment with Docker Compose and a persistent volume for raw files.
- A Jupyter notebook for renaming columns, identifying and initially handling missing values, counting records, and computing descriptive statistics.
- An initial Bash script to create the `landing-zone` bucket and upload a CSV, plus documentation of the domain and intended architecture. The upload script still needs fixes.

The notebook and storage are the first pieces of the study. The full ANEEL CSV is outside Git, so the complete analysis cannot yet be reproduced from the versioned files alone.

## Limitations and next deliverable

The notebook depends on an external CSV and still needs explicit date and number conversions and a column-by-column assessment of missing values. The project needs a complete dependency list and configuration example, a corrected upload step, and a small validation sample. Automated testing, CI, and end-to-end automation are pending.

The next deliverable is a reproducible workflow **ANEEL data → MinIO → DuckDB or Pandas → data quality report**, preserving source identifiers and providing a smoke test and run instructions. Hive Metastore, Trino or Presto, dbt, Airflow, and visualization tools such as Superset or Metabase may be evaluated after that milestone.
