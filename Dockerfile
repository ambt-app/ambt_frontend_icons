# syntax=docker/dockerfile:1

# Образ существует ровно для одной цели — поднять dev-Storybook пакета сервисом
# `icons-storybook` в docker-compose (профиль `ui`). Больше он ни для чего не нужен:
# в MFE пакет ставится как обычная npm-библиотека из GitHub Packages, а публикует его
# CI (workflow `release.yml` по пушу тега `v*`), не докер. Поэтому здесь нет ни стадии
# сборки библиотеки, ни nginx/prod-стадии.
#
# Два дев-сервера: React (:6006 → icons.ambt.dev) и Vue (:6007 → icons-vue.ambt.dev).
# Build-контекст — каталог самого пакета (./frontend/ambt_icons).

FROM node:22-alpine AS dev
WORKDIR /app
ENV PNPM_HOME=/pnpm CI=true
ENV PATH=$PNPM_HOME:$PATH
# pnpm 11 иначе перед каждым `pnpm run` делает implicit install в анонимный
# volume node_modules и падает (sqlite / lefthook). Как в AGENTS.md для cloud VM.
RUN mkdir -p /root/.config/pnpm \
  && printf 'verifyDepsBeforeRun: false\n' > /root/.config/pnpm/config.yaml
# Только манифесты: слой с зависимостями остаётся в кеше при правках исходников.
# Сами исходники приезжают bind-mount'ом на /app, а node_modules из образа
# сохраняет анонимный том (см. docker-compose.yml).
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml .npmrc ./
# Версия pnpm зафиксирована полем packageManager в package.json.
# --ignore-scripts: lefthook prepare требует git, которого нет в alpine-образе node;
# хуки нужны локальным checkout'ам, а не рантайму контейнера.
RUN corepack enable pnpm && corepack install && pnpm install --frozen-lockfile --ignore-scripts
COPY docker-entrypoint-storybook.sh /docker-entrypoint-storybook.sh
RUN chmod +x /docker-entrypoint-storybook.sh
EXPOSE 6006 6007
CMD ["/docker-entrypoint-storybook.sh"]
