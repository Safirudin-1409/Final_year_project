import React from 'react';
import { Flame, Scale, TrendingUp, Apple } from 'lucide-react';

const ResultDisplay = ({ prediction }) => {
    const {
        food_name,
        confidence,
        calories,
        portion_size,
        nutritional_info,
        top_predictions
    } = prediction;

    return (
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
            {/* Header */}
            <div className="bg-gradient-to-r from-purple-500 to-pink-500 p-6 text-white">
                <h2 className="text-2xl font-bold mb-2">{food_name}</h2>
                <div className="flex items-center space-x-2">
                    <div className="bg-white/20 rounded-full px-3 py-1">
                        <span className="text-sm font-medium">
                            {(confidence * 100).toFixed(1)}% confident
                        </span>
                    </div>
                </div>
            </div>

            {/* Main Stats */}
            <div className="p-6 space-y-6">
                {/* Calories */}
                <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-xl p-4 border border-orange-200">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                            <div className="bg-orange-500 rounded-lg p-2">
                                <Flame className="w-6 h-6 text-white" />
                            </div>
                            <div>
                                <p className="text-sm text-gray-600">Total Calories</p>
                                <p className="text-3xl font-bold text-orange-600">
                                    {Math.round(calories)}
                                </p>
                            </div>
                        </div>
                        <div className="text-right">
                            <p className="text-sm text-gray-600">Portion Size</p>
                            <p className="text-lg font-semibold text-gray-800">{portion_size}g</p>
                        </div>
                    </div>
                </div>

                {/* Macronutrients */}
                <div>
                    <h3 className="text-lg font-semibold text-gray-800 mb-3 flex items-center">
                        <Apple className="w-5 h-5 mr-2 text-green-500" />
                        Nutritional Breakdown
                    </h3>

                    <div className="grid grid-cols-2 gap-4">
                        {/* Protein */}
                        <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
                            <p className="text-sm text-gray-600 mb-1">Protein</p>
                            <p className="text-2xl font-bold text-blue-600">
                                {nutritional_info.protein}g
                            </p>
                        </div>

                        {/* Carbs */}
                        <div className="bg-yellow-50 rounded-lg p-4 border border-yellow-200">
                            <p className="text-sm text-gray-600 mb-1">Carbs</p>
                            <p className="text-2xl font-bold text-yellow-600">
                                {nutritional_info.carbohydrates}g
                            </p>
                        </div>

                        {/* Fat */}
                        <div className="bg-purple-50 rounded-lg p-4 border border-purple-200">
                            <p className="text-sm text-gray-600 mb-1">Fat</p>
                            <p className="text-2xl font-bold text-purple-600">
                                {nutritional_info.fat}g
                            </p>
                        </div>

                        {/* Fiber */}
                        <div className="bg-green-50 rounded-lg p-4 border border-green-200">
                            <p className="text-sm text-gray-600 mb-1">Fiber</p>
                            <p className="text-2xl font-bold text-green-600">
                                {nutritional_info.fiber}g
                            </p>
                        </div>
                    </div>
                </div>

                {/* Alternative Predictions */}
                {top_predictions && top_predictions.length > 1 && (
                    <div>
                        <h3 className="text-lg font-semibold text-gray-800 mb-3 flex items-center">
                            <TrendingUp className="w-5 h-5 mr-2 text-purple-500" />
                            Alternative Predictions
                        </h3>

                        <div className="space-y-2">
                            {top_predictions.slice(1, 4).map((pred, index) => (
                                <div
                                    key={index}
                                    className="flex items-center justify-between bg-gray-50 rounded-lg p-3"
                                >
                                    <span className="text-sm font-medium text-gray-700 capitalize">
                                        {pred.class.replace(/_/g, ' ')}
                                    </span>
                                    <div className="flex items-center space-x-2">
                                        <div className="w-24 bg-gray-200 rounded-full h-2">
                                            <div
                                                className="bg-gradient-to-r from-purple-500 to-pink-500 h-2 rounded-full transition-all duration-500"
                                                style={{ width: `${pred.confidence * 100}%` }}
                                            />
                                        </div>
                                        <span className="text-sm text-gray-600 w-12 text-right">
                                            {(pred.confidence * 100).toFixed(1)}%
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* Disclaimer */}
                <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                    <p className="text-xs text-gray-600 text-center">
                        ⚠️ Nutritional values are estimates based on standard serving sizes.
                        Consult a nutritionist for precise dietary advice.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default ResultDisplay;
