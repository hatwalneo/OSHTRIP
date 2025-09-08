import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { 
  MapPin, 
  Clock, 
  IndianRupee, 
  Sun, 
  Cloud, 
  CloudRain,
  Camera,
  Utensils,
  Mountain,
  Building,
  Download,
  RefreshCw,
  Edit3,
  Calendar,
  Mail
} from 'lucide-react';

interface TravelData {
  destination: string;
  startDate: Date | undefined;
  endDate: Date | undefined;
  budget: number[];
  travelers: string;
  preferences: string[];
  accommodation: string;
  itinerary?: any; // Real itinerary data from backend
}

interface ItineraryResultsProps {
  travelData: TravelData;
  onModify: () => void;
  onRegenerate: () => void;
}

const getActivityIcon = (type: string) => {
  switch (type?.toLowerCase()) {
    case 'food': return Utensils;
    case 'culture': return Camera;
    case 'nature': return Mountain;
    case 'accommodation': return Building;
    case 'transport': return MapPin;
    default: return MapPin;
  }
};

const getActivityColor = (type: string) => {
  switch (type?.toLowerCase()) {
    case 'food': return 'bg-orange-100 text-orange-800';
    case 'culture': return 'bg-purple-100 text-purple-800';
    case 'nature': return 'bg-green-100 text-green-800';
    case 'accommodation': return 'bg-blue-100 text-blue-800';
    case 'transport': return 'bg-gray-100 text-gray-800';
    default: return 'bg-gray-100 text-gray-800';
  }
};

