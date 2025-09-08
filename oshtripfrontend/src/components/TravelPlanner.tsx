import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Slider } from '@/components/ui/slider';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { format } from 'date-fns';
import { CalendarDays, MapPin, Users, IndianRupee, Plane, Mountain, Utensils, Camera, Music, TreePine } from 'lucide-react';
import { cn } from '@/lib/utils';

interface TravelData {
  destination: string;
  startDate: Date | undefined;
  endDate: Date | undefined;
  budget: number[];
  travelers: string;
  preferences: string[];
  accommodation: string;
  itinerary?: any;
}

interface TravelPlannerProps {
  onPlanGenerated: (data: TravelData) => void;
}

const travelPreferences = [
  { id: 'adventure', label: 'Adventure', icon: Mountain },
  { id: 'relaxation', label: 'Relaxation', icon: TreePine },
  { id: 'culture', label: 'Culture', icon: Camera },
  { id: 'food', label: 'Food', icon: Utensils },
  { id: 'nature', label: 'Nature', icon: TreePine },
  { id: 'nightlife', label: 'Nightlife', icon: Music },
];

const TravelPlanner: React.FC<TravelPlannerProps> = ({ onPlanGenerated }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState<TravelData>({
    destination: '',
    startDate: undefined,
    endDate: undefined,
    budget: [166000], // Default budget in INR (approx $2000)
    travelers: '',
    preferences: [],
    accommodation: '',
  });

  const handlePreferenceChange = (preferenceId: string, checked: boolean) => {
    setFormData(prev => ({
      ...prev,
      preferences: checked 
        ? [...prev.preferences, preferenceId]
        : prev.preferences.filter(p => p !== preferenceId)
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    try {
      const response = await fetch('http://localhost:5001/api/generate-itinerary', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          destination: formData.destination,
          startDate: formData.startDate?.toISOString().split('T')[0],
          endDate: formData.endDate?.toISOString().split('T')[0],
          budget: formData.budget[0],
          travelers: parseInt(formData.travelers),
          preferences: formData.preferences,
          accommodation: formData.accommodation
        })
      });
      
      const itinerary = await response.json();
      
      if (itinerary.error) {
        alert(`Error: ${itinerary.error}`);
      } else {
        // Pass both form data and itinerary to parent
        onPlanGenerated({ ...formData, itinerary });
      }
    } catch (error) {
      console.error('Error generating itinerary:', error);
      alert('Failed to generate itinerary. Please try again.');
    }
    
    setIsLoading(false);
  };

  const isValid = formData.destination && formData.startDate && formData.endDate && formData.travelers && formData.accommodation;

  return (
    <Card className="w-full max-w-2xl mx-auto card-shadow animate-fade-in">
      <CardHeader className="text-center pb-6">
        <div className="flex justify-center mb-4">
          <img 
            src="/lovable-uploads/41c0a3f8-efb6-4ffd-9e2f-67218421a869.png" 
            alt="OSHTRIP Logo" 
            className="w-16 h-16"
          />
        </div>
        <CardTitle className="text-2xl font-bold bg-travel-gradient bg-clip-text text-transparent">
          Plan Your Perfect Trip
        </CardTitle>
        <p className="text-muted-foreground">Tell us about your dream destination and we'll create a personalized itinerary</p>
      </CardHeader>
      
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Destination */}
          <div className="space-y-2">
            <Label htmlFor="destination" className="flex items-center gap-2 font-medium">
              <MapPin className="h-4 w-4 text-primary" />
              Destination
            </Label>
            <Input
              id="destination"
              placeholder="Where would you like to go?"
              value={formData.destination}
              onChange={(e) => setFormData(prev => ({ ...prev, destination: e.target.value }))}
              className="transition-all duration-200 focus:shadow-glow"
            />
          </div>

          {/* Travel Dates */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="flex items-center gap-2 font-medium">
                <CalendarDays className="h-4 w-4 text-primary" />
                Start Date
              </Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className={cn(
                      "w-full justify-start text-left font-normal",
                      !formData.startDate && "text-muted-foreground"
                    )}
                  >
                    {formData.startDate ? format(formData.startDate, "PPP") : "Select start date"}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="single"
                    selected={formData.startDate}
                    onSelect={(date) => setFormData(prev => ({ ...prev, startDate: date }))}
                    disabled={(date) => date < new Date()}
                    initialFocus
                    className="pointer-events-auto"
                  />
                </PopoverContent>
              </Popover>
            </div>

            <div className="space-y-2">
              <Label className="flex items-center gap-2 font-medium">
                <CalendarDays className="h-4 w-4 text-primary" />
                End Date
              </Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className={cn(
                      "w-full justify-start text-left font-normal",
                      !formData.endDate && "text-muted-foreground"
                    )}
                  >
                    {formData.endDate ? format(formData.endDate, "PPP") : "Select end date"}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="single"
                    selected={formData.endDate}
                    onSelect={(date) => setFormData(prev => ({ ...prev, endDate: date }))}
                    disabled={(date) => date < new Date() || (formData.startDate && date <= formData.startDate)}
                    initialFocus
                    className="pointer-events-auto"
                  />
                </PopoverContent>
              </Popover>
            </div>
          </div>

          {/* Budget */}
          <div className="space-y-4">
            <Label className="flex items-center gap-2 font-medium">
              <IndianRupee className="h-4 w-4 text-primary" />
              Budget Range
            </Label>
            <div className="px-3">
              <Slider
                value={formData.budget}
                onValueChange={(value) => setFormData(prev => ({ ...prev, budget: value }))}
                max={830000}
                min={41500}
                step={5000}
                className="w-full"
              />
              <div className="flex justify-between text-sm text-muted-foreground mt-2">
                <span>₹41,500</span>
                <span className="font-medium text-primary">₹{formData.budget[0].toLocaleString('en-IN')}</span>
                <span>₹8,30,000+</span>
              </div>
            </div>
          </div>

          {/* Number of Travelers */}
          <div className="space-y-2">
            <Label className="flex items-center gap-2 font-medium">
              <Users className="h-4 w-4 text-primary" />
              Number of Travelers
            </Label>
            <Select value={formData.travelers} onValueChange={(value) => setFormData(prev => ({ ...prev, travelers: value }))}>
              <SelectTrigger>
                <SelectValue placeholder="Select number of travelers" />
              </SelectTrigger>
              <SelectContent>
                {Array.from({ length: 10 }, (_, i) => i + 1).map((num) => (
                  <SelectItem key={num} value={num.toString()}>
                    {num} {num === 1 ? 'Traveler' : 'Travelers'}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Travel Preferences */}
          <div className="space-y-4">
            <Label className="font-medium">Travel Preferences</Label>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {travelPreferences.map((preference) => {
                const Icon = preference.icon;
                return (
                  <div key={preference.id} className="flex items-center space-x-2">
                    <Checkbox
                      id={preference.id}
                      checked={formData.preferences.includes(preference.id)}
                      onCheckedChange={(checked) => handlePreferenceChange(preference.id, checked as boolean)}
                    />
                    <Label 
                      htmlFor={preference.id}
                      className="flex items-center gap-2 text-sm font-normal cursor-pointer"
                    >
                      <Icon className="h-4 w-4 text-primary" />
                      {preference.label}
                    </Label>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Accommodation */}
          <div className="space-y-2">
            <Label className="font-medium">Accommodation Preference</Label>
            <Select value={formData.accommodation} onValueChange={(value) => setFormData(prev => ({ ...prev, accommodation: value }))}>
              <SelectTrigger>
                <SelectValue placeholder="Select accommodation type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="budget">Budget (₹0-8,300/night)</SelectItem>
                <SelectItem value="mid-range">Mid-range (₹8,300-24,900/night)</SelectItem>
                <SelectItem value="luxury">Luxury (₹24,900+/night)</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Submit Button */}
          <Button 
            type="submit" 
            disabled={!isValid || isLoading}
            variant="hero"
            className="w-full h-12 text-lg font-semibold"
          >
            {isLoading ? (
              <div className="flex items-center gap-2">
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                Generating Your Itinerary...
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Plane className="h-5 w-5" />
                Generate Itinerary
              </div>
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
};

export default TravelPlanner;
