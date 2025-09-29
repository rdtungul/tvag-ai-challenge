import { BookOpen, Target, Lightbulb, ChevronRight } from 'lucide-react';
import { journeyGuides } from '../data/influencerData';

const JourneyGuide = ({ specialty, onClose }) => {
  const guide = journeyGuides[specialty];

  if (!guide) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-end sm:items-center justify-center sm:p-4 z-50">
      <div className="bg-white rounded-t-2xl sm:rounded-2xl max-w-3xl w-full h-[85vh] sm:max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-gray-200 p-4 sm:p-6">
          <div className="flex justify-between items-start">
            <div className="flex-1">
              <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-1">{guide.title}</h2>
              <p className="text-sm sm:text-base text-gray-600">Start your journey in {specialty}</p>
            </div>
            <button
              onClick={onClose}
              className="text-gray-500 hover:text-gray-700"
            >
              ✕
            </button>
          </div>
        </div>

        <div className="p-4 sm:p-6 space-y-6 sm:space-y-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <Target className="w-5 h-5 text-blue-600" />
              <h3 className="text-base sm:text-lg font-semibold text-gray-900">Step-by-Step Journey</h3>
            </div>
            <div className="space-y-3">
              {guide.steps.map((step, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <div className="flex-shrink-0 w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-sm font-semibold">
                    {index + 1}
                  </div>
                  <p className="text-sm sm:text-base text-gray-700 pt-1">{step}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center space-x-2 mb-4">
              <Lightbulb className="w-5 h-5 text-amber-600" />
              <h3 className="text-base sm:text-lg font-semibold text-gray-900">Pro Tips</h3>
            </div>
            <div className="bg-amber-50 rounded-xl p-4 sm:p-5">
              <ul className="space-y-3">
                {guide.tips.map((tip, index) => (
                  <li key={index} className="flex items-start space-x-2">
                    <ChevronRight className="w-4 h-4 text-amber-600 mt-0.5 flex-shrink-0" />
                    <span className="text-sm sm:text-base text-gray-700">{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="bg-gray-50 rounded-xl p-4 sm:p-5">
            <div className="flex items-center space-x-2 mb-2 sm:mb-3">
              <BookOpen className="w-4 h-4 sm:w-5 sm:h-5 text-gray-600" />
              <h3 className="font-semibold text-gray-900 text-sm sm:text-base">Remember</h3>
            </div>
            <p className="text-xs sm:text-sm text-gray-600">
              Building influence takes time and consistency. Focus on providing value to your audience,
              stay authentic to your voice, and engage genuinely with your community. Success doesn't
              happen overnight, but with dedication and the right strategy, you can build a meaningful
              presence in the {specialty} space.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JourneyGuide;