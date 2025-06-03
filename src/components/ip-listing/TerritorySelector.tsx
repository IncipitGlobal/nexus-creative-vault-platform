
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
  const [selectedRegions, setSelectedRegions] = useState<string[]>(data.territorySettings?.selectedRegions || []);
  const [selectedExclusionRegions, setSelectedExclusionRegions] = useState<string[]>([]);
  const [showCountriesForRegion, setShowCountriesForRegion] = useState<string | null>(null);

  const geographicZones = [
    {
      name: 'North America',
      countries: ['United States', 'Canada', 'Mexico'],
      adjustment: 0,
      color: 'bg-blue-100 text-blue-800 border-blue-200'
    },
    {
      name: 'Europe',
      countries: ['Germany', 'France', 'United Kingdom', 'Italy', 'Spain', 'Netherlands', 'Sweden', 'Norway', 'Denmark', 'Finland', 'Belgium', 'Austria', 'Switzerland', 'Portugal', 'Ireland', 'Greece'],
      adjustment: 15,
      color: 'bg-green-100 text-green-800 border-green-200'
    },
    {
      name: 'Asia-Pacific',
      countries: ['Japan', 'South Korea', 'Australia', 'Singapore', 'New Zealand', 'Taiwan', 'Hong Kong'],
      adjustment: -10,
      color: 'bg-purple-100 text-purple-800 border-purple-200'
    },
    {
      name: 'Latin America',
      countries: ['Brazil', 'Argentina', 'Chile', 'Colombia', 'Peru', 'Venezuela', 'Ecuador', 'Uruguay', 'Paraguay', 'Bolivia'],
      adjustment: -25,
      color: 'bg-orange-100 text-orange-800 border-orange-200'
    },
    {
      name: 'Middle East & Africa',
      countries: ['UAE', 'Saudi Arabia', 'South Africa', 'Egypt', 'Israel', 'Turkey', 'Nigeria', 'Kenya', 'Morocco'],
      adjustment: -15,
      color: 'bg-yellow-100 text-yellow-800 border-yellow-200'
    },
    {
      name: 'Eastern Europe',
      countries: ['Russia', 'Poland', 'Czech Republic', 'Hungary', 'Romania', 'Bulgaria', 'Croatia', 'Slovakia', 'Slovenia', 'Ukraine'],
      adjustment: -20,
      color: 'bg-red-100 text-red-800 border-red-200'
    },
    {
      name: 'Southeast Asia',
      countries: ['Thailand', 'Vietnam', 'Philippines', 'Indonesia', 'Malaysia', 'Cambodia', 'Laos', 'Myanmar'],
      adjustment: -30,
      color: 'bg-indigo-100 text-indigo-800 border-indigo-200'
    },
    {
      name: 'Oceania',
      countries: ['Fiji', 'Papua New Guinea', 'Samoa', 'Tonga', 'Vanuatu', 'Solomon Islands'],
      adjustment: -5,
      color: 'bg-teal-100 text-teal-800 border-teal-200'
    }
  ];

  const allCountries = [
    ...new Set(geographicZones.flatMap(zone => zone.countries))
  ].sort();

  const filteredCountries = allCountries.filter(country =>
    country.toLowerCase().includes(countrySearch.toLowerCase())
  );

  const filteredExclusionCountries = allCountries.filter(country =>
    country.toLowerCase().includes(exclusionSearch.toLowerCase())
  );

  const toggleRegion = (zone: any) => {
    if (data.territorySettings?.globalLicense) return;

    const currentCountries = data.territorySettings?.selectedCountries || [];
    const isRegionSelected = selectedRegions.includes(zone.name);

    if (isRegionSelected) {
      // Deselect region - remove all countries from this region
      const updatedCountries = currentCountries.filter((country: string) => 
        !zone.countries.includes(country)
      );
      const updatedRegions = selectedRegions.filter(r => r !== zone.name);
      
      setSelectedRegions(updatedRegions);
      setShowCountriesForRegion(null);
      updateTerritoryData(updatedCountries, updatedRegions);
    } else {
      // Select region - add all countries from this region
      const newCountries = [...new Set([...currentCountries, ...zone.countries])];
      const updatedRegions = [...selectedRegions, zone.name];
      
      setSelectedRegions(updatedRegions);
      setShowCountriesForRegion(zone.name);
      updateTerritoryData(newCountries, updatedRegions);
      generateAISuggestions(newCountries, zone);
    }
  };

  const toggleExclusionRegion = (zone: any) => {
    const currentExclusions = data.territorySettings?.excludedTerritories || [];
    const isRegionSelected = selectedExclusionRegions.includes(zone.name);

    if (isRegionSelected) {
      // Deselect region - remove all countries from exclusion
      const updatedExclusions = currentExclusions.filter((country: string) => 
        !zone.countries.includes(country)
      );
      const updatedRegions = selectedExclusionRegions.filter(r => r !== zone.name);
      
      setSelectedExclusionRegions(updatedRegions);
      updateExclusionData(updatedExclusions);
    } else {
      // Select region - add all countries to exclusion
      const newExclusions = [...new Set([...currentExclusions, ...zone.countries])];
      const updatedRegions = [...selectedExclusionRegions, zone.name];
      
      setSelectedExclusionRegions(updatedRegions);
      updateExclusionData(newExclusions);
    }
  };

  const removeCountryTag = (country: string) => {
    const currentCountries = data.territorySettings?.selectedCountries || [];
    const updatedCountries = currentCountries.filter((c: string) => c !== country);
    
    // Check if this affects any selected regions
    const updatedRegions = selectedRegions.filter(regionName => {
      const region = geographicZones.find(z => z.name === regionName);
      return region ? region.countries.every(c => updatedCountries.includes(c)) : false;
    });
    
    setSelectedRegions(updatedRegions);
    updateTerritoryData(updatedCountries, updatedRegions);
  };

  const removeExclusionTag = (country: string) => {
    const currentExclusions = data.territorySettings?.excludedTerritories || [];
    const updatedExclusions = currentExclusions.filter((c: string) => c !== country);
    
    // Check if this affects any selected exclusion regions
    const updatedRegions = selectedExclusionRegions.filter(regionName => {
      const region = geographicZones.find(z => z.name === regionName);
      return region ? region.countries.every(c => updatedExclusions.includes(c)) : false;
    });
    
    setSelectedExclusionRegions(updatedRegions);
    updateExclusionData(updatedExclusions);
  };

  const toggleCountry = (country: string) => {
    if (data.territorySettings?.globalLicense) return;

    const currentCountries = data.territorySettings?.selectedCountries || [];
    const updatedCountries = currentCountries.includes(country)
      ? currentCountries.filter((c: string) => c !== country)
      : [...currentCountries, country];

    // Update region selections based on country changes
    const updatedRegions = geographicZones
      .filter(zone => zone.countries.every(c => updatedCountries.includes(c)))
      .map(zone => zone.name);

    setSelectedRegions(updatedRegions);
    updateTerritoryData(updatedCountries, updatedRegions);
  };

  const toggleExcludedCountry = (country: string) => {
    const currentExclusions = data.territorySettings?.excludedTerritories || [];
    const updatedExclusions = currentExclusions.includes(country)
      ? currentExclusions.filter((c: string) => c !== country)
      : [...currentExclusions, country];

    updateExclusionData(updatedExclusions);
  };

  const updateTerritoryData = (countries: string[], regions: string[]) => {
    onChange({
      ...data,
      territorySettings: {
        ...data.territorySettings,
        selectedCountries: countries,
        selectedRegions: regions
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

  const generateAISuggestions = (countries: string[], zone?: any) => {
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
          suggestedAdjustment: zone?.adjustment || Math.floor(Math.random() * 40) - 20,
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
                  selectedRegions: checked ? [] : data.territorySettings?.selectedRegions || [],
                  excludedTerritories: checked ? [] : data.territorySettings?.excludedTerritories || []
                }
              })}
            />
          </div>
        </CardContent>
      </Card>

      {data.territorySettings?.globalLicense === false && (
        <>
          {/* Geographic Zones */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MapPin className="h-5 w-5 text-green-600" />
                Geographic Zones Selection
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600 mb-4">
                Select entire regions to automatically include all countries within that zone.
              </p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {geographicZones.map((zone) => {
                  const isSelected = selectedRegions.includes(zone.name);
                  return (
                    <TooltipProvider key={zone.name}>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Button
                            variant="outline"
                            onClick={() => toggleRegion(zone)}
                            className={`p-4 h-auto flex flex-col items-center gap-2 transition-all ${
                              isSelected 
                                ? 'ring-2 ring-blue-500 bg-blue-50 border-blue-300' 
                                : zone.color
                            } hover:opacity-80`}
                            disabled={data.territorySettings?.globalLicense}
                          >
                            <div className="font-semibold text-center text-xs leading-tight">
                              {zone.name}
                            </div>
                            <Badge variant="secondary" className="text-xs">
                              {zone.countries.length} countries
                            </Badge>
                            {zone.adjustment !== 0 && (
                              <div className="flex items-center gap-1 text-xs">
                                <Info className="h-3 w-3" />
                                {zone.adjustment > 0 ? '+' : ''}{zone.adjustment}%
                              </div>
                            )}
                          </Button>
                        </TooltipTrigger>
                        <TooltipContent>
                          <div className="max-w-xs">
                            <p className="font-semibold mb-1">{zone.name}</p>
                            <p className="text-xs mb-2">Includes: {zone.countries.slice(0, 5).join(', ')}{zone.countries.length > 5 ? '...' : ''}</p>
                            {zone.adjustment !== 0 && (
                              <p className="text-xs">Default adjustment: {zone.adjustment > 0 ? '+' : ''}{zone.adjustment}% based on regional market conditions</p>
                            )}
                          </div>
                        </TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                  );
                })}
              </div>

              {/* Show countries for selected regions - this is the fix for persistence */}
              {selectedRegions.length > 0 && (
                <div className="mt-6">
                  <h4 className="font-semibold mb-3">Countries in Selected Regions</h4>
                  <div className="space-y-3">
                    {selectedRegions.map((regionName) => {
                      const zone = geographicZones.find(z => z.name === regionName);
                      if (!zone) return null;
                      
                      return (
                        <div key={regionName} className="border rounded-lg p-4 bg-gray-50">
                          <div className="flex items-center justify-between mb-2">
                            <h5 className="font-medium text-sm">{regionName}</h5>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => toggleRegion(zone)}
                              className="text-xs"
                            >
                              Remove Region
                            </Button>
                          </div>
                          <div className="flex flex-wrap gap-2">
                            {zone.countries.map((country) => (
                              <Badge key={country} variant="secondary" className="text-xs">
                                {country}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Selected Countries Tags */}
          {data.territorySettings?.selectedCountries?.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Selected Countries ({data.territorySettings.selectedCountries.length})</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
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
              </CardContent>
            </Card>
          )}

          {/* Individual Countries */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Search className="h-5 w-5 text-purple-600" />
                Individual Countries Selection
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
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
                Explicitly exclude specific countries from licensing, even if selected in regions or globally.
              </p>
              
              {/* Exclusion Regions */}
              <div className="space-y-3">
                <Label className="text-sm font-medium">Exclude Entire Regions</Label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                  {geographicZones.map((zone) => {
                    const isSelected = selectedExclusionRegions.includes(zone.name);
                    return (
                      <Button
                        key={zone.name}
                        variant="outline"
                        size="sm"
                        onClick={() => toggleExclusionRegion(zone)}
                        className={`text-xs ${
                          isSelected 
                            ? 'ring-2 ring-red-500 bg-red-50 border-red-300 text-red-700' 
                            : 'text-gray-600 hover:bg-red-50'
                        }`}
                        disabled={data.territorySettings?.globalLicense}
                      >
                        {zone.name}
                      </Button>
                    );
                  })}
                </div>
              </div>
              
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

          {/* AI-Powered Pricing Suggestions */}
          {aiSuggestions?.activated && (
            <Card className="bg-gradient-to-r from-blue-50 to-purple-50 border-blue-200">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Zap className="h-5 w-5 text-blue-600" />
                  AI-Powered Pricing Suggestions
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-start gap-2 p-3 bg-blue-100 rounded-lg">
                  <Zap className="h-5 w-5 text-blue-600 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-blue-800">
                      💡 AI Valuation activated. Adjustments calculated based on IP category, region's economic outlook, legal risks, and buyer demand.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {aiSuggestions.adjustments.slice(0, 6).map((adjustment: any, index: number) => (
                    <div key={index} className="p-3 bg-white rounded-lg border border-gray-200">
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-medium text-sm">{adjustment.country}</span>
                        <Badge variant={adjustment.suggestedAdjustment >= 0 ? "default" : "secondary"} className="text-xs">
                          <Zap className="h-3 w-3 mr-1" />
                          {adjustment.suggestedAdjustment >= 0 ? '+' : ''}{adjustment.suggestedAdjustment}%
                        </Badge>
                      </div>
                      <p className="text-xs text-gray-600">{adjustment.reasoning}</p>
                      <div className="text-xs text-gray-500 mt-1">
                        Confidence: {adjustment.confidence}%
                      </div>
                    </div>
                  ))}
                </div>

                {/* Rule Impacts Calculator */}
                <Card className="bg-white border border-gray-200">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-2 mb-3">
                      <Calculator className="h-4 w-4 text-purple-600" />
                      <h4 className="font-semibold text-sm">Rule Impacts Calculator</h4>
                      <TooltipProvider>
                        <Tooltip>
                          <TooltipTrigger>
                            <Info className="h-4 w-4 text-gray-400" />
                          </TooltipTrigger>
                          <TooltipContent>
                            <p className="max-w-xs text-xs">
                              Includes AI-calculated tax regime burden, IP enforcement strength, creative market value, and buyer access metrics.
                            </p>
                          </TooltipContent>
                        </Tooltip>
                      </TooltipProvider>
                    </div>
                    <div className="grid grid-cols-3 gap-4 text-center">
                      <div>
                        <div className="text-lg font-bold text-purple-600">{aiSuggestions.ruleImpacts.complexity}</div>
                        <div className="text-xs text-gray-600">Rule Complexity</div>
                      </div>
                      <div>
                        <div className="text-lg font-bold text-green-600">{aiSuggestions.ruleImpacts.marketAppeal}</div>
                        <div className="text-xs text-gray-600">Market Appeal</div>
                      </div>
                      <div>
                        <div className="text-lg font-bold text-blue-600">{aiSuggestions.ruleImpacts.valuationImpact}</div>
                        <div className="text-xs text-gray-600">Valuation Impact</div>
                      </div>
                    </div>
                    <p className="text-xs text-gray-500 mt-3 text-center">
                      This price reflects IP type × licensing rules × market impact.
                    </p>
                  </CardContent>
                </Card>
              </CardContent>
            </Card>
          )}
        </>
      )}
    </div>
  );
};
