import requests
from datetime import datetime, timedelta
from config import Config
import time

def get_coordinates(city):
    """Get latitude and longitude for a city"""
    url = f"{Config.NOMINATIM_BASE_URL}/search"
    params = {
        'q': city,
        'format': 'json',
        'limit': 1
    }
    headers = {
        'User-Agent': 'OSHTRIP/1.0'
    }
    
    try:
        response = requests.get(url, params=params, headers=headers, timeout=10)
        time.sleep(1)  # Rate limiting
        if response.status_code == 200 and response.json():
            data = response.json()[0]
            return float(data['lat']), float(data['lon'])
    except Exception as e:
        print(f"Geocoding error: {e}")
    
    # Fallback coordinates for common cities
    fallback_coords = {
        'paris': (48.8566, 2.3522),
        'london': (51.5074, -0.1278),
        'new york': (40.7128, -74.0060),
        'tokyo': (35.6762, 139.6503),
        'mumbai': (19.0760, 72.8777)
    }
    
    city_lower = city.lower()
    if city_lower in fallback_coords:
        return fallback_coords[city_lower]
    
    return None, None

def get_weather_forecast(lat, lon, days=5):
    """Get weather forecast using Open-Meteo"""
    url = f"{Config.OPEN_METEO_BASE_URL}/forecast"
    params = {
        'latitude': lat,
        'longitude': lon,
        'daily': 'temperature_2m_max,temperature_2m_min,weathercode',
        'forecast_days': days,
        'timezone': 'auto'
    }
    try:
        response = requests.get(url, params=params, timeout=10)
        return response.json() if response.status_code == 200 else None
    except:
        return None

def get_places_nearby(lat, lon, category="tourist_attraction"):
    """Get places using Foursquare API"""
    url = f"{Config.FOURSQUARE_BASE_URL}/search"
    headers = {
        'Authorization': Config.FOURSQUARE_API_KEY,
        'accept': 'application/json'
    }
    params = {
        'll': f"{lat},{lon}",
        'categories': category,
        'limit': 10
    }
    try:
        response = requests.get(url, headers=headers, params=params, timeout=10)
        return response.json() if response.status_code == 200 else None
    except:
        return None

def format_weather_code(code):
    """Convert weather code to description"""
    weather_codes = {
        0: "Clear sky", 1: "Mainly clear", 2: "Partly cloudy", 
        3: "Overcast", 45: "Fog", 48: "Depositing rime fog",
        51: "Light drizzle", 53: "Moderate drizzle", 55: "Dense drizzle",
        61: "Slight rain", 63: "Moderate rain", 65: "Heavy rain"
    }
    return weather_codes.get(code, "Unknown weather")
