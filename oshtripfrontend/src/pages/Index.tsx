import React, { useState } from 'react';
import HeroSection from '@/components/HeroSection';
import TravelPlanner from '@/components/TravelPlanner';
import ItineraryResults from '@/components/ItineraryResults';

interface TravelData {
  destination: string;
  startDate: Date | undefined;
  endDate: Date | undefined;
  budget: number[];
  travelers: string;
  preferences: string[];
  accommodation: string;
  itinerary?: any; // Backend itinerary data
}

const Index: React.FC = () => {
  const [travelData, setTravelData] = useState<TravelData | null>(null);
  const [showResults, setShowResults] = useState(false);
  const [isRegenerating, setIsRegenerating] = useState(false);

  const handlePlanGenerated = (data: TravelData) => {
    setTravelData(data);
    setShowResults(true);
  };

  const handleModify = () => {
    setShowResults(false);
  };

  const handleRegenerate = async () => {
    if (travelData) {
      setIsRegenerating(true);
      
      try {
        const response = await fetch('http://localhost:5000/api/generate-itinerary', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            destination: travelData.destination,
            startDate: travelData.startDate?.toISOString().split('T')[0],
            endDate: travelData.endDate?.toISOString().split('T')[0],
            budget: travelData.budget[0],
            travelers: parseInt(travelData.travelers),
            preferences: travelData.preferences,
            accommodation: travelData.accommodation
          })
        });
        
        const newItinerary = await response.json();
        
        if (newItinerary.error) {
          alert(`Error: ${newItinerary.error}`);
        } else {
          setTravelData({
            ...travelData,
            itinerary: newItinerary
          });
        }
      } catch (error) {
        console.error('Error regenerating itinerary:', error);
        alert('Failed to regenerate itinerary. Please try again.');
      }
      
      setIsRegenerating(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <HeroSection />
      
      <main className="container mx-auto px-4 py-16">
        {!showResults ? (
          <div className="space-y-12">
            {/* Planning Section */}
            <TravelPlanner onPlanGenerated={handlePlanGenerated} />
            
            {/* Features Section */}
            <section className="text-center space-y-8 mt-24">
              <h2 className="text-3xl font-bold bg-travel-gradient bg-clip-text text-transparent">
                Why Choose OSHTRIP?
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
                <div className="space-y-4 p-6 rounded-lg card-shadow animate-fade-in">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto">
                    <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold">AI-Powered Intelligence</h3>
                  <p className="text-muted-foreground">
                    Advanced algorithms analyze millions of data points to create the perfect itinerary tailored to your preferences.
                  </p>
                </div>
                
                <div className="space-y-4 p-6 rounded-lg card-shadow animate-fade-in" style={{ animationDelay: '0.2s' }}>
                  <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mx-auto">
                    <svg className="w-6 h-6 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold">Budget Optimization</h3>
                  <p className="text-muted-foreground">
                    Smart budget allocation ensures you get the most value for your money with transparent cost breakdowns.
                  </p>
                </div>
                
                <div className="space-y-4 p-6 rounded-lg card-shadow animate-fade-in" style={{ animationDelay: '0.4s' }}>
                  <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mx-auto">
                    <svg className="w-6 h-6 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold">Local Insights</h3>
                  <p className="text-muted-foreground">
                    Discover hidden gems and local favorites that typical tourists miss, curated by local experts.
                  </p>
                </div>
              </div>
            </section>
          </div>
        ) : (
          travelData && (
            <div>
              {isRegenerating && (
                <div className="text-center mb-8">
                  <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-lg">
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-primary"></div>
                    <span className="text-primary">Regenerating itinerary...</span>
                  </div>
                </div>
              )}
              <ItineraryResults 
                travelData={travelData}
                onModify={handleModify}
                onRegenerate={handleRegenerate}
              />
            </div>
          )
        )}
      </main>
      
      {/* Footer */}
      <footer className="bg-muted/30 border-t mt-24">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center text-muted-foreground">
            <p className="mb-2">Built with ❤️ using AI-powered travel planning</p>
            <p className="text-sm">OSHTRIP - Your AI Travel Buddy</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
