#!/bin/bash
set -euo pipefail

DB_URL="postgresql://postgres:postgres@127.0.0.1:5432/dg"
OUTPUT="init/dg_ddl.sql"

# Dump schema only
pg_dump --file=$OUTPUT --dbname=$DB_URL --schema-only -n public

# Patch CREATE SCHEMA line to be idempotent + add pgcrypto extension
if [[ "$OSTYPE" == "darwin"* ]]; then
  sed -i '' 's/CREATE SCHEMA public;/CREATE SCHEMA if not exists public;\nCREATE EXTENSION if not exists pgcrypto SCHEMA public;/g' $OUTPUT
else
  sed -i 's/CREATE SCHEMA public;/CREATE SCHEMA if not exists public;\nCREATE EXTENSION if not exists pgcrypto SCHEMA public;/g' $OUTPUT
fi