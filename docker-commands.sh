#!/bin/bash

# Docker commands for P11D Digital Service

echo "=== P11D Digital Service Docker Commands ==="
echo ""

echo "1. Build the Docker image:"
echo "   docker build -t p11d-digital-service ."
echo ""

echo "2. Run the container (production):"
echo "   docker run -p 3000:3000 p11d-digital-service"
echo ""

echo "3. Run with Docker Compose (production):"
echo "   docker-compose up"
echo ""

echo "4. Run with Docker Compose (development with hot reload):"
echo "   docker-compose --profile dev up p11d-service-dev"
echo ""

echo "5. Stop and remove containers:"
echo "   docker-compose down"
echo ""

echo "6. View logs:"
echo "   docker-compose logs -f"
echo ""

echo "7. Rebuild image:"
echo "   docker-compose build"
echo ""

echo "=== Quick Start ==="
echo "Run this command to start the service:"
echo "docker-compose up"
echo ""
echo "Then visit: http://localhost:3000"