import os
from dotenv import load_dotenv

load_dotenv()

class Config:
    OPENAI_API_KEY = os.getenv("OPENAI_API_KEY")
    FOURSQUARE_API_KEY = os.getenv("FOURSQUARE_API_KEY")
    
    OPEN_METEO_BASE_URL = "https://api.open-meteo.com/v1"
    FOURSQUARE_BASE_URL = "https://api.foursquare.com/v3/places"
    WIKI_BASE_URL = "https://en.wikipedia.org/api/rest_v1"
    NOMINATIM_BASE_URL = "https://nominatim.openstreetmap.org"