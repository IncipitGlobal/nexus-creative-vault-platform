import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Checkbox } from '@/components/ui/checkbox';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { Globe, MapPin, Search, Info, Zap, Calculator, X } from 'lucide-react';

interface TerritorySelectorProps {
  data: any;
  onChange: (data: any) => void;
}

export const TerritorySelector: React.FC<TerritorySelectorProps> = ({
  data,
  onChange
}) => {
  const [countrySearch, setCountrySearch] = useState('');
  const [exclusionSearch, setExclusionSearch] = useState('');
  const [aiSuggestions, setAiSuggestions] = useState<any>(null);

  const allCountries = [
    'United States', 'Canada', 'Mexico', 'Germany', 'France', 'United Kingdom', 
    'Italy', 'Spain', 'Netherlands', 'Sweden', 'Norway', 'Denmark', 'Finland', 
    'Belgium', 'Austria', 'Switzerland', 'Portugal', 'Ireland', 'Greece', 'Japan', 
    'South Korea', 'Australia', 'Singapore', 'New Zealand', 'Taiwan', 'Hong Kong',
    'Brazil', 'Argentina', 'Chile', 'Colombia', 'Peru', 'Venezuela', 'Ecuador', 
    'Uruguay', 'Paraguay', 'Bolivia', 'UAE', 'Saudi Arabia', 'South Africa', 
    'Egypt', 'Israel', 'Turkey', 'Nigeria', 'Kenya', 'Morocco', 'Russia', 
    'Poland', 'Czech Republic', 'Hungary', 'Romania', 'Bulgaria', 'Croatia', 
    'Slovakia', 'Slovenia', 'Ukraine', 'Thailand', 'Vietnam', 'Philippines', 
    'Indonesia', 'Malaysia', 'Cambodia', 'Laos', 'Myanmar', 'Fiji', 'Papua New Guinea', 
    'Samoa', 'Tonga', 'Vanuatu', 'Solomon Islands'
  ].sort();

  const filteredCountries = allCountries.filter(country =>
    country.toLowerCase().includes(countrySearch.toLowerCase())
  );

  const filteredExclusionCountries = allCountries.filter(country =>
    country.toLowerCase().includes(exclusionSearch.toLowerCase())
  );

  const removeCountryTag = (country: string) => {
    const currentCountries = data.territorySettings?.selectedCountries || [];
    const updatedCountries = currentCountries.filter((c: string) => c !== country);
    
    updateTerritoryData(updatedCountries);
  };

  const removeExclusionTag = (country: string) => {
    const currentExclusions = data.territorySettings?.excludedTerritories || [];
    const updatedExclusions = currentExclusions.filter((c: string) => c !== country);
    
    updateExclusionData(updatedExclusions);
  };

  const toggleCountry = (country: string) => {
    if (data.territorySettings?.globalLicense) return;

    const currentCountries = data.territorySettings?.selectedCountries || [];
    const updatedCountries = currentCountries.includes(country)
      ? currentCountries.filter((c: string) => c !== country)
      : [...currentCountries, country];

    updateTerritoryData(updatedCountries);
  };

  const toggleExcludedCountry = (country: string) => {
    const currentExclusions = data.territorySettings?.excludedTerritories || [];
    const updatedExclusions = currentExclusions.includes(country)
      ? currentExclusions.filter((c: string) => c !== country)
      : [...currentExclusions, country];

    updateExclusionData(updatedExclusions);
  };

  const updateTerritoryData = (countries: string[]) => {
    onChange({
      ...data,
      territorySettings: {
        ...data.territorySettings,
        selectedCountries: countries
      }
    });
  };

  const updateExclusionData = (exclusions: string[]) => {
    onChange({
      ...data,
      territorySettings: {
        ...data.territorySettings,
        excludedTerritories: exclusions
      }
    });
  };

  const generateAISuggestions = (countries: string[]) => {
    // Simulate AI analysis
    setTimeout(() => {
      const suggestions = {
        activated: true,
        factors: [
          'IP category analysis',
          'Regional economic outlook',
          'Legal enforcement strength',
          'Historical performance data'
        ],
        adjustments: countries.map(country => ({
          country,
          suggestedAdjustment: Math.floor(Math.random() * 40) - 20,
          reasoning: `Based on ${country}'s market conditions and IP protection laws`,
          confidence: Math.floor(Math.random() * 30) + 70
        })),
        ruleImpacts: {
          complexity: 'Medium',
          marketAppeal: 'Broad',
          valuationImpact: '+5%'
        }
      };

      setAiSuggestions(suggestions);
      onChange({
        ...data,
        aiPricingSuggestions: {
          ...data.aiPricingSuggestions,
          territories: countries,
          suggestions: suggestions.adjustments,
          marketAnalysis: suggestions
        }
      });
    }, 1500);
  };

  useEffect(() => {
    if (data.territorySettings?.selectedCountries?.length > 0) {
      generateAISuggestions(data.territorySettings.selectedCountries);
    }
  }, []);

  return (
    <div className="space-y-6">
      {/* Global License Toggle */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Globe className="h-5 w-5 text-blue-600" />
            Global License Control
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg border border-blue-200">
            <div>
              <h4 className="font-semibold text-blue-800">Enable Global Worldwide License</h4>
              <p className="text-sm text-blue-600">
                Automatically grants licensing rights worldwide (overrides all regional and country selections)
              </p>
            </div>
            <Switch
              checked={data.territorySettings?.globalLicense !== false}
              onCheckedChange={(checked) => onChange({
                ...data,
                territorySettings: {
                  ...data.territorySettings,
                  globalLicense: checked,
                  selectedCountries: checked ? [] : data.territorySettings?.selectedCountries || [],
                  excludedTerritories: checked ? [] : data.territorySettings?.excludedTerritories || []
                }
              })}
            />
          </div>
        </CardContent>
      </Card>

      {data.territorySettings?.globalLicense === false && (
        <>
          {/* Individual Countries */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Search className="h-5 w-5 text-purple-600" />
                Individual Countries Selection
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Selected Countries Tags - moved here */}
              {data.territorySettings?.selectedCountries?.length > 0 && (
                <div>
                  <Label className="text-sm font-medium mb-2 block">
                    Selected Countries ({data.territorySettings.selectedCountries.length})
                  </Label>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {data.territorySettings.selectedCountries.map((country: string) => (
                      <Badge key={country} variant="secondary" className="text-xs flex items-center gap-1">
                        {country}
                        <X 
                          className="h-3 w-3 cursor-pointer hover:text-red-500" 
                          onClick={() => removeCountryTag(country)}
                        />
                      </Badge>
                    ))}
                  </div>
                </div>
              )}

              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <Input
                  value={countrySearch}
                  onChange={(e) => setCountrySearch(e.target.value)}
                  placeholder="Search countries..."
                  className="pl-10"
                  disabled={data.territorySettings?.globalLicense}
                />
              </div>
              
              <div className="max-h-60 overflow-y-auto border rounded-lg p-4">
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2">
                  {filteredCountries.map((country) => (
                    <div key={country} className="flex items-center space-x-2 p-2 hover:bg-gray-50 rounded">
                      <Checkbox
                        checked={data.territorySettings?.selectedCountries?.includes(country)}
                        onCheckedChange={() => toggleCountry(country)}
                        disabled={data.territorySettings?.globalLicense}
                      />
                      <span className="text-sm">{country}</span>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Territory Exclusions */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MapPin className="h-5 w-5 text-red-600" />
                Territory Exclusions
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-gray-600">
                Explicitly exclude specific countries from licensing, even if selected globally.
              </p>
              
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <Input
                  value={exclusionSearch}
                  onChange={(e) => setExclusionSearch(e.target.value)}
                  placeholder="Search countries to exclude..."
                  className="pl-10"
                  disabled={data.territorySettings?.globalLicense}
                />
              </div>
              
              <div className="max-h-48 overflow-y-auto border rounded-lg p-4">
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2">
                  {filteredExclusionCountries.map((country) => (
                    <div key={country} className="flex items-center space-x-2 p-2 hover:bg-gray-50 rounded">
                      <Checkbox
                        checked={data.territorySettings?.excludedTerritories?.includes(country)}
                        onCheckedChange={() => toggleExcludedCountry(country)}
                        disabled={data.territorySettings?.globalLicense}
                      />
                      <span className="text-sm text-red-600">{country}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Excluded Countries Tags */}
              {data.territorySettings?.excludedTerritories?.length > 0 && (
                <div className="mt-4">
                  <Label className="text-sm font-medium text-red-600 mb-2 block">
                    Excluded Countries ({data.territorySettings.excludedTerritories.length})
                  </Label>
                  <div className="flex flex-wrap gap-2">
                    {data.territorySettings.excludedTerritories.map((country: string) => (
                      <Badge key={country} variant="destructive" className="text-xs flex items-center gap-1">
                        {country}
                        <X 
                          className="h-3 w-3 cursor-pointer hover:text-white" 
                          onClick={() => removeExclusionTag(country)}
                        />
                      </Badge>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </>
      )}
    </div>
  );
};
