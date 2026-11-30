# syntax=docker/dockerfile:1

############################################
# Production image for Laravel + Inertia (React) on Render.
# PHP 8.5, Composer, Node, Vite build, SQLite.
############################################
FROM php:8.5-cli-alpine

# System packages + PHP extensions required by Laravel and SQLite.
RUN apk add --no-cache \
        bash \
        git \
        nodejs \
        npm \
        icu-libs \
        libzip \
        sqlite-libs \
        libpq \
    && apk add --no-cache --virtual .build-deps \
        $PHPIZE_DEPS \
        icu-dev \
        libzip-dev \
        sqlite-dev \
        postgresql-dev \
    && docker-php-ext-install -j"$(nproc)" \
        pdo_sqlite \
        sqlite3 \
        pdo_pgsql \
        pgsql \
        bcmath \
        intl \
        zip \
        opcache \
    && apk del .build-deps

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

# Build frontend assets. Wayfinder needs PHP + artisan + vendor present.
RUN npm ci \
    && php artisan wayfinder:generate --no-interaction \
    && npm run build

# Storage + cache directories; link public storage.
RUN mkdir -p \
        storage/framework/cache \
        storage/framework/sessions \
        storage/framework/views \
        bootstrap/cache \
    && php artisan storage:link || true

# Entrypoint prepares the DB + caches and starts the server.
COPY docker/docker-entrypoint.sh /usr/local/bin/docker-entrypoint.sh
RUN chmod +x /usr/local/bin/docker-entrypoint.sh

# Render provides $PORT; default to 8000.
ENV PORT=8000
EXPOSE 8000

ENTRYPOINT ["docker-entrypoint.sh"]
