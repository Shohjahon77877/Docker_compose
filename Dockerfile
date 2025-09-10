FROM node:24-alpine3.21

# Set working directory
WORKDIR /home/node/app

# Copy package files first
COPY package*.json ./

# Install dependencies as root
RUN npm install

# Copy the rest of the app with correct ownership
COPY . .

# Make sure node owns the app folder
RUN npm run build

# Exposing PORT
EXPOSE 3000