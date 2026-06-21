# Build stage
FROM node:20-alpine as builder

WORKDIR /build

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm ci

ARG REACT_APP_API_BASE_URL=http://localhost:8080/api
ENV REACT_APP_API_BASE_URL=${REACT_APP_API_BASE_URL}

# Copy source
COPY . .

# Build application
RUN npm run build

# Runtime stage
FROM node:20-alpine

WORKDIR /app

# Install serve to run production build
RUN npm install -g serve

# Copy built application from builder
COPY --from=builder /build/build ./build

# Expose port
EXPOSE 3000

# Run application
CMD ["sh", "-c", "serve -s build -l ${PORT:-3000}"]
