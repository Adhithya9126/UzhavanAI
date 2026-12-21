import React, { useState } from 'react';
import { AlertTriangle, DollarSign, Droplets, MessageCircle, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';
import {
  CLIMATE_ZONES,
  SEASONS,
  SOIL_TYPES,
  evaluateCropRecommendations,
  type CropRecommendationResult,
} from '../utils/cropRecommendations';
import { FarmerContextManager } from '../utils/farmerContext';
import type { Farmer } from '../types';

interface FormState {
  landSize: number;
  landUnit: Farmer['landUnit'];
  climateZone: string;
  soilType: string;
  budget: number;
  season: string;
}

const MAX_SLIDER_BUDGET = 50000;

const CropRecommendations: React.FC = () => {
  const [formData, setFormData] = useState<FormState>(() => {
    const saved = FarmerContextManager.load();
    return {
      landSize: saved?.landSize ?? 5,
      landUnit: saved?.landUnit ?? 'hectares',
      climateZone: saved?.climateZone ?? '',
      soilType: saved?.soilType ?? '',
      budget: saved?.budgetRange ?? 5000,
      season: saved?.season ?? '',
    };
  });

  const [evaluation, setEvaluation] = useState<CropRecommendationResult | null>(null);
  const [submittedCriteria, setSubmittedCriteria] = useState<FormState | null>(null);
  const [formError, setFormError] = useState('');

  const runEvaluation = (criteria: FormState) => {
    if (!Number.isFinite(criteria.landSize) || criteria.landSize <= 0) {
      setFormError('Enter a land size greater than 0.');
      return;
    }

    setFormError('');
    setSubmittedCriteria({ ...criteria });
    FarmerContextManager.save({
      ...(FarmerContextManager.load() ?? {}),
      landSize: criteria.landSize,
      landUnit: criteria.landUnit,
      climateZone: criteria.climateZone,
      soilType: criteria.soilType,
      budgetRange: criteria.budget,
      season: criteria.season,
    });
    setEvaluation(
      evaluateCropRecommendations(
        criteria.landSize,
        criteria.landUnit,
        criteria.climateZone,
        criteria.soilType,
        criteria.budget,
        criteria.season,
      ),
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    runEvaluation(formData);
  };

  const handleApplyMinimumBudget = () => {
    if (!submittedCriteria || evaluation?.minimumRequiredBudget === null || evaluation?.minimumRequiredBudget === undefined) {
      return;
    }

    const alignedBudget = Math.min(
      MAX_SLIDER_BUDGET,
      Math.max(500, Math.ceil(evaluation.minimumRequiredBudget / 500) * 500),
    );
    const updated = { ...submittedCriteria, budget: alignedBudget };
    setFormData(updated);
    runEvaluation(updated);
  };

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'Low': return 'text-green-600 bg-green-100';
      case 'Medium': return 'text-yellow-600 bg-yellow-100';
      case 'High': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getDemandColor = (demand: string) => {
    switch (demand) {
      case 'High': return 'text-green-600';
      case 'Medium': return 'text-yellow-600';
      case 'Low': return 'text-red-600';
      default: return 'text-gray-600';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Crop Recommendation Tool</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Get personalized crop suggestions based on your land, climate, and budget
          </p>
          <p className="mt-3 text-sm text-gray-500">
            Example rules and USD cost estimates only; confirm real planting and budget decisions with local experts.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Form Section */}
          <div className="bg-white rounded-xl shadow-lg p-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-6">Farm Information</h2>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="land-size" className="block text-sm font-medium text-gray-700 mb-2">
                  Land Size
                </label>
                <div className="flex gap-4">
                  <input
                    type="number"
                    id="land-size"
                    value={formData.landSize || ''}
                    onChange={(e) => setFormData({ ...formData, landSize: Number(e.target.value) })}
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    min="0.1"
                    step="0.1"
                    required
                  />
                  <select
                    id="land-unit"
                    aria-label="Land unit"
                    value={formData.landUnit}
                    onChange={(e) => setFormData({ ...formData, landUnit: e.target.value as Farmer['landUnit'] })}
                    className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  >
                    <option value="hectares">Hectares</option>
                    <option value="acres">Acres</option>
                  </select>
                </div>
                {formError && (
                  <p role="alert" className="mt-2 text-sm text-red-600">{formError}</p>
                )}
              </div>

              <div>
                <label htmlFor="climate-zone" className="block text-sm font-medium text-gray-700 mb-2">
                  Climate Zone
                </label>
                <select
                  id="climate-zone"
                  value={formData.climateZone}
                  onChange={(e) => setFormData({ ...formData, climateZone: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  required
                >
                  <option value="">Select climate zone</option>
                  {CLIMATE_ZONES.map((zone) => (
                    <option key={zone} value={zone}>{zone}</option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="soil-type" className="block text-sm font-medium text-gray-700 mb-2">
                  Soil Type
                </label>
                <select
                  id="soil-type"
                  value={formData.soilType}
                  onChange={(e) => setFormData({ ...formData, soilType: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  required
                >
                  <option value="">Select soil type</option>
                  {SOIL_TYPES.map((type) => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="budget" className="block text-sm font-medium text-gray-700 mb-2">
                  Budget Range: ${formData.budget.toLocaleString()}
                </label>
                <input
                  id="budget"
                  type="range"
                  min="500"
                  max={MAX_SLIDER_BUDGET}
                  step="500"
                  value={formData.budget}
                  onChange={(e) => setFormData({ ...formData, budget: Number(e.target.value) })}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
                />
                <div className="flex justify-between text-sm text-gray-500 mt-1">
                  <span>$500</span>
                  <span>${MAX_SLIDER_BUDGET.toLocaleString()}</span>
                </div>
              </div>

              <div>
                <label htmlFor="season" className="block text-sm font-medium text-gray-700 mb-2">
                  Planting Season
                </label>
                <select
                  id="season"
                  value={formData.season}
                  onChange={(e) => setFormData({ ...formData, season: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  required
                >
                  <option value="">Select season</option>
                  {SEASONS.map((season) => (
                    <option key={season} value={season}>{season}</option>
                  ))}
                </select>
              </div>

              <button
                type="submit"
                className="w-full bg-green-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-green-700 transition-colors"
              >
                Get Recommendations
              </button>
            </form>
          </div>

          {/* Results Section */}
          <div className="space-y-6">
            {evaluation && evaluation.recommendations.length > 0 && submittedCriteria ? (
              <>
                <div>
                  <h2 className="text-2xl font-semibold text-gray-900">Recommended Crops</h2>
                  <p className="mt-1 text-sm text-gray-600">
                    Top {evaluation.recommendations.length} of {evaluation.conditionMatchCount} condition{' '}
                    {evaluation.conditionMatchCount === 1 ? 'match' : 'matches'} for{' '}
                    {submittedCriteria.landSize} {submittedCriteria.landUnit} · {submittedCriteria.climateZone} ·{' '}
                    {submittedCriteria.soilType} soil · {submittedCriteria.season}
                  </p>
                </div>
                {evaluation.recommendations.map((crop) => (
                  <div key={crop.id} className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="text-xl font-semibold text-gray-900">{crop.name}</h3>
                        <p className="text-gray-600">{crop.variety}</p>
                      </div>
                      <div className="text-right">
                        <div className="flex items-center text-green-600 font-semibold">
                          <TrendingUp className="h-4 w-4 mr-1" />
                          {crop.profitability}% Profitability
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 mb-4">
                      <div>
                        <p className="text-sm text-gray-600">Planting Period</p>
                        <p className="font-semibold">{crop.plantingPeriod}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Harvest Period</p>
                        <p className="font-semibold">{crop.harvestPeriod}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Expected Yield</p>
                        <p className="font-semibold">{crop.expectedYield.toLocaleString()} kg/ha</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Investment Required</p>
                        <p className="font-semibold">${crop.investmentRequired.toLocaleString()}</p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div className="flex items-center">
                          <Droplets className="h-4 w-4 text-blue-500 mr-1" />
                          <span className="text-sm">{crop.waterRequirement} Water</span>
                        </div>
                        <div className={`flex items-center ${getDemandColor(crop.marketDemand)}`}>
                          <DollarSign className="h-4 w-4 mr-1" />
                          <span className="text-sm">{crop.marketDemand} Demand</span>
                        </div>
                      </div>
                      <div className={`px-3 py-1 rounded-full text-sm font-medium ${getRiskColor(crop.riskLevel)}`}>
                        <AlertTriangle className="h-3 w-3 inline mr-1" />
                        {crop.riskLevel} Risk
                      </div>
                    </div>
                  </div>
                ))}
              </>
            ) : evaluation && evaluation.recommendations.length === 0 && submittedCriteria ? (
              <div className="bg-white rounded-xl shadow-lg p-8 text-center space-y-4">
                {evaluation.conditionMatchCount > 0 && evaluation.minimumRequiredBudget !== null ? (
                  <>
                    <p className="text-gray-700 font-medium">
                      {evaluation.conditionMatchCount} example{' '}
                      {evaluation.conditionMatchCount === 1 ? 'crop matches' : 'crops match'} your climate,
                      soil, and season, starting at ${evaluation.minimumRequiredBudget.toLocaleString()} for{' '}
                      {submittedCriteria.landSize} {submittedCriteria.landUnit}.
                    </p>
                    <p className="text-sm text-gray-600">
                      Increase your budget or reduce the planted area to see the matching options.
                    </p>
                    {evaluation.minimumRequiredBudget <= MAX_SLIDER_BUDGET && (
                      <button
                        type="button"
                        onClick={handleApplyMinimumBudget}
                        className="inline-flex items-center px-4 py-2 bg-green-600 text-white text-sm font-semibold rounded-lg hover:bg-green-700 transition-colors"
                      >
                        Set budget to $
                        {Math.max(500, Math.ceil(evaluation.minimumRequiredBudget / 500) * 500).toLocaleString()}
                      </button>
                    )}
                  </>
                ) : (
                  <p className="text-gray-600">
                    No suitable crops matched these example rules. Try another climate, soil, or season.
                  </p>
                )}
              </div>
            ) : (
              <div className="bg-white rounded-xl shadow-lg p-8 text-center">
                <p className="text-gray-600 mb-4">
                  Fill out the form to get personalized crop recommendations
                </p>
                <div className="w-32 h-32 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                  <TrendingUp className="h-16 w-16 text-green-600" />
                </div>
              </div>
            )}

            {evaluation && submittedCriteria && (
              <div className="bg-white rounded-xl shadow-md border border-green-200 p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <p className="font-medium text-gray-900">Want tailored follow-up advice?</p>
                  <p className="text-sm text-gray-600">
                    Your current farm conditions are saved for this browser session.
                  </p>
                </div>
                <Link
                  to="/chat"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-green-50 text-green-800 border border-green-200 font-semibold text-sm hover:bg-green-100 transition-colors"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Discuss in AI Helper
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CropRecommendations;