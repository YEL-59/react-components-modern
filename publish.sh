#!/bin/bash

echo "🚀 Publishing React Components Library to NPM"
echo "=============================================="

# Check if user is logged into NPM
echo "📝 Checking NPM login status..."
if ! npm whoami > /dev/null 2>&1; then
    echo "❌ You're not logged into NPM. Please run 'npm login' first."
    exit 1
fi

echo "✅ NPM login verified: $(npm whoami)"

# Build the package
echo "🔨 Building the package..."
if ! npm run build; then
    echo "❌ Build failed. Please fix the errors and try again."
    exit 1
fi

echo "✅ Build successful!"

# Show what will be published
echo "📦 Files that will be published:"
npm pack --dry-run

# Ask for confirmation
read -p "🤔 Do you want to publish this package to NPM? (y/N): " -n 1 -r
echo
if [[ ! $REPLY =~ ^[Yy]$ ]]; then
    echo "❌ Publishing cancelled."
    exit 1
fi

# Publish to NPM
echo "🚀 Publishing to NPM..."
if npm publish --access public; then
    echo "🎉 Package published successfully!"
    echo "📦 Your package is now available at: https://www.npmjs.com/package/$(npm pkg get name | tr -d '\"')"
    echo ""
    echo "📝 Next steps:"
    echo "1. Create a GitHub release"
    echo "2. Share your package on social media"
    echo "3. Update your README with installation instructions"
else
    echo "❌ Publishing failed. Check the error messages above."
    exit 1
fi
