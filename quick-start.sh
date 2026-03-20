#!/bin/bash
################################################################################
# Battery & Renewables Tracker - Quick Start
# Opens the dashboard and optionally runs a fresh data scan
################################################################################

TRACKER_DIR="/Users/ty/.openclaw/workspace/battery-renewables-tracker"
SCAN_SCRIPT="/Users/ty/.openclaw/workspace/scripts/battery-renewables-scan-enhanced.js"

echo "🔋 Battery & Renewable Energy Tracker"
echo "====================================="
echo ""

# Check if user wants to refresh data first
read -p "🔄 Run fresh data scan before opening? (y/N): " -n 1 -r
echo ""

if [[ $REPLY =~ ^[Yy]$ ]]; then
    echo "📊 Running market scan..."
    echo ""
    "$SCAN_SCRIPT"
    echo ""
fi

echo "🌐 Opening dashboard in browser..."
open "$TRACKER_DIR/index.html"

echo ""
echo "✅ Dashboard opened!"
echo ""
echo "📌 Quick commands:"
echo "   Refresh data:  $SCAN_SCRIPT"
echo "   Fetch stocks:  $TRACKER_DIR/fetch-data.js"
echo "   View README:   cat $TRACKER_DIR/README.md"
echo ""
echo "💡 Tip: Set up cron jobs for automatic updates!"
echo "   See README.md for instructions."
echo ""
