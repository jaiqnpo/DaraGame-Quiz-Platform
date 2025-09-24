#!/bin/bash

# Set variables for easy configuration
OUTPUT_DIR="../web-apps/dara-app/lib/open-api"
OPENAPI_DIR="../apps/core/swagger-spec.json"

# Clean previous generation
echo "Cleaning previous API client..."
rm -rf "$OUTPUT_DIR"
mkdir -p "$OUTPUT_DIR"

echo "Generating TypeScript services from OpenAPI schema..."

npx @openapitools/openapi-generator-cli generate \
    -i "$OPENAPI_DIR" \
    -g typescript-axios \
    -o "$OUTPUT_DIR" \
    --api-package=api \
    --invoker-package=invoker \
    --model-package=model \
    --skip-validate-spec \
    --additional-properties=basePath=http://localhost:8000,supportsES6=true,enumPropertyNaming=original,fileNaming=kebab-case

# Clean up unnecessary files
echo "Cleaning up generated files..."
rm -rf "$OUTPUT_DIR/.gitignore"
rm -rf "$OUTPUT_DIR/.openapi-generator-ignore"
rm -rf "$OUTPUT_DIR/.openapi-generator"

echo "✅ API client generated successfully at $OUTPUT_DIR"