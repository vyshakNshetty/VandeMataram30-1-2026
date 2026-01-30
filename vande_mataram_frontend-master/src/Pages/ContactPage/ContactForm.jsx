import React, { useState } from "react";
import axios from '../../service/api'; // adjust import path as needed
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

// Fix default marker icons in React Leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

const ContactFormSection = () => {
  const position = [15.618756596508069, 74.89408863267478];
  const mapsUrl = "https://maps.app.goo.gl/Xt4yj1SQywSEJqM36";
  const addressText = "Thimmapur-M-Tadakod, Khanapur-M-Tadakod, Karnataka 581105";

  // Form state
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Submit handler
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Basic validation
    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.subject.trim() ||
      !formData.message.trim()
    ) {
      alert("Please fill in all fields.");
      return;
    }

    setLoading(true);

    try {
      await axios.post("/messages/", formData);
      alert("Message sent successfully!");
      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
      });
    } catch (error) {
      alert("Something went wrong while sending the message. Please try again later.");
      console.error(error);
    }

    setLoading(false);
  };

  return (
    <section className="bg-white py-20 font-sans overflow-x-hidden">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-stretch">
          {/* Left Column: Contact Form */}
          <div className="flex flex-col justify-start min-h-[500px]">
            <h2 className="text-2xl font-bold text-gray-800 font-heading mb-6">
              Send us a Message
            </h2>
            <form onSubmit={handleSubmit} className="flex flex-col flex-grow">
              <div className="space-y-5 flex-grow">
                <input
                  type="text"
                  name="name"
                  id="name"
                  placeholder="Your Name"
                  className="w-full p-4 border border-gray-300 rounded-md focus:ring-yellow-500 focus:border-yellow-500"
                  value={formData.name}
                  onChange={handleChange}
                  maxLength={70}
                  required
                />
                <input
                  type="email"
                  name="email"
                  id="email"
                  placeholder="Your Email"
                  className="w-full p-4 border border-gray-300 rounded-md focus:ring-yellow-500 focus:border-yellow-500"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
                <input
                  type="text"
                  name="subject"
                  id="subject"
                  placeholder="Subject"
                  className="w-full p-4 border border-gray-300 rounded-md focus:ring-yellow-500 focus:border-yellow-500"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                />
                <textarea
                  name="message"
                  id="message"
                  rows="6"
                  placeholder="Message"
                  className="w-full p-4 border border-gray-300 rounded-md focus:ring-yellow-500 focus:border-yellow-500"
                  value={formData.message}
                  onChange={handleChange}
                  required
                ></textarea>
              </div>
              <div className="mt-6">
                <button
                  type="submit"
                  className="w-full md:w-auto bg-yellow-400 text-gray-800 font-bold py-3 px-8 rounded-md hover:bg-yellow-500 transition duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                  disabled={loading}
                >
                  {loading ? "Sending..." : "SEND MESSAGE"}
                </button>
              </div>
            </form>
          </div>

          {/* Right Column: Map and Contact Info */}
          <div className="flex flex-col min-h-[500px]">
            <div className="flex-grow h-[400px] rounded-md overflow-hidden">
              <MapContainer
                center={position}
                zoom={15}
                style={{ height: "100%", width: "100%" }}
              >
                <TileLayer
                  attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                <Marker position={position}>
                  <Popup>
                    <div className="space-y-1">
                      <div className="font-semibold">VM Gurukulam</div>
                      <div className="text-sm">{addressText}</div>
                      <a
                        href={mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-yellow-600 underline text-sm"
                      >
                        Open in Google Maps
                      </a>
                    </div>
                  </Popup>
                </Marker>
              </MapContainer>
            </div>

            {/* Contact Details */}
            <div className="mt-6 flex-grow-0 text-gray-600 text-sm leading-relaxed">
              <p>
                <span className="font-bold">Address:</span> {addressText} •{" "}
                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-yellow-600 underline"
                >
                  Open in Google Maps
                </a>
              </p>
              <p>
                <span className="font-bold">Email:</span>{" "}
                <a
                  href="mailto:vmgurukulam.acc@gmail.com"
                  className="text-yellow-600 underline"
                >
                  vmgurukulam.acc@gmail.com
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactFormSection;
