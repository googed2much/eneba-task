#!/usr/bin/env bash
set -e

cd /app

# Writable runtime directories.
mkdir -p \
    storage/framework/cache \
    storage/framework/sessions \
    storage/framework/views \
    bootstrap/cache \
    database

# SQLite database file (override DB_DATABASE to point at a persistent disk).
DB_FILE="${DB_DATABASE:-/app/database/database.sqlite}"
if [ "${DB_CONNECTION:-sqlite}" = "sqlite" ]; then
    touch "$DB_FILE"
fi

# Build Laravel caches for production.
php artisan config:cache
php artisan route:cache
php artisan view:cache

# Run migrations + seed baked-in data (idempotent).
php artisan migrate --force
php artisan db:seed --force

# Serve the application on Render's $PORT.
exec php artisan serve --host=0.0.0.0 --port="${PORT:-8000}"
