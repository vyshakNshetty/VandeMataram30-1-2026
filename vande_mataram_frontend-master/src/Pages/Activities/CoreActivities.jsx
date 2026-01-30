import React, { useEffect, useState } from 'react';
import axios from '../../service/apii';

const CoreActivitiesSection = () => {
  const [activitiesData, setActivitiesData] = useState([]);
  const [expandedIndex, setExpandedIndex] = useState(null);
  const WORD_LIMIT = 20;

  useEffect(() => {
    async function fetchData() {
      try {
        const res = await axios.get('/gukulam_activities/');
        setActivitiesData(
          res.data.map((activity, idx) => ({
            ...activity,
            des: activity.des || '',
            key: idx
          }))
        );
      } catch {
        setActivitiesData([
          // fallback data here
        ]);
      }
    }
    fetchData();
  }, []);

  const toggleExpand = (index) => {
    setExpandedIndex(prevIndex => (prevIndex === index ? null : index));
  };

  const wordCount = text => (text || '').split(' ').filter(Boolean).length;

  return (
    <section className="bg-gray-100 py-20 font-sans">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-4xl font-bold text-gray-800 font-heading -mt-8">
            Core Activities at Gurukulam
          </h2>
          <p className="mt-4 text-lg text-gray-600 max-w-3xl mx-auto">
            Our daily and weekly routines cultivate the head, heart, and hands of every child through immersive, value-based practices.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {activitiesData.map((activity, idx) => {
            const isExpanded = expandedIndex === idx;
            const isLong = wordCount(activity.des) > WORD_LIMIT;
            const displayText = isExpanded || !isLong
              ? activity.des
              : activity.des.split(' ').slice(0, WORD_LIMIT).join(' ') + '...';

            return (
              <div
                key={activity.title + idx}
                className="bg-white rounded-lg shadow-md group hover:shadow-xl transition-shadow duration-300 transform hover:-translate-y-2 relative"
              >
                <img
                  src={activity.image}
                  alt={activity.title}
                  className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-800 font-heading mb-3">
                    {activity.title}
                  </h3>
                  <div className="relative">
                    <p className="text-gray-700 text-base leading-relaxed transition-all duration-500 ease-in-out">
                      {displayText}
                    </p>

                    {!isExpanded && isLong && (
                      <div className="absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-white to-transparent pointer-events-none"></div>
                    )}

                    {isLong && (
                      <button
                        onClick={() => toggleExpand(idx)}
                        className="mt-2 text-indigo-600 hover:text-indigo-800 font-semibold focus:outline-none transition-colors duration-300 flex items-center"
                      >
                        {isExpanded ? 'Read Less' : 'Read More'}
                        <span className="ml-1 inline-block transform transition-transform duration-300">
                          {isExpanded ? '▲' : '▼'}
                        </span>
                      </button>
                    )}
                  </div>
                </div>

                {/* Overlay with pointer-events-none to allow clicks */}
                <div className="absolute inset-0  opacity-0 group-hover:opacity-10 transition-opacity duration-300 rounded-lg pointer-events-none"></div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default CoreActivitiesSection;
