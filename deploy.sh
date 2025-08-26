#!/bin/bash

echo "🚀 Deploying ToothFair to EKS for testing..."

# Check if eksctl is installed
if ! command -v eksctl &> /dev/null; then
    echo "❌ eksctl not found. Installing..."
    # For Windows, you can download from: https://github.com/weaveworks/eksctl/releases
    echo "Please download eksctl from: https://github.com/weaveworks/eksctl/releases"
    echo "Or run: choco install eksctl (as administrator)"
    exit 1
fi

# Create cluster
echo "🏗️ Creating EKS cluster..."
eksctl create cluster -f k8s/eks-cluster.yaml

# Update kubeconfig
echo "⚙️ Updating kubeconfig..."
aws eks update-kubeconfig --region ap-southeast-1 --name toothfair

# Build Docker image
echo "🐳 Building Docker image..."
docker build -t toothfair-backend:latest .

# Create database secret
echo "📦 Creating database secret..."
kubectl apply -f k8s/db-secret.yaml

# Deploy to Kubernetes (Free Tier Optimized)
echo "🚀 Deploying to Kubernetes (Free Tier Optimized)..."
kubectl apply -f k8s/deployment.yaml

# Wait for deployment
echo "⏳ Waiting for deployment..."
kubectl wait --for=condition=available --timeout=300s deployment/toothfair-backend -n toothfair

# Get service info
echo "🌐 Getting service information..."
kubectl get services -n toothfair

echo "✅ Deployment complete!"
echo "📊 Check status: kubectl get pods -n toothfair"
echo "🌐 Your API will be available at the LoadBalancer endpoint above"
