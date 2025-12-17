# Build stage
FROM node:24-slim as build

WORKDIR /app

RUN apt-get update && apt-get install -y git && rm -rf /var/lib/apt/lists/*
RUN git clone https://github.com/AhmedShaykh/Expense-Tracker-App-With-React.JS.git .
RUN npm install --silent
RUN npm run build

# Production stage
FROM nginx:alpine

# Install wget for healthcheck
RUN apk add --no-cache wget

COPY --from=build /app/build /usr/share/nginx/html

# Create nginx config to listen on port 3000
RUN echo 'server { listen 3000; root /usr/share/nginx/html; index index.html; location / { try_files $uri $uri/ /index.html; } }' > /etc/nginx/conf.d/default.conf

EXPOSE 3000

CMD ["nginx", "-g", "daemon off;"]
