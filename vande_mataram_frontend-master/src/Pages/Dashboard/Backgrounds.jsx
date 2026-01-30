import React, { useState, useEffect } from "react";
import axios from "../../service/api";

const SECTIONS = [
  { label: "Home", key: "home", endpoint: "home_bg/" },
  { label: "Our Model", key: "ourmodel", endpoint: "ourmodel_bg/" },
  { label: "Activities", key: "activities", endpoint: "activities_bg/" },
  { label: "Gallery", key: "gallery", endpoint: "gallery_bg/" },
  { label: "Support Us", key: "supportus", endpoint: "supportus_bg/" },
  { label: "About", key: "about", endpoint: "about_bg/" },
  { label: "Contact", key: "contact", endpoint: "contact_bg/" },
];

const BackgroundSection = ({ section }) => {
  const [bgData, setBgData] = useState(null);
  const [imageFile, setImageFile] = useState(null);
  const [loading, setLoading] = useState(false);

  // 🎥 YouTube fields
  const [youtubeData, setYoutubeData] = useState(null);
  const [youtubeLink, setYoutubeLink] = useState("");
  const [youtubeTitle, setYoutubeTitle] = useState("");

  // 📥 Fetch background image
  const fetchBg = async () => {
    try {
      const res = await axios.get(section.endpoint);
      setBgData(res.data?.[0] || null);
    } catch (err) {
      console.error(`Error fetching ${section.label}:`, err);
    }
  };

  // 📥 Fetch YouTube data (only for home)
  const fetchYoutubeLink = async () => {
    if (section.key !== "home") return;
    try {
      const res = await axios.get("u_link/");
      const data = res.data?.[0] || null;
      setYoutubeData(data);
      setYoutubeLink(data?.video_link || "");
      setYoutubeTitle(data?.title || "");
    } catch (err) {
      console.error("Error fetching YouTube link:", err);
    }
  };

  useEffect(() => {
    fetchBg();
    fetchYoutubeLink();
  }, []);

  // 🖼️ Handle image upload selection
  const handleFileChange = (e) => {
    setImageFile(e.target.files[0]);
  };

  // 🎥 Handle YouTube inputs
  const handleYoutubeChange = (e) => {
    setYoutubeLink(e.target.value);
  };

  const handleYoutubeTitleChange = (e) => {
    setYoutubeTitle(e.target.value);
  };

  // 🚀 Handle upload/update
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // 🖼️ Upload / Update background image
      if (imageFile) {
        const formData = new FormData();
        formData.append("bg", imageFile);

        if (bgData) {
          await axios.put(`${section.endpoint}${bgData.id}/`, formData, {
            headers: { "Content-Type": "multipart/form-data" },
          });
          alert(`${section.label} background updated!`);
        } else {
          await axios.post(section.endpoint, formData, {
            headers: { "Content-Type": "multipart/form-data" },
          });
          alert(`${section.label} background uploaded!`);
        }
        setImageFile(null);
      }

      // 🎥 Upload / Update YouTube link & title (only for home)
      if (section.key === "home") {
        if (!youtubeLink.trim() || !youtubeTitle.trim()) {
          alert("Please enter both a YouTube title and video link.");
          setLoading(false);
          return;
        }

        const ytPayload = {
          video_link: youtubeLink.trim(),
          title: youtubeTitle.trim(),
        };

        if (youtubeData) {
          await axios.put(`u_link/${youtubeData.id}/`, ytPayload);
          alert("YouTube details updated!");
        } else {
          await axios.post("u_link/", ytPayload);
          alert("YouTube details added!");
        }

        fetchYoutubeLink();
      }

      fetchBg();
    } catch (err) {
      console.error("Error uploading:", err.response?.data || err.message);
      alert("Upload failed!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white shadow rounded-lg p-5 sm:p-6 flex flex-col space-y-4 w-full">
      <h2 className="text-xl sm:text-2xl font-bold text-gray-800">
        {section.label} Background
      </h2>

      {/* Preview existing background */}
      {bgData?.bg ? (
        <img
          src={bgData.bg}
          alt={`${section.label} Background`}
          className="w-full max-h-64 object-cover rounded-md"
        />
      ) : (
        <p className="text-gray-500">No background uploaded yet.</p>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Upload new background image */}
        <input
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="block w-full text-sm text-gray-600 file:mr-4 file:py-1.5 file:px-3
            file:rounded-full file:border-0 file:bg-gray-700 file:text-white 
            hover:file:brightness-110 cursor-pointer"
        />

        {/* YouTube input fields (only for home) */}
        {section.key === "home" && (
          <div className="space-y-3">
            <div>
              <label
                htmlFor="youtubeTitle"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                YouTube Video Title
              </label>
              <input
                id="youtubeTitle"
                type="text"
                placeholder="Enter video title"
                value={youtubeTitle}
                onChange={handleYoutubeTitleChange}
                className="w-full p-2 border border-gray-300 rounded-md text-sm focus:ring focus:ring-blue-200"
                required
              />
            </div>

            <div>
              <label
                htmlFor="youtubeLink"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                YouTube Video Link
              </label>
              <input
                id="youtubeLink"
                type="url"
                placeholder="Enter YouTube video link"
                value={youtubeLink}
                onChange={handleYoutubeChange}
                className="w-full p-2 border border-gray-300 rounded-md text-sm focus:ring focus:ring-blue-200"
                required
              />
            </div>
          </div>
        )}

        {/* Submit Button */}
        <button
          type="submit"
          disabled={loading}
          className={`w-full sm:w-auto px-4 py-2 rounded-md text-white text-sm font-medium transition ${
            loading
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-gray-800 hover:bg-gray-900"
          }`}
        >
          {loading
            ? "Uploading..."
            : bgData || youtubeData
            ? "Update"
            : "Upload"}
        </button>
      </form>
    </div>
  );
};

export default function AllBackgroundsPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 grid grid-cols-1 md:grid-cols-2 gap-6">
      {SECTIONS.map((section) => (
        <BackgroundSection key={section.key} section={section} />
      ))}
    </div>
  );
}
