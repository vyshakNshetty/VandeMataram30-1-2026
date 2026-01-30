// src/pages/NewsDetailPage.jsx

import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import axios from "../../service/apii";
import { ExternalLink, ZoomIn, X } from "lucide-react";

// Utility function
const ensureHttps = (url) => {
  if (!url) return "";
  if (url.startsWith("http://") || url.startsWith("https://")) return url;
  return `https://${url}`;
};

// --- Image Modal Component ---
const ImageModal = ({ imageUrl, newsName, onClose }) => {
  if (!imageUrl) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black bg-opacity-75 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="relative bg-white rounded-lg shadow-2xl overflow-hidden max-w-4xl w-full"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-2 right-2 p-2 bg-white rounded-full text-gray-800 hover:bg-gray-200 z-10"
        >
          <X className="w-6 h-6" />
        </button>

        <div className="flex justify-center items-center p-4">
          <img
            src={imageUrl}
            alt={newsName}
            className="max-h-[90vh] max-w-full object-contain"
          />
        </div>

        <div className="p-3 bg-gray-100 text-center text-sm font-medium text-gray-700">
          {newsName}
        </div>
      </div>
    </div>
  );
};

// --- Photo Grid Component ---
const RelatedPhotos = ({ images, newsName, onImageClick }) => {
  if (!images || images.length === 0) return null;

  return (
    <div className="mt-10">
      <h3 className="text-2xl font-bold text-gray-800 mb-6 pb-2 border-b">
        News Related Photos
      </h3>
      
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {images.map((img, index) => (
          <div key={img.id || index} className="relative group">
            <div 
              className="aspect-square w-full overflow-hidden rounded-lg cursor-pointer bg-gray-100"
              onClick={() => onImageClick(img.images)}
            >
              <img
                src={img.images}
                alt={`${newsName} - Photo ${index + 1}`}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              
              {/* Overlay on hover */}
              <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
              
              {/* Zoom icon on hover */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="bg-white/90 p-2 rounded-full">
                  <ZoomIn className="w-5 h-5 text-gray-700" />
                </div>
              </div>
            </div>
            
            {/* Photo number badge */}
            {/* <div className="absolute top-2 left-2 bg-black/70 text-white text-xs px-2 py-1 rounded">
              {index + 1}
            </div> */}
          </div>
        ))}
      </div>
    </div>
  );
};

// --- News Detail Page ---
const NewsDetailPage = () => {
  const { newsId } = useParams();
  const [newsDetail, setNewsDetail] = useState(null);
  const [activeImage, setActiveImage] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchDetail = async () => {
      try {
        const result = await axios.get(`/news/${newsId}/`);
        const detail = Array.isArray(result.data)
          ? result.data[0]
          : result.data;

        setNewsDetail(detail);
        // Set first image as active if available
        if (detail.image_section?.[0]?.images) {
          setActiveImage(detail.image_section[0].images);
        } else if (detail.image) {
          setActiveImage(detail.image);
        }
      } catch (err) {
        console.error(err);
        setError("Failed to load news.");
      } finally {
        setLoading(false);
      }
    };

    fetchDetail();
  }, [newsId]);

  if (loading)
    return (
      <div className="text-center py-20 text-xl font-semibold text-gray-600">
        Loading news detail...
      </div>
    );

  if (error)
    return (
      <div className="text-center py-20 text-xl font-semibold text-red-600">
        {error}
      </div>
    );

  if (!newsDetail)
    return (
      <div className="text-center py-20 text-xl font-semibold text-gray-600">
        News not found.
      </div>
    );

  const formattedDate = new Date(newsDetail.date).toLocaleDateString(
    "en-US",
    { year: "numeric", month: "long", day: "numeric" }
  );

  const safeHyperlink = ensureHttps(newsDetail.hyperlink);
  
  // Get all images and limit to maximum 5
  const allImages = newsDetail.image_section || [];
  const hasMainImage = newsDetail.image && !allImages.find(img => img.images === newsDetail.image);
  
  // Combine images and limit to maximum 5
  let combinedImages = [];
  
  if (hasMainImage) {
    // Add main image first, then additional images up to 4 more
    combinedImages = [
      { id: 'main', images: newsDetail.image },
      ...allImages.slice(0, 4)
    ];
  } else {
    // Use only image_section images, limit to 5
    combinedImages = allImages.slice(0, 5);
  }
  
  // Ensure we only show up to 5 images
  const displayImages = combinedImages.slice(0, 5);

  const handleImageClick = (imageUrl) => {
    setActiveImage(imageUrl);
    setIsModalOpen(true);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-20 pb-12 min-h-screen">
      {/* Back Button */}
      <Link
        to="/news"
        className="inline-flex items-center text-blue-600 hover:text-blue-700 mb-6 font-medium"
      >
        ← Back to All News
      </Link>

      {/* Main Two-Column Layout */}
      <div className="flex flex-col-reverse md:grid md:grid-cols-3 md:gap-8">
        {/* LEFT COLUMN - Title, Date, Description */}
        <div className="md:col-span-2">
          <h1 className="text-3xl md:text-4xl font-extrabold mb-4">
            {newsDetail.news_name}
          </h1>

          <p className="text-gray-500 mb-6 border-b pb-3">
            Published: {formattedDate}
          </p>

          <div className="text-gray-700 leading-relaxed mb-8">
            {newsDetail.description}
          </div>
        </div>

        {/* RIGHT COLUMN - Main Featured Image */}
        <div className="md:col-span-1 mt-8 md:mt-0">
          <div className="relative w-full h-64 overflow-hidden rounded-lg shadow-xl group">
            <img
              src={activeImage || newsDetail.image}
              alt={newsDetail.news_name}
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
            />

            {/* Overlay */}
            <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-40 transition-opacity duration-300"></div>

            {/* Buttons */}
            <div className="absolute inset-0 flex flex-col items-center justify-center space-y-3 opacity-0 group-hover:opacity-100 transition-all">
              {/* Zoom Button */}
              {(activeImage || newsDetail.image) && (
                <button
                  onClick={() => setIsModalOpen(true)}
                  className="inline-flex items-center bg-gray-100 text-gray-800 font-bold py-2 px-5 rounded-full hover:bg-gray-200"
                >
                  <ZoomIn className="w-4 h-4 mr-2" />
                  View Picture
                </button>
              )}

              {/* Visit Link Button - Only if hyperlink exists */}
              {safeHyperlink && (
                <a
                  href={safeHyperlink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center bg-blue-500 text-white font-bold py-2 px-5 rounded-full hover:bg-blue-600"
                >
                  <ExternalLink className="w-4 h-4 mr-2" />
                  Visit Source
                </a>
              )}
            </div>
          </div>

          {/* Photo count info */}
          {displayImages.length > 0 && (
            <p className="text-sm text-gray-500 mt-2 text-center">
              Showing {displayImages.length} of {allImages.length + (hasMainImage ? 1 : 0)} photos
            </p>
          )}
        </div>
      </div>

      {/* Related Photos Grid - Displayed below description */}
      {displayImages.length > 0 && (
        <RelatedPhotos 
          images={displayImages} 
          newsName={newsDetail.news_name}
          onImageClick={handleImageClick}
        />
      )}

      {/* Image Modal */}
      {isModalOpen && (
        <ImageModal
          imageUrl={activeImage}
          newsName={newsDetail.news_name}
          onClose={() => setIsModalOpen(false)}
        />
      )}
    </div>
  );
};

export default NewsDetailPage;