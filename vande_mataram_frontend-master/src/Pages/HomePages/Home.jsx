import React, { useEffect, useState } from 'react';
import heroimg from '../../assets/Backgrounds/home.jpg';
import ActivitiesSection from './Activities';
import AboutSection from './AboutSection';
import PillarsSection from './PillerSection';
import NewsSection from './NewsPage';
import VolunteerSection from './VolunterSection';
import axios from '../../service/apii';

const HomePage = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  const [youtubeEmbedURL, setYoutubeEmbedURL] = useState('');
  const [youtubeTitle, setYoutubeTitle] = useState(''); // <-- Added new state for title
  const [heroImageURL, setBg] = useState('');

  // 🔧 Utility function to extract and build embed link
  const extractYouTubeEmbedUrl = (url) => {
    try {
      const parsedUrl = new URL(url);

      if (parsedUrl.hostname === 'youtu.be') {
        const videoID = parsedUrl.pathname.slice(1);
        return `https://www.youtube.com/embed/${videoID}`;
      }

      if (parsedUrl.hostname.includes('youtube.com')) {
        const videoID = new URLSearchParams(parsedUrl.search).get('v');
        if (videoID) {
          return `https://www.youtube.com/embed/${videoID}`;
        }
      }
    } catch (err) {
      console.error('Invalid YouTube URL:', url);
    }
    return '';
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get('home_bg/');
        const you_res = await axios.get('u_link/');

        if (you_res.data.length > 0) {
          const firstItem = you_res.data[0];
          const embedURL = extractYouTubeEmbedUrl(firstItem.video_link);
          setYoutubeEmbedURL(embedURL);
          setYoutubeTitle(firstItem.title || 'Watch our journey'); // <-- Fallback title
        }

        if (res.data.length > 0) {
          setBg(res.data[0].bg);
        }
      } catch (error) {
        console.error('Error fetching background or YouTube link:', error);
        setBg(heroimg); // fallback image
      }
    };

    fetchData();
  }, []);

  return (
    <>
      {/* Main Hero Section */}
      <div
        className="relative h-screen bg-cover bg-center flex items-center justify-center text-center"
        style={{ backgroundImage: `url("${heroImageURL}")` }}
      >
        <div className="absolute inset-0 bg-black opacity-50"></div>

        <main className="relative z-10 max-w-4xl mx-auto px-4 mt-50">
          <h1 className="text-2xl tracking-tight font-extrabold text-white sm:text-4xl md:text-5xl">
            <span className="block My Custom Font">
              A Free Residential Gurukulam Nurturing Holistic Growth Through Value-Based Education
            </span>
          </h1>

          {/* Play Button + Dynamic Title */}
          {youtubeEmbedURL && (
            <div className="mt-14 flex flex-col items-center justify-center text-center">
              <button
                onClick={openModal}
                className="flex items-center justify-center w-16 h-16 md:w-20 md:h-20 bg-white/20 rounded-full border-2 border-white/50 hover:bg-white/30 transition-all duration-300 group"
                aria-label="Watch video"
              >
                <svg
                  className="w-8 h-8 text-white transform transition-transform duration-300 group-hover:scale-110"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z"
                    clipRule="evenodd"
                  />
                </svg>
              </button>
              <h1 className="mt-4 text-white text-base sm:text-lg font-semibold">
                {youtubeTitle}
              </h1>
            </div>
          )}
        </main>
      </div>

      {/* Other Sections */}
      <AboutSection />
      <ActivitiesSection />
      <PillarsSection />
      <NewsSection />
      <VolunteerSection />

      {/* Video Modal */}
      {isModalOpen && (
        <div
          className="fixed inset-0 bg-black/80 flex items-center justify-center z-50"
          onClick={closeModal}
        >
          <div
            className="relative w-full max-w-3xl aspect-video bg-black"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={closeModal}
              className="absolute -top-2 -right-2 w-8 h-8 bg-white text-black rounded-full text-lg font-bold flex items-center justify-center z-50"
              aria-label="Close video player"
            >
              &times;
            </button>
            <iframe
              src={youtubeEmbedURL}
              title="YouTube video player"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="w-full h-full"
            ></iframe>
          </div>
        </div>
      )}
    </>
  );
};

export default HomePage;
