# Google Maps API Setup Guide

## How to Get Your Google Maps API Key

1. **Go to Google Cloud Console**
   - Visit: https://console.cloud.google.com/

2. **Create a New Project** (or select existing)
   - Click on the project dropdown at the top
   - Click "New Project"
   - Give it a name like "Weather App"
   - Click "Create"

3. **Enable Google Maps JavaScript API**
   - Go to "APIs & Services" > "Library"
   - Search for "Maps JavaScript API"
   - Click on it and press "Enable"

4. **Create API Credentials**
   - Go to "APIs & Services" > "Credentials"
   - Click "Create Credentials" > "API Key"
   - Copy your API key

5. **Restrict Your API Key** (Recommended for security)
   - Click on your API key to edit it
   - Under "Application restrictions", select "HTTP referrers"
   - Add: `http://localhost:5173/*` and your production domain
   - Under "API restrictions", select "Restrict key"
   - Choose "Maps JavaScript API"
   - Click "Save"

6. **Add API Key to Your App**
   - Open `src/components/WeatherMap.jsx`
   - Replace the placeholder API key on line 10:
   ```javascript
   const GOOGLE_MAPS_API_KEY = 'YOUR_ACTUAL_API_KEY_HERE';
   ```

## Alternative: Use OpenStreetMap (Free, No API Key Required)

If you prefer not to use Google Maps, I can create a version using Leaflet with OpenStreetMap which is completely free and requires no API key.

Let me know which option you prefer!
