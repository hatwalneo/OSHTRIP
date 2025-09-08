from flask import Flask, request, jsonify, send_file
from flask_cors import CORS
from agents import TravelAgent
import json
import os
from datetime import datetime

app = Flask(__name__)

# Fix CORS - allow all origins for development
CORS(app, origins="*", methods=['GET', 'POST', 'OPTIONS'], 
     allow_headers=['Content-Type', 'Authorization'])

@app.route('/api/generate-itinerary', methods=['POST', 'OPTIONS'])
def generate_itinerary():
    if request.method == 'OPTIONS':
        return '', 200
        
    print("Received request:", request.json)
    try:
        data = request.json
        
        agent = TravelAgent()
        itinerary = agent.generate_itinerary(
            destination=data['destination'],
            start_date=data['startDate'],
            end_date=data['endDate'],
            budget=int(data['budget']),
            travelers=int(data['travelers']),
            preferences=data['preferences'],
            accommodation=data['accommodation']
        )
        
        print("Generated itinerary:", itinerary)
        return jsonify(itinerary)
    
    except Exception as e:
        print(f"Error: {str(e)}")
        return jsonify({"error": str(e)}), 500

@app.route('/api/health', methods=['GET'])
def health_check():
    return jsonify({"status": "healthy"})

if __name__ == '__main__':
    os.makedirs('output', exist_ok=True)
    app.run(debug=True, port=5001, host='0.0.0.0')
