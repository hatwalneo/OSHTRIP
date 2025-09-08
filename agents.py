import ollama
from config import Config
from utils import get_coordinates, get_weather_forecast, get_places_nearby, format_weather_code
import json
from datetime import datetime, timedelta

class TravelAgent:
    def __init__(self):
        # Use Ollama instead of OpenAI
        self.model = "llama3.2"  # Free local model
    
    def gather_data(self, destination, start_date, end_date):
        """Gather all required data from APIs"""
        lat, lon = get_coordinates(destination)
        if not lat or not lon:
            return None
        
        weather_data = get_weather_forecast(lat, lon)
        attractions = get_places_nearby(lat, lon, "tourist_attraction")
        restaurants = get_places_nearby(lat, lon, "restaurant")
        
        return {
            'coordinates': (lat, lon),
            'weather': weather_data,
            'attractions': attractions,
            'restaurants': restaurants
        }
    
    def create_simple_itinerary(self, destination, start_date, end_date, budget, travelers, preferences):
        """Create a simple but functional itinerary without LLM"""
        from datetime import datetime, timedelta
        
        start = datetime.strptime(start_date, "%Y-%m-%d")
        end = datetime.strptime(end_date, "%Y-%m-%d")
        days = (end - start).days + 1
        
        daily_budget = budget // days
        
        # Simple template-based itinerary
        activities_by_preference = {
            'Culture': ['Visit Museums', 'Historical Sites Tour', 'Art Galleries'],
            'Food': ['Local Restaurant Tour', 'Street Food Walk', 'Cooking Class'],
            'Adventure': ['City Walking Tour', 'Outdoor Activities', 'Adventure Sports'],
            'Nature': ['Parks Visit', 'Gardens Tour', 'Nature Walk'],
            'Relaxation': ['Spa Day', 'Cafe Hopping', 'Leisure Walk'],
            'Nightlife': ['Evening Entertainment', 'Local Bars', 'Night Market']
        }
        
        itinerary = {
            "days": [],
            "total_cost": budget,
            "budget_breakdown": {
                "accommodation": int(budget * 0.4),
                "food": int(budget * 0.3),
                "activities": int(budget * 0.2),
                "transport": int(budget * 0.1)
            }
        }
        
        for day_num in range(days):
            current_date = start + timedelta(days=day_num)
            
            # Select activities based on preferences
            day_activities = []
            activity_cost = daily_budget // 3
            
            times = ["Morning (9:00-12:00)", "Afternoon (1:00-5:00)", "Evening (6:00-9:00)"]
            
            for i, time_slot in enumerate(times):
                if preferences and len(preferences) > 0:
                    pref = preferences[i % len(preferences)]
                    available_activities = activities_by_preference.get(pref, ['Sightseeing'])
                    activity = available_activities[i % len(available_activities)]
                else:
                    activity = f"Explore {destination}"
                
                day_activities.append({
                    "time": time_slot,
                    "activity": f"{activity} in {destination}",
                    "cost": activity_cost,
                    "description": f"Enjoy {activity.lower()} based on your preferences"
                })
            
            itinerary["days"].append({
                "day": day_num + 1,
                "date": current_date.strftime("%Y-%m-%d"),
                "weather": "Check local forecast",
                "activities": day_activities,
                "total_day_cost": daily_budget
            })
        
        return itinerary
    
    def generate_itinerary(self, destination, start_date, end_date, budget, travelers, preferences, accommodation):
        """Main method to generate complete itinerary"""
        print(f"Planning trip to {destination}...")
        
        data = self.gather_data(destination, start_date, end_date)
        if not data:
            return {"error": "Could not fetch location data"}
        
        # Use simple template instead of LLM for now
        try:
            return self.create_simple_itinerary(destination, start_date, end_date, budget, travelers, preferences)
        except Exception as e:
            return {"error": f"Failed to generate itinerary: {str(e)}"}
