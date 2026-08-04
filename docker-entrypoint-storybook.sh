#!/bin/sh
# Поднимает обе dev-витрины в одном контейнере:
# React :6006 (icons.ambt.dev) и Vue :6007 (icons-vue.ambt.dev).
# Если один процесс падает — гасим второй и выходим, чтобы healthcheck/compose
# увидели аварию, а не «частично живой» контейнер.
#
# `pnpm exec` вместо `pnpm storybook`: не триггерит verifyDepsBeforeRun /
# implicit install в анонимный volume node_modules.
set -eu

pnpm exec storybook dev -p 6006 --no-open &
pid_react=$!
pnpm exec storybook dev -c .storybook-vue -p 6007 --no-open &
pid_vue=$!

term() {
  kill "$pid_react" "$pid_vue" 2>/dev/null || true
  wait "$pid_react" "$pid_vue" 2>/dev/null || true
}
trap term EXIT INT TERM

while kill -0 "$pid_react" 2>/dev/null && kill -0 "$pid_vue" 2>/dev/null; do
  sleep 1
done

exit 1
