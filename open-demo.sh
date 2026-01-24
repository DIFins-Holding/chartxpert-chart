#!/bin/bash

echo "🚀 Opening ChartXpert AI Demo..."
echo ""

FILE_PATH="/home/user/chartxpert-chart/test/demo-live.html"

# Check if file exists
if [ -f "$FILE_PATH" ]; then
    echo "✅ File found: $FILE_PATH"
    echo ""
    echo "📊 Opening in browser..."
    echo ""

    # Print instructions
    echo "=================================="
    echo "If browser doesn't open automatically,"
    echo "please copy and paste this URL:"
    echo ""
    echo "file://$FILE_PATH"
    echo ""
    echo "Or this HTTP URL:"
    echo "http://127.0.0.1:8080/test/demo-live.html"
    echo "=================================="
    echo ""

    # Try to open in browser
    if command -v xdg-open &> /dev/null; then
        xdg-open "$FILE_PATH"
    elif command -v firefox &> /dev/null; then
        firefox "$FILE_PATH"
    elif command -v google-chrome &> /dev/null; then
        google-chrome "$FILE_PATH"
    else
        echo "⚠️ No browser command found"
        echo "Please open the file manually"
    fi
else
    echo "❌ Error: File not found!"
    echo "Expected: $FILE_PATH"
fi
