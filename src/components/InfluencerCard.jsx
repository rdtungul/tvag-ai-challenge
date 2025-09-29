import { ExternalLink, Users, TrendingUp } from 'lucide-react';

const InfluencerCard = ({ influencer, onClick }) => {
  return (
    <div
      onClick={() => onClick(influencer)}
      className="bg-white border border-gray-200 rounded-xl p-6 hover:border-gray-300 transition-all cursor-pointer hover:shadow-lg"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-4">
          <img
            src={influencer.avatar}
            alt={influencer.name}
            className="w-14 h-14 rounded-full border-2 border-gray-100"
          />
          <div>
            <h3 className="font-semibold text-lg text-gray-900">{influencer.name}</h3>
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
              {influencer.specialty}
            </span>
          </div>
        </div>
        <div className="text-right">
          <div className="text-2xl font-bold text-gray-900">#{influencer.rank}</div>
        </div>
      </div>

      <p className="text-gray-600 text-sm line-clamp-2 mb-4">{influencer.bio}</p>

      <div className="flex items-center justify-between text-sm">
        <div className="flex items-center space-x-4">
          <span className="flex items-center text-gray-500">
            <Users className="w-4 h-4 mr-1" />
            {influencer.followers}
          </span>
          <span className="flex items-center text-gray-500">
            <TrendingUp className="w-4 h-4 mr-1" />
            {influencer.engagement}
          </span>
        </div>
        <a
          href={influencer.channelUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center text-blue-600 hover:text-blue-700"
          onClick={(e) => e.stopPropagation()}
        >
          <ExternalLink className="w-4 h-4" />
        </a>
      </div>
    </div>
  );
};

export default InfluencerCard;