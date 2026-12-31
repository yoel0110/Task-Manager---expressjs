# syntax=docker/dockerfile:1

ARG NODE_VERSION=24.11.0

FROM node:${NODE_VERSION}-alpine 

ENV NODE_ENV=production \
    APP_NAME='Task Manager' \
    APP_PORT=8080 

 

WORKDIR /usr/src/app

RUN --mount=type=bind,source=package.json,target=package.json \
    --mount=type=bind,source=package-lock.json,target=package-lock.json \
    --mount=type=cache,target=/root/.npm \
    npm ci --omit=dev

USER node

COPY --chown=node:node . .

EXPOSE  8080

ENTRYPOINT ["node", "server.js"]