# syntax=docker/dockerfile:1

############################################
# Production image for Laravel + Inertia (React) on Render.
# PHP 8.5, Composer, Node, Vite build, SQLite.
############################################
FROM php:8.5-cli

# System packages + PHP extensions required by Laravel and SQLite.
RUN apt-get update \
    && apt-get install -y --no-install-recommends \
        bash \
        git \
        libicu-dev \
        libzip-dev \
        libsqlite3-dev \
        zlib1g-dev \
    && docker-php-ext-install -j"$(nproc)" \
        bcmath \
        intl \
        zip \
    && apt-get clean \
    && rm -rf /var/lib/apt/lists/*

# Composer for installing PHP dependencies.
COPY --from=composer:2 /usr/bin/composer /usr/bin/composer

WORKDIR /app

# Install application source.
COPY . .

# Production PHP dependencies (no dev).
RUN composer install \
        --no-dev \
        --no-interaction \
        --no-progress \
        --prefer-dist \
        --optimize-autoloader

# Storage + cache directories; link public storage.
RUN mkdir -p \
        storage/framework/cache \
        storage/framework/sessions \
        storage/framework/views \
        storage/logs \
        bootstrap/cache

COPY --from=node:22-bookworm-slim /usr/local/bin/node /usr/local/bin/node
COPY --from=node:22-bookworm-slim /usr/local/lib/node_modules /usr/local/lib/node_modules
RUN ln -s /usr/local/lib/node_modules/npm/bin/npm-cli.js /usr/local/bin/npm \
    && ln -s /usr/local/lib/node_modules/npm/bin/npx-cli.js /usr/local/bin/npx

# Build frontend assets. Wayfinder needs PHP + artisan + vendor present.
RUN npm ci \
    && php artisan wayfinder:generate --no-interaction \
    && npm run build

RUN php artisan storage:link || true

# Entrypoint prepares the DB + caches and starts the server.
COPY docker/docker-entrypoint.sh /usr/local/bin/docker-entrypoint.sh
RUN chmod +x /usr/local/bin/docker-entrypoint.sh

# Render provides $PORT; default to 8000.
ENV PORT=8000
EXPOSE 8000

ENTRYPOINT ["docker-entrypoint.sh"]
