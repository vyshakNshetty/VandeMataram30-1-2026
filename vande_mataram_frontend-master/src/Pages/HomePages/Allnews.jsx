// src/pages/AllNewsPage.jsx
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from '../../service/apii';

// Utility function to ensure the hyperlink works for external sites
const ensureHttps = (url) => {
    if (!url) return '';
    if (url.startsWith('http://') || url.startsWith('https://')) {
        return url;
    }
    return `https://${url}`;
};

// --- News Card Component ---
const NewsCard = ({ id, image_section, news_name, date, description, hyperlink }) => {
    const formattedDate = new Date(date).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    });
    const safeHyperlink = ensureHttps(hyperlink);

    return (
        <div className="bg-white rounded-lg shadow-md overflow-hidden transition-shadow duration-300 hover:shadow-xl hover:scale-[1.01] transform">
            {safeHyperlink ? (
                <a href={safeHyperlink} target="_blank" rel="noopener noreferrer" className="block">
                    <img src={image_section[0].images} alt={news_name} className="w-full h-48 object-cover" />
                </a>
            ) : (
                <Link to={`/news/${id}`} className="block">
                    <img src={image_section[0].images} alt={news_name} className="w-full h-48 object-cover" />
                </Link>
            )}
            <div className="p-5">
                <p className="text-sm text-yellow-600 font-semibold mb-1">{formattedDate}</p>
                <Link to={`/news/${id}`}>
                    <h3 className="text-xl font-bold text-gray-800 line-clamp-2">{news_name}</h3>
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

// --- All News Page Component ---
const AllNewsPage = () => {
    const [newsData, setNewsData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchAllNews = async () => {
            try {
                setLoading(true);
                const result = await axios.get('/news/');
                setNewsData(result.data);
            } catch (err) {
                setError("Failed to load all news content.");
                console.error("Error fetching news:", err);
            } finally {
                setLoading(false);
            }
        };
        fetchAllNews();
    }, []);

    if (loading) {
        return <div className="text-center py-20 text-xl font-semibold text-gray-600">Loading all news...</div>;
    }

    if (error) {
        return <div className="text-center py-20 text-xl font-semibold text-red-600">{error}</div>;
    }

    return (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-16 pb-10 sm:pb-16 mt-4 sm:mt-10 min-h-screen">
            {/* Sticky Back Button and Header */}
            <div className="sticky top-17 z-45 bg-white bg-opacity-95 backdrop-blur border-b border-gray-200 py-4 mb-6">
                <div className="flex items-center justify-between max-w-7xl mx-auto px-4 sm:px-6">
                    <Link
                        to="/"
                        className="inline-flex items-center text-blue-600 hover:text-blue-700 transition-colors font-medium"
                    >
                        <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                        </svg>
                        Back to Home
                    </Link>
                    <h1 className="text-lg sm:text-xl font-bold text-gray-800">
                        All News & Announcements
                    </h1>
                </div>
            </div>

            {/* News Grid */}
            {newsData.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {newsData.map((newsItem) => (
                        <NewsCard key={newsItem.id} {...newsItem} />
                    ))}
                </div>
            ) : (
                <p className="text-center text-xl text-gray-600">No news items found.</p>
            )}
        </section>
    );
};

export default AllNewsPage;
