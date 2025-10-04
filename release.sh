#!/bin/bash

# Simple Release Script for ProServe Template
# Usage: ./release.sh v1.2.0 "Add authentication system"

set -e

VERSION=$1
MESSAGE=$2

if [ -z "$VERSION" ] || [ -z "$MESSAGE" ]; then
    echo "❌ Usage: ./release.sh v1.2.0 'Add authentication system'"
    echo ""
    echo "Examples:"
    echo "  ./release.sh v1.0.0 'Initial stable release'"
    echo "  ./release.sh v1.1.0 'Add new components'"  
    echo "  ./release.sh v1.0.1 'Fix layout bug'"
    exit 1
fi

# Validate version format
if [[ ! $VERSION =~ ^v[0-9]+\.[0-9]+\.[0-9]+$ ]]; then
    echo "❌ Invalid version format. Use: v1.2.3"
    exit 1
fi

echo "🚀 Creating release $VERSION"
echo "📝 Message: $MESSAGE"
echo ""

# Check if we're on main branch
CURRENT_BRANCH=$(git branch --show-current)
if [ "$CURRENT_BRANCH" != "main" ]; then
    echo "⚠️  Warning: You're on branch '$CURRENT_BRANCH', not 'main'"
    read -p "Continue anyway? (y/N): " -n 1 -r
    echo
    if [[ ! $REPLY =~ ^[Yy]$ ]]; then
        echo "❌ Cancelled"
        exit 1
    fi
fi

# Check if tag already exists
if git rev-parse "$VERSION" >/dev/null 2>&1; then
    echo "❌ Tag $VERSION already exists"
    exit 1
fi

# Check for uncommitted changes
if [ -n "$(git status --porcelain)" ]; then
    echo "❌ You have uncommitted changes. Please commit or stash them first."
    git status --short
    exit 1
fi

# Create annotated tag
echo "🏷️  Creating tag $VERSION"
git tag -a $VERSION -m "Release $VERSION: $MESSAGE"

# Push to remote
echo "📤 Pushing to origin"
git push origin main
git push origin $VERSION

echo ""
echo "✅ Release $VERSION created successfully!"
echo ""
echo "🔗 Next steps:"
echo "   1. Go to: https://github.com/Use-Promptly/proserve-tempate/releases/new?tag=$VERSION"
echo "   2. Add detailed release notes"
echo "   3. Publish the release"
echo ""
echo "📋 Your SaaS can now use:"
echo "   git clone --branch $VERSION --depth 1 https://oauth2:TOKEN@github.com/Use-Promptly/proserve-tempate.git"