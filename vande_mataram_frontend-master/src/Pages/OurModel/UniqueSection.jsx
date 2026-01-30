import React, { useState } from 'react';
import { useEffect } from 'react';
import axios from '../../service/apii';
const UniqueFeaturesSection = () => {
  const uniqueFeatures = [
    'Value-based curriculum rooted in Indian tradition',
    'Organic farming, cooking, self-reliance skills',
    'Emphasis on Samskrutham and Indian knowledge systems',
    'Theatre, storytelling, and expressive arts',
    'Daily yoga, pranayama, and Dhyana practices',
    'Emphasis on spiritual ecology and sustainable living',
    'Career guidance rooted in dharmic self-discovery',
    'Close mentor-student relationships',
    'Blending Gurukula wisdom with modern academia',
  ];
const [volunteerExperiences,setexperience]=useState([]);

useEffect(()=>{
  const fetchData=async()=>{
    try{
      const res=await axios.get('/volunteer_experience/')
      setexperience(res.data)
    }
    catch(error){
      alert(error)
    }
  }
  fetchData();
},[])

  // const volunteerExperiences = [
  //   {
  //     name: "Manju C",
  //     city: "Hubballi",
  //     years: "3 years",
  //     experience:
  //       "Participating in the Vidyavarna project was a life-changing experience. Seeing schools transform through art that carries meaningful messages showed me the power of creative service."
  //   },
  //   {
  //     name: "Pavan G",
  //     city: "Vijayapur",
  //     years: "2 years",
  //     experience:
  //       "By involving myself in volunteering activities with Vandematram Gurukulam, I not only give service but also receive spiritual and cultural growth, while developing interest in subjects like Math and learning through discipline and values."
  //   },
  //   {
  //     name: "Nithish R",
  //     city: "Shivamogga",
  //     years: "3 years",
  //     experience:
  //       "I just started to do seva with Vande mataram gurukulam from past 3years, and also i did one year seva as a full timer in Vande Mataram Gurukulam. It was a great opportunity to me. When i joined with Vande Mataram Gurukulam team, first i learned Discipline which is important thing in our life. And also i participated in Viveka Bharatha programmes and Vidyavarna Painting Events etc.. it was really wonderfull experience in my life"
  //   },
  //   {
  //     name: "Bhavani K G",
  //     city: "Bangalore",
  //     years: "4 years",
  //     experience:
  //       "Volunteering at Vandemataram Gurukula was a meaningful experience. I helped in small ways during the early days with planning, fundraising, and managing social media. I also joined in events and activities, which gave me good exposure and helped me learn and grow."
  //   },
  //   {
  //     name: "Tarun Sathya",
  //     city: "-",
  //     years: "Core Volunteer since Inception",
  //     experience:
  //       "The experience here has been enriching and gave me a platform to serve the society. In the era of MONEY MAKING, Vande Maataram Gurukulam instead focuses on MAN MAKING. If you need to express yourself for the benefit of the society then this is the right place!"
  //   },
  //   {
  //     name: "Aishwarya - Chartered Accountant",
  //     city: "-",
  //     years: "Core Volunteer since Inception",
  //     experience:
  //       "I was involved in the activities of Adrishya, the platform where I learnt money is not the only thing that contributes to society. The time of youth can make everything happen and contribute even more. The samskara the children have, the independence, the skills taught—everything made me want to be a child again to learn there. Volunteering at Adrishya and Gurukula gave me confidence and satisfaction. I will always be grateful for the opportunity to serve."
  //   },
  //   {
  //     name: "Basavakiran Auradkar - B.E in Mechanical Engineering",
  //     city: "-",
  //     years: "Core Volunteer since Inception",
  //     experience:
  //       "My journey with Adrishya began in 2020 during the pandemic. Starting with ‘My Soldier, My Pride’, Adrishya grew into a platform to honour war heroes and freedom fighters. Leading activities here strengthened my leadership, deepened my historical knowledge, and taught me selfless service. Swami Vivekananda’s quote, “They alone live who live for others,” was lived every day in this organisation. This journey shaped me into who I am today."
  //   },
  // ];

  const [expandedIndexes, setExpandedIndexes] = useState([]);

  const toggleReadMore = (index) => {
    setExpandedIndexes((prev) =>
      prev.includes(index)
        ? prev.filter((i) => i !== index)
        : [...prev, index]
    );
  };

  return (
    <div>
      {/* Features Section */}
      <section className="bg-gray-50 py-10 sm:py-14">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-4xl font-semibold text-gray-900 sm:text-4xl">
              What Makes Our Gurukula Unique
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-4">
            {uniqueFeatures.map((feature, index) => (
              <div key={index} className="flex items-start">
                <span className="text-yellow-500 mr-3 mt-1 text-base">&#9679;</span>
                <p className="text-base text-gray-900 leading-7">{feature}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Volunteer Testimonials Section */}
      <section className="bg-yellow-400 py-10 sm:py-14">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-semibold text-gray-900 sm:text-4xl">
              Volunteer Experiences
            </h2>
            <p className="mt-4 text-base text-gray-800 leading-7 max-w-2xl mx-auto">
              Hear from those who've been part of our journey
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {volunteerExperiences.map((volunteer, index) => {
              const isExpanded = expandedIndexes.includes(index);
              const city =
                volunteer.city && volunteer.city.trim() !== "-"
                  ? volunteer.city
                  : "-";
              const shouldShowToggle = volunteer.experience.length > 280;

              return (
                <div
                  key={index}
                  className="bg-white p-5 rounded-xl shadow-md hover:shadow-lg transition-shadow flex flex-col justify-between"
                >
                  <div>
                    <p
                      className={`text-gray-800 leading-7 mb-3 text-sm sm:text-base ${
                        isExpanded ? '' : 'line-clamp-4'
                      }`}
                      style={{ whiteSpace: 'pre-line' }}
                    >
                      "{volunteer.experience}"
                    </p>

                    {shouldShowToggle && (
                      <button
                        className="text-sm font-semibold text-yellow-600 hover:underline focus:outline-none"
                        onClick={() => toggleReadMore(index)}
                        aria-expanded={isExpanded}
                        aria-controls={`testimonial-${index}`}
                      >
                        {isExpanded ? 'Read Less' : 'Read More'}
                      </button>
                    )}
                  </div>

                 <div className="mt-5 text-right">
  <p className="font-semibold text-gray-900 text-sm sm:text-base">
    — {volunteer.name}
  </p>
  <p className="text-xs sm:text-sm text-gray-800">
    {volunteer.role}
  </p>
  <p className="text-xs sm:text-sm text-gray-500">
    {volunteer.city}, Volunteer {volunteer.years_of_experience}
  </p>
</div>

                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};

export default UniqueFeaturesSection;
