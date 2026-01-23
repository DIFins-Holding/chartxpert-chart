#!/bin/bash

echo "🚀 ChartXpert AI - Quick Start"
echo "================================"
echo ""
echo "📊 Opening Demo in browser..."
echo ""

# Try different browsers
if command -v xdg-open &> /dev/null; then
    xdg-open test/demo.html
elif command -v firefox &> /dev/null; then
    firefox test/demo.html
elif command -v google-chrome &> /dev/null; then
    google-chrome test/demo.html
elif command -v chromium &> /dev/null; then
    chromium test/demo.html
else
    echo "❌ No browser found!"
    echo ""
    echo "Please open this file manually:"
    echo "file://$(pwd)/test/demo.html"
fi

echo ""
echo "✅ Demo should open in your browser"
echo ""
echo "📚 Quick Guide:"
echo "  • Change chart type using the dropdown"
echo "  • Try different themes"
echo "  • Add technical indicators"
echo "  • Use scroll to zoom"
echo "  • Click and drag to pan"
echo ""
echo "🔧 For full testing with built library:"
echo "  npm run serve:standalone"
echo ""
