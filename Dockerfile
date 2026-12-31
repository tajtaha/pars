# Container image for free API hosting (for example Hugging Face Spaces, port 7860).
# It builds the static site and serves it together with the Python + SQLite API.
FROM node:22-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund
COPY . .
RUN npm run build

FROM python:3.12-slim
WORKDIR /app
ENV TRUST_PROXY=1 \
    HOST=0.0.0.0 \
    PORT=7860
COPY --from=build /app/dist ./dist
COPY server ./server
EXPOSE 7860
CMD ["python", "server/run.py", "--host", "0.0.0.0", "--port", "7860"]