const ItineraryResults: React.FC<ItineraryResultsProps> = ({ travelData, onModify, onRegenerate }) => {
  const itinerary = travelData.itinerary;
  
  // Handle case where backend data might not be available
  if (!itinerary || itinerary.error) {
    return (
      <div className="w-full max-w-6xl mx-auto space-y-8 animate-fade-in">
        <div className="text-center space-y-4">
          <h2 className="text-3xl font-bold text-red-600">
            Error generating itinerary
          </h2>
          <p className="text-muted-foreground">
            {itinerary?.error || "Failed to generate itinerary. Please try again."}
          </p>
          <Button onClick={onRegenerate} className="flex items-center gap-2">
            <RefreshCw className="h-4 w-4" />
            Try Again
          </Button>
        </div>
      </div>
    );
  }

  const totalBudget = itinerary.total_cost || travelData.budget[0];
  const budgetBreakdown = itinerary.budget_breakdown || {
    accommodation: Math.floor(totalBudget * 0.4),
    food: Math.floor(totalBudget * 0.3),
    activities: Math.floor(totalBudget * 0.2),
    transport: Math.floor(totalBudget * 0.1)
  };

  const handleExportPDF = async () => {
    try {
      const response = await fetch('http://localhost:5001/api/export-pdf', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          itinerary: itinerary,
          destination: travelData.destination
        })
      });
      
      if (response.ok) {
        const blob = await response.blob();
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.style.display = 'none';
        a.href = url;
        a.download = `itinerary_${travelData.destination.replace(' ', '_')}_${new Date().toISOString().split('T')[0]}.pdf`;
        document.body.appendChild(a);
        a.click();
        window.URL.revokeObjectURL(url);
      } else {
        alert('Failed to export PDF');
      }
    } catch (error) {
      console.error('PDF export failed:', error);
      alert('Failed to export PDF');
    }
  };

  return (
    <div className="w-full max-w-6xl mx-auto space-y-8 animate-fade-in">
      {/* Header */}
      <div className="text-center space-y-4">
        <h2 className="text-3xl font-bold bg-travel-gradient bg-clip-text text-transparent">
          Your Perfect {travelData.destination} Itinerary
        </h2>
        <div className="flex flex-wrap justify-center gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4" />
            <span>{travelData.startDate?.toLocaleDateString()} - {travelData.endDate?.toLocaleDateString()}</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4" />
            <span>{travelData.travelers} {parseInt(travelData.travelers) === 1 ? 'Traveler' : 'Travelers'}</span>
          </div>
          <div className="flex items-center gap-2">
            <IndianRupee className="h-4 w-4" />
            <span>Budget: ₹{travelData.budget[0].toLocaleString('en-IN')}</span>
          </div>
        </div>
        
        {/* Action Buttons */}
        <div className="flex flex-wrap justify-center gap-3">
          <Button onClick={onModify} variant="outline" className="flex items-center gap-2">
            <Edit3 className="h-4 w-4" />
            Modify Plan
          </Button>
          <Button onClick={onRegenerate} variant="outline" className="flex items-center gap-2">
            <RefreshCw className="h-4 w-4" />
            Regenerate
          </Button>
          <Button onClick={handleExportPDF} variant="hero" className="flex items-center gap-2">
            <Download className="h-4 w-4" />
            Export PDF
          </Button>
          <Button variant="secondary" className="flex items-center gap-2">
            <Mail className="h-4 w-4" />
            Email Itinerary
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Itinerary Timeline */}
        <div className="lg:col-span-2 space-y-6">
          <h3 className="text-xl font-semibold flex items-center gap-2">
            <Clock className="h-5 w-5 text-primary" />
            Daily Itinerary
          </h3>
          
          {itinerary.days?.map((day: any) => (
            <Card key={day.day} className="card-shadow animate-slide-up">
              <CardHeader className="pb-4">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">
                    Day {day.day} - {day.date}
                  </CardTitle>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Sun className="h-4 w-4" />
                    <span>{day.weather || "Check local forecast"}</span>
                  </div>
                </div>
              </CardHeader>
              
              <CardContent className="space-y-4">
                {day.activities?.map((activity: any, index: number) => {
                  const ActivityIcon = getActivityIcon(activity.type || 'general');
                  return (
                    <div key={index} className="flex items-start gap-4 p-3 rounded-lg bg-muted/30">
                      <div className="flex-shrink-0 text-sm font-medium text-primary w-16">
                        {activity.time}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <ActivityIcon className="h-4 w-4 text-primary" />
                          <span className="font-medium">{activity.activity}</span>
                          <Badge variant="outline" className={getActivityColor(activity.type || 'general')}>
                            {activity.type || 'activity'}
                          </Badge>
                        </div>
                        <div className="text-sm text-muted-foreground">
                          Cost: ₹{activity.cost?.toLocaleString('en-IN') || 0}
                        </div>
                        {activity.description && (
                          <div className="text-sm text-muted-foreground mt-1">
                            {activity.description}
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
                
                <Separator />
                
                <div className="flex justify-between items-center font-semibold">
                  <span>Daily Total:</span>
                  <span className="text-primary">₹{day.total_day_cost?.toLocaleString('en-IN') || 0}</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Budget Breakdown & Map */}
        <div className="space-y-6">
          {/* Budget Breakdown */}
          <Card className="card-shadow animate-scale-in">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <IndianRupee className="h-5 w-5 text-primary" />
                Budget Breakdown
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="text-center p-4 bg-travel-gradient text-white rounded-lg">
                <div className="text-2xl font-bold">₹{totalBudget.toLocaleString('en-IN')}</div>
                <div className="text-sm opacity-90">Total Estimated Cost</div>
              </div>
              
              {Object.entries(budgetBreakdown).map(([category, amount]: [string, any]) => {
                const percentage = Math.round((amount / totalBudget) * 100);
                return (
                  <div key={category} className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="font-medium capitalize">{category}</span>
                      <span>₹{amount.toLocaleString('en-IN')}</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div 
                        className="h-2 rounded-full bg-primary"
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </div>
                );
              })}
              
              <div className="pt-4 border-t">
                <div className="text-sm text-muted-foreground">
                  Budget remaining: <span className="font-medium text-green-600">₹{(travelData.budget[0] - totalBudget).toLocaleString('en-IN')}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Map Placeholder */}
          <Card className="card-shadow animate-scale-in">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MapPin className="h-5 w-5 text-primary" />
                Interactive Map
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="aspect-square bg-gradient-to-br from-primary/10 to-secondary/10 rounded-lg flex items-center justify-center">
                <div className="text-center text-muted-foreground">
                  <MapPin className="h-12 w-12 mx-auto mb-2 text-primary" />
                  <p className="text-sm">Interactive map with</p>
                  <p className="text-sm">planned locations</p>
                  <p className="text-xs mt-2 text-primary">Coming Soon</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default ItineraryResults;
