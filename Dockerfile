# Use Node.js 24 as the base image
FROM node:24

# Set the required working directory
WORKDIR /akintokun_oluwadamilola_final_site

# Disable Husky hooks inside Docker
ENV HUSKY=0

# Copy dependency files
COPY package*.json ./

# Install project dependencies
RUN npm ci

# Copy the application files
COPY . .

# Create an optimized production build
RUN npm run build

# Install a static production server
RUN npm install -g serve@14

# Expose the required application port
EXPOSE 5575

# Serve the production application
CMD ["serve", "-s", "build", "-l", "5575"]