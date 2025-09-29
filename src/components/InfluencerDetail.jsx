import { X, ExternalLink, Users, TrendingUp, Sparkles } from 'lucide-react';

const InfluencerDetail = ({ influencer, onClose }) => {
  if (!influencer) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-end sm:items-center justify-center sm:p-4 z-50">
      <div className="bg-white rounded-t-2xl sm:rounded-2xl max-w-2xl w-full h-[85vh] sm:max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-gray-200 p-4 sm:p-6 flex justify-between items-center">
          <h2 className="text-xl sm:text-2xl font-bold text-gray-900">Influencer Profile</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-4 sm:p-6 space-y-4 sm:space-y-6">
          <div className="flex flex-col sm:flex-row items-center sm:space-x-6 space-y-4 sm:space-y-0">
            <img
              src={influencer.avatar}
              alt={influencer.name}
              className="w-20 h-20 sm:w-24 sm:h-24 rounded-full border-4 border-gray-200"
            />
            <div className="flex-1 text-center sm:text-left">
              <div className="flex flex-col sm:flex-row items-center sm:space-x-3 mb-2">
                <h3 className="text-xl sm:text-2xl font-bold text-gray-900">{influencer.name}</h3>
                <span className="text-lg sm:text-xl font-semibold text-gray-500">
                  #{influencer.rank}
                </span>
              </div>
              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs sm:text-sm font-medium bg-blue-100 text-blue-800">
                {influencer.specialty}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2 sm:gap-4 p-3 sm:p-4 bg-gray-50 rounded-xl">
            <div className="text-center">
              <div className="flex items-center justify-center mb-1">
                <Users className="w-4 h-4 sm:w-5 sm:h-5 text-gray-600" />
              </div>
              <div className="text-lg sm:text-xl font-bold text-gray-900">{influencer.followers}</div>
              <div className="text-xs text-gray-500">Followers</div>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center mb-1">
                <TrendingUp className="w-4 h-4 sm:w-5 sm:h-5 text-gray-600" />
              </div>
              <div className="text-lg sm:text-xl font-bold text-gray-900">{influencer.engagement}</div>
              <div className="text-xs text-gray-500">Engagement</div>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center mb-1">
                <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-gray-600" />
              </div>
              <div className="text-lg sm:text-xl font-bold text-gray-900">{influencer.topContent.length}</div>
              <div className="text-xs text-gray-500">Top Content</div>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-gray-900 mb-2 sm:mb-3">About</h4>
            <p className="text-sm sm:text-base text-gray-600 leading-relaxed">{influencer.bio}</p>
          </div>

          <div>
            <h4 className="font-semibold text-gray-900 mb-2 sm:mb-3">Top Content</h4>
            <div className="flex flex-wrap gap-1.5 sm:gap-2">
              {influencer.topContent.map((content, index) => (
                <span
                  key={index}
                  className="px-2.5 sm:px-3 py-1 sm:py-1.5 bg-gray-100 text-gray-700 rounded-full text-xs sm:text-sm"
                >
                  {content}
                </span>
              ))}
            </div>
          </div>

          <a
            href={influencer.channelUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full flex items-center justify-center space-x-2 bg-black text-white py-3 px-6 rounded-full hover:bg-gray-800 transition-colors"
          >
            <span className="font-medium">Visit Channel</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>
    </div>
  );
};

export default InfluencerDetail;