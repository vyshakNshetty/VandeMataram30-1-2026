import React, { useState } from 'react';
import CountUp from 'react-countup';
import { useInView } from 'react-intersection-observer';
import axios from '../../service/apii';
import volu from '../../assets/images/volu.png';

const VolunteerSection = () => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.3,
  });

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    des: '',
    phone_number:''
  });

  // console.log(formData)

  const [status, setStatus] = useState(null); // success or error
  const [showPreview, setShowPreview] = useState(false); // controls modal

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSendClick = (e) => {
    e.preventDefault();
    setShowPreview(true); // show preview modal
  };

  const handleConfirmSubmit = async () => {
    setShowPreview(false);
    try {
      await axios.post('/Volunteers_msg/', formData);
      // console.log('submitting'+formData)
      setStatus('success');
      setFormData({ name: '', email: '', des: '',phone_number:'' });
    } catch (err) {
      console.error('Submission error:', err);
      setStatus('error');
    }
  };

  return (
    <section ref={ref} className="bg-yellow-500 py-7 sm:py-10 relative" id='valent'>
      <div className="max-w-6xl mx-auto px-6 lg:px-8 py-2">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          {/* Image */}
          <div className="bg-white p-3 rounded-2xl shadow-xl">
            <img
              src={volu}
              alt="Group of happy volunteers"
              className="rounded-xl w-full h-full object-cover lg:h-[450px]"
            />
          </div>

          {/* Counter & Form */}
          <div className="text-white">
            <h2 className="text-3xl sm:text-4xl font-bold">
              Join our young force of{' '}
              <span className="block mt-2">
                {inView ? <CountUp start={0} end={10000} duration={3} separator="," /> : '0'}+
                <span className="text-3xl sm:text-4xl font-medium"> Volunteers</span>
              </span>
            </h2>

            <form onSubmit={handleSendClick} className="mt-8 space-y-4">
              <div>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  className="w-full bg-transparent border-b-2 border-white/50 placeholder-white/100 text-white focus:outline-none focus:border-white transition-colors py-2"
                  required
                />
              </div>
              <div>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  className="w-full bg-transparent border-b-2 border-white/50 placeholder-white/100 text-white focus:outline-none focus:border-white transition-colors py-2"
                  required
                />
              </div>
              <div>
              
                <input
                  type="text"
                  name="phone_number"
                  value={formData.phone_number}
                  onChange={handleChange}
                  placeholder="Enter Your Phone Number   **optional"
                  className="w-full bg-transparent border-b-2 border-white/50 placeholder-white/40 text-white focus:outline-none focus:border-white transition-colors py-2"
                  
                />
              </div>
              <div>
                <textarea
                  name="des"
                  value={formData.des}
                  onChange={handleChange}
                  rows="3"
                  placeholder="Write your message"
                  className="w-full bg-transparent border-b-2 border-white/50 placeholder-white/100 text-white focus:outline-none focus:border-white transition-colors py-2"
                  required
                ></textarea>
              </div>
              <div>
                <button
                  type="submit"
                  className="inline-block bg-white text-yellow-500 font-bold py-3 px-8 rounded-md shadow-lg hover:bg-gray-100 transition-colors"
                >
                  SEND
                </button>
              </div>
            </form>

            {/* Status Message */}
            {status === 'success' && (
              <p className="text-green-100 mt-4">✅ Thank you for volunteering!</p>
            )}
            {status === 'error' && (
              <p className="text-red-200 mt-4">❌ Something went wrong. Please try again.</p>
            )}
          </div>
        </div>
      </div>

      {/* Modal Preview */}
      {showPreview && (
        <div className="fixed inset-0 bg-black/60 flex justify-center items-center z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-md shadow-xl">
            <h3 className="text-lg font-semibold mb-4 text-gray-800">📝 Preview Your Submission</h3>
            <div className="space-y-2 text-gray-700">
              <p><strong>Name:</strong> {formData.name}</p>
              <p><strong>Email:</strong> {formData.email}</p>
              <p><strong>Description:</strong> {formData.des}</p>
              <p><strong>Phone:</strong> {formData?.phone_number || '--------'} </p>
            </div>
            <div className="mt-6 flex justify-end space-x-3">
              <button
                onClick={() => setShowPreview(false)}
                className="px-4 py-2 bg-gray-200 text-gray-700 rounded hover:bg-gray-300"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmSubmit}
                className="px-4 py-2 bg-yellow-500 text-white rounded hover:bg-yellow-600"
              >
                Confirm & Send
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default VolunteerSection;
