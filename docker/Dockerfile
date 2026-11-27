FROM node:22-alpine AS builder

WORKDIR /src
RUN corepack enable

ARG MINGYU_REPO=https://github.com/Brhiza/mingyu.git
ARG MINGYU_REF=main
ARG VITE_APP_NAME=时月东方
ARG VITE_APP_ORIGIN=https://sydf.cc
ARG VITE_ASSET_ORIGIN=https://assets.sydf.cc
ARG VITE_DEFAULT_THEME=yue

RUN apk add --no-cache git \
 && git clone --depth 1 --branch "${MINGYU_REF}" "${MINGYU_REPO}" /src/mingyu

WORKDIR /src/mingyu/v2-next
RUN pnpm install --frozen-lockfile \
 && VITE_APP_NAME="${VITE_APP_NAME}" \
    VITE_APP_ORIGIN="${VITE_APP_ORIGIN}" \
    VITE_ASSET_ORIGIN="${VITE_ASSET_ORIGIN}" \
    VITE_DEFAULT_THEME="${VITE_DEFAULT_THEME}" \
    pnpm build \
 && pnpm exec esbuild src/worker.ts --bundle --platform=node --format=esm --outfile=/src/worker.js

FROM node:22-alpine AS runtime

WORKDIR /app/sydf
ENV NODE_ENV=production
ENV PORT=3000

COPY docker/server.mjs ./docker/server.mjs
COPY --from=builder /src/mingyu/v2-next/dist-independent ./web-dist
COPY --from=builder /src/worker.js ./worker-dist/worker.js

RUN mkdir -p /app/sydf/data && chown -R node:node /app/sydf

EXPOSE 3000
USER node
CMD ["node", "docker/server.mjs"]
