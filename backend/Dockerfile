# syntax=docker/dockerfile:1.7

FROM node:18-alpine AS base
WORKDIR /app

RUN apk add --no-cache curl

COPY package*.json ./
RUN npm ci --omit=dev

COPY src ./src
COPY scripts ./scripts

ENV NODE_ENV=production

EXPOSE 4000

CMD ["node", "src/index.js"]
