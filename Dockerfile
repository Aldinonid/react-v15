# Gunakan base image Node
FROM node:22-alpine

# Set working directory
WORKDIR /app

# Copy package.json & package-lock.json dulu (agar cache build efektif)
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy seluruh source code
COPY . .

# Expose port dev server
EXPOSE 9000

# Jalankan dev server
CMD ["npm", "start"]

