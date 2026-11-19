# ---- Build stage ----
FROM node:22-alpine AS build
WORKDIR /app

# Install dependencies (cached unless lockfile/manifest changes)
COPY package.json package-lock.json* ./
RUN npm install

# Build the static site
COPY . .
RUN npm run build

# ---- Runtime stage ----
FROM nginx:1.30.7-alpine AS runtime
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
