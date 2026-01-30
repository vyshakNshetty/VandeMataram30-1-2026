// src/components/NewsSection.jsx
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from '../../service/apii'; // Ensure this path is correct
import { ArrowRight } from 'lucide-react'; 

// Utility function to ensure the hyperlink works for external sites
const ensureHttps = (url) => {
    if (!url) return '';
    if (url.startsWith('http://') || url.startsWith('https://')) {
        return url;
    }
    return `https://${url}`;
};

// --- News Card for the Homepage (HomeNewsCard) ---
const HomeNewsCard = ({ id, image_section = [], news_name, date, description, hyperlink }) => {
  const formattedDate = date
    ? new Date(date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
    : 'Date N/A';

  const safeHyperlink = ensureHttps(hyperlink);

  // ✅ Safe image access
  const imageUrl = image_section?.[0]?.images || "/no-image.png"; // fallback image

  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden transition-shadow duration-300 hover:shadow-xl hover:translate-y-[-2px]">

      {safeHyperlink ? (
        <a href={safeHyperlink} target="_blank" rel="noopener noreferrer" className="block">
          <img src={imageUrl} alt={news_name} className="w-full h-40 object-cover" />
        </a>
      ) : (
        <Link to={`/news/${id}`} className="block">
          <img src={imageUrl} alt={news_name} className="w-full h-40 object-cover" />
        </Link>
      )}

      <div className="p-5">
        <p className="text-sm text-blue-600 font-medium mb-2">{formattedDate}</p>

        <Link to={`/news/${id}`}>
          <h3 className="text-xl font-bold text-gray-800 line-clamp-2 hover:text-blue-700 transition-colors">
            {news_name}
          </h3>
        </Link>

        <p className="mt-2 text-gray-600 text-sm line-clamp-2">{description}</p>

        <Link
          to={`/news/${id}`}
          className="mt-3 inline-block font-bold text-blue-600 hover:text-blue-700 transition-colors text-sm"
        >
          Read More...
        </Link>
      </div>
    </div>
  );
};

// --- Main News Section Component ---
const NewsSection = () => {
    const [latestNews, setLatestNews] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchLatestNews = async () => {
            try {
                setLoading(true);
                const result = await axios.get('/news/');
                // Sort by date and slice the first 3
                const sortedNews = result.data.sort((a, b) => new Date(b.date) - new Date(a.date));
                setLatestNews(sortedNews.slice(0, 3));
            } catch (err) {
                setError("Failed to load latest news.");
                console.error("Error fetching news:", err);
            } finally {
                setLoading(false);
            }
        };
        fetchLatestNews();
    }, []);

    if (loading) {
        return <div className="text-center py-10 text-lg text-gray-500">Loading latest news...</div>;
    }
    if (error) {
        return <div className="text-center py-10 text-lg text-red-500">{error}</div>;
    }

    return (
        // Aggressively reduced padding for minimal vertical space
        <section className="py-6 sm:py-10 bg-gray-200"> 
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                
                {/* TOP HEADER */}
                <div className="text-center mb-6"> {/* Reduced bottom margin to mb-6 */}
                    <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">Latest News</h2> 
                    <p className="mt-2 max-w-2xl mx-auto text-lg text-gray-600">
                        Stay updated with our recent events, achievements, and upcoming activities.
                    </p>
                </div>

                {latestNews.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {latestNews.map((newsItem) => (
                            <HomeNewsCard key={newsItem.id} {...newsItem} />
                        ))}
                    </div>
                ) : (
                    <p className="text-center text-xl text-gray-600">No recent news available.</p>
                )}

                {/* BOTTOM BUTTON: Links to the All News Page */}
                <div className="mt-6 text-center"> {/* Reduced top margin to mt-6 */}
                    <Link
                        to="/news"
                        className="inline-flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-full text-white bg-yellow-500 hover:bg-yellow-600 transition duration-300 shadow-md"
                    >
                        View All News <ArrowRight className="ml-2 h-5 w-5" />
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default NewsSection;