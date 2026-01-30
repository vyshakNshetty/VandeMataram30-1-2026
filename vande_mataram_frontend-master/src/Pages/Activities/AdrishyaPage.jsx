// src/components/AdrishyaSection.jsx
import React, { useEffect, useState } from 'react';
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import adrishyaLogo from '../../assets/adrishiyalogo/AdrishyaLogo.png';
import axios from '../../service/apii';
import volunteerImage from '../../assets/images/volenteers.png';

const sliderSettings = {
  dots: false,
  infinite: true,
  speed: 1000,
  slidesToShow: 3,
  slidesToScroll: 1,
  autoplay: true,
  autoplaySpeed: 2500,
  pauseOnHover: true,
  responsive: [
    { breakpoint: 1024, settings: { slidesToShow: 2 } },
    { breakpoint: 640, settings: { slidesToShow: 1 } }
  ]
};

const AdrishyaSection = () => {
  const [activitiesData, setActivitiesData] = useState([]);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
    contribution: ''
  });
  const [showPreview, setShowPreview] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get('/adrishya/activities/');
        setActivitiesData(res.data);
      } catch (error) {
        alert(error);
      }
    };
    fetchData();
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // Open the preview modal instead of submitting immediately
  const handleSubmit = (e) => {
    e.preventDefault();
    setShowPreview(true);
  };

  // Confirm submission — send POST request with keys matching backend
  const handleConfirm = async () => {
    setLoading(true);
    try {
      const payload = {
        name: formData.name,
        email: formData.email,
        des: formData.message,
        how_you_contribute: formData.contribution,
      };
      await axios.post('adrishya_Volunteers_msg/', payload);
      alert('Thank you for your interest in volunteering! We will contact you soon.');
      setFormData({
        name: '',
        email: '',
        message: '',
        contribution: ''
      });
      setShowPreview(false);
    } catch (error) {
      alert('Something went wrong. Please try again.');
    }
    setLoading(false);
  };

  // Cancel preview modal
  const handleCancel = () => {
    setShowPreview(false);
  };

  return (
    <div className="font-sans max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 bg-gradient-to-b from-yellow-50 to-white">

      {/* Adrishya Logo Section */}
      <div className="mb-16 sm:mb-20 text-center">
        <img 
          src={adrishyaLogo} 
          alt="Adrishya Logo" 
          className="mx-auto w-48 sm:w-56 md:w-64 lg:w-72 h-auto drop-shadow-md"
        />
      </div>

      {/* Our Journey Section */}
      <div className="bg-white rounded-2xl shadow-lg p-6 sm:p-8 mb-16 sm:mb-20 border border-yellow-200">
        <h2 className="text-3xl md:text-4xl font-bold text-yellow-700 mb-6 text-center">
          Our Journey
        </h2>
        <p className="text-lg text-gray-700 leading-relaxed text-justify">
          Adrishya was born from a simple yet powerful idea: to channel the vibrant 
          energy of youth towards nation-building. What began as a small group of 
          friends passionate about seva (selfless service) has grown into a dynamic 
          movement of volunteers dedicated to preserving and promoting India's cultural 
          and spiritual heritage. Through our diverse initiatives, we aim to awaken 
          social consciousness, foster environmental responsibility, and instill a 
          sense of national pride in the next generation.
        </p>
      </div>

      {/* Our Initiatives Section */}
      <div className="mb-16 sm:mb-20">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-yellow-700 mb-10">
          Our Initiatives
        </h2>
        <div className="space-y-8">
          {activitiesData.map((activity, index) => (
            <div 
              key={index} 
              className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 border border-yellow-100"
            >
              <p className="text-gray-700 mb-4">
                <span className="font-bold text-yellow-700">{activity.title} - </span>
                {activity.des}
              </p>
              <Slider {...sliderSettings}>
                {(Array.isArray(activity.image) ? activity.image : [activity.image]).map((img, i) => (
                  <div key={i} className="px-2">
                    <div className="w-full h-40 rounded-lg shadow-md overflow-hidden border-2 border-yellow-200">
                      <img 
                        src={img} 
                        alt={`${activity.title} ${i + 1}`} 
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                ))}
              </Slider>
            </div>
          ))}
        </div>
      </div>

      {/* Volunteer Section */}
      <div className="bg-gradient-to-r from-yellow-100 to-yellow-200 rounded-2xl shadow-xl p-6 sm:p-8 mb-16 sm:mb-20 border-2 border-yellow-300">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-yellow-800 mb-10">
          Join as a Volunteer
        </h2>
        <div className="mb-10">
          <img
            src={volunteerImage}
            alt="Volunteer group"
            className="w-full h-64 sm:h-72 object-cover rounded-xl shadow-md border-4 border-yellow-400"
          />
        </div>
        <form className="max-w-2xl mx-auto" onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
            <input 
              type="text" 
              name="name"
              placeholder="Your Name" 
              value={formData.name}
              onChange={handleInputChange}
              className="w-full p-3.5 border border-yellow-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent bg-yellow-50"
              required
            />
            <input 
              type="email" 
              name="email"
              placeholder="Your Email" 
              value={formData.email}
              onChange={handleInputChange}
              className="w-full p-3.5 border border-yellow-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent bg-yellow-50"
              required
            />
          </div>
          <textarea 
            placeholder="Write your message..." 
            name="message"
            rows="4" 
            value={formData.message}
            onChange={handleInputChange}
            className="w-full p-3.5 border border-yellow-300 rounded-lg mb-5 focus:ring-2 focus:ring-yellow-500 focus:border-transparent bg-yellow-50"
          ></textarea>
          <textarea 
            placeholder="How you want to contribute?" 
            name="contribution"
            rows="3" 
            value={formData.contribution}
            onChange={handleInputChange}
            className="w-full p-3.5 border border-yellow-300 rounded-lg mb-6 focus:ring-2 focus:ring-yellow-500 focus:border-transparent bg-yellow-50"
            required
          ></textarea>
          <div className="text-center">
            <button 
              type="submit" 
              className="bg-yellow-500 hover:bg-yellow-600 text-white font-bold py-3.5 px-10 rounded-full transition duration-300 shadow-md hover:shadow-lg transform hover:-translate-y-1"
              disabled={loading}
            >
              {loading ? 'Submitting...' : 'Submit'}
            </button>
            <p className="text-sm text-yellow-800 mt-5">
              After submission, you will receive a WhatsApp message from our bot with a Google Form link for the final steps.
            </p>
          </div>
        </form>
      </div>

      {/* Preview Modal */}
      {showPreview && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 px-4">
          <div className="bg-white rounded-lg shadow-lg max-w-md w-full p-6">
            <h3 className="text-xl font-bold mb-4 text-yellow-700">Please Confirm Your Details</h3>
            <div className="mb-4 space-y-2 text-gray-800">
              <p><strong>Name:</strong> {formData.name}</p>
              <p><strong>Email:</strong> {formData.email}</p>
              <p><strong>Message:</strong> {formData.message || '-'}</p>
              <p><strong>Contribution:</strong> {formData.contribution}</p>
            </div>
            <div className="flex justify-end space-x-4">
              <button 
                onClick={handleCancel} 
                className="px-4 py-2 rounded-md border border-yellow-500 text-yellow-500 hover:bg-yellow-50 transition"
                disabled={loading}
              >
                Cancel
              </button>
              <button 
                onClick={handleConfirm} 
                className="px-4 py-2 rounded-md bg-yellow-500 text-white font-bold hover:bg-yellow-600 transition"
                disabled={loading}
              >
                {loading ? 'Submitting...' : 'Confirm'}
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default AdrishyaSection;
