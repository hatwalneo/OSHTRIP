from agents import TravelAgent
from reportlab.pdfgen import canvas
from reportlab.lib.pagesizes import letter
import json
from datetime import datetime

def create_pdf_itinerary(itinerary_data, filename="itinerary.pdf"):
    """Generate PDF from itinerary data"""
    c = canvas.Canvas(f"output/{filename}", pagesize=letter)
    width, height = letter
    
    # Title
    c.setFont("Helvetica-Bold", 20)
    c.drawString(50, height - 50, "Your AI-Generated Travel Itinerary")
    
    y_position = height - 100
    c.setFont("Helvetica", 12)
    
    if 'error' in itinerary_data:
        c.drawString(50, y_position, f"Error: {itinerary_data['error']}")
    else:
        # Total cost
        c.setFont("Helvetica-Bold", 14)
        c.drawString(50, y_position, f"Total Budget: ₹{itinerary_data.get('total_cost', 'N/A')}")
        y_position -= 40
        
        # Days
        for day in itinerary_data.get('days', []):
            c.setFont("Helvetica-Bold", 14)
            c.drawString(50, y_position, f"Day {day['day']} - {day['date']}")
            y_position -= 20
            
            c.setFont("Helvetica", 10)
            c.drawString(70, y_position, f"Weather: {day.get('weather', 'N/A')}")
            y_position -= 15
            
            for activity in day.get('activities', []):
                if y_position < 100:
                    c.showPage()
                    y_position = height - 50
                
                c.drawString(70, y_position, f"• {activity['time']}: {activity['activity']}")
                y_position -= 12
                c.drawString(90, y_position, f"Cost: ₹{activity.get('cost', 0)} - {activity.get('description', '')}")
                y_position -= 20
            
            y_position -= 10
    
    c.save()
    print(f"PDF saved as output/{filename}")

def main():
    """Main interface for the travel agent"""
    print("🌍 Welcome to OSHTRIP - Your AI Travel Buddy!")
    print("-" * 50)
    
    # Get user inputs
    destination = input("Where would you like to go? ")
    start_date = input("Start date (YYYY-MM-DD): ")
    end_date = input("End date (YYYY-MM-DD): ")
    budget = input("Budget in INR: ")
    travelers = input("Number of travelers: ")
    
    print("\nTravel Preferences (select numbers, comma-separated):")
    print("1. Adventure  2. Relaxation  3. Culture  4. Food  5. Nature  6. Nightlife")
    pref_numbers = input("Your preferences: ").split(',')
    
    pref_map = {
        '1': 'Adventure', '2': 'Relaxation', '3': 'Culture',
        '4': 'Food', '5': 'Nature', '6': 'Nightlife'
    }
    preferences = [pref_map.get(num.strip()) for num in pref_numbers if num.strip() in pref_map]
    
    accommodation = input("Accommodation preference (Budget/Mid-range/Luxury): ")
    
    # Initialize agent and generate itinerary
    agent = TravelAgent()
    print("\n🤖 AI Agent is planning your perfect trip...")
    print("🔍 Gathering weather data...")
    print("📍 Finding attractions and restaurants...")
    print("💭 Generating personalized recommendations...")
    
    itinerary = agent.generate_itinerary(
        destination=destination,
        start_date=start_date,
        end_date=end_date,
        budget=int(budget),
        travelers=int(travelers),
        preferences=preferences,
        accommodation=accommodation
    )
    
    # Display results
    print("\n" + "="*60)
    print("🎉 YOUR PERSONALIZED ITINERARY")
    print("="*60)
    
    if 'error' in itinerary:
        print(f"❌ Error: {itinerary['error']}")
    else:
        print(f"💰 Total Estimated Cost: ₹{itinerary.get('total_cost', 'N/A')}")
        print("\n📅 Day-by-Day Plan:")
        
        for day in itinerary.get('days', []):
            print(f"\n🗓️  Day {day['day']} - {day['date']}")
            print(f"🌤️  Weather: {day.get('weather', 'N/A')}")
            print(f"💵 Daily Budget: ₹{day.get('total_day_cost', 'N/A')}")
            
            for activity in day.get('activities', []):
                print(f"   ⏰ {activity['time']}")
                print(f"   🎯 {activity['activity']} - ₹{activity.get('cost', 0)}")
                print(f"   📝 {activity.get('description', '')}")
                print()
    
    # Generate PDF
    create_pdf = input("\n📄 Generate PDF? (y/n): ").lower() == 'y'
    if create_pdf:
        filename = f"itinerary_{destination.replace(' ', '_')}_{start_date}.pdf"
        create_pdf_itinerary(itinerary, filename)
    
    print("\n✅ Planning complete! Have an amazing trip! 🌟")

if __name__ == "__main__":
    main()
