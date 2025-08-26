#!/bin/bash

# Deploy ToothFair Backend with Database Secrets

echo "🚀 Deploying ToothFair Backend with Database Secrets..."

# Create namespace if it doesn't exist
kubectl create namespace toothfair --dry-run=client -o yaml | kubectl apply -f -

# Create database secret
echo "📦 Creating database secret..."
kubectl apply -f k8s/db-secret.yaml

# Deploy the application
echo "📦 Deploying application..."
kubectl apply -f k8s/deployment.yaml

# Wait for deployment to be ready
echo "⏳ Waiting for deployment to be ready..."
kubectl wait --for=condition=available --timeout=300s deployment/toothfair-backend -n toothfair

# Get service URL
echo "🌐 Getting service URL..."
kubectl get service toothfair-backend-service -n toothfair

echo "✅ Deployment complete!"
echo "📚 API Documentation: http://<service-url>/api/docs"
