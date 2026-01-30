import { useState, useEffect } from "react";
import axios from "../../service/api";

export default function GalleryToggle() {
  const [galleryType, setGalleryType] = useState("gurukulam");
  const [formData, setFormData] = useState({
    date: "",
    image: null,
    description: "",
  });
  const [images, setImages] = useState([]);

  const endpoint = `gallery/${galleryType}/`;

  const fetchGallery = async () => {
    try {
      const res = await axios.get(endpoint);
      let data = res.data;

      // ensure array
      data = Array.isArray(data) ? data : [data];

      // ✅ sort latest first
      data.sort((a, b) => new Date(b.date) - new Date(a.date));

      setImages(data);
    } catch (err) {
      console.error("Error fetching gallery:", err);
    }
  };

  useEffect(() => {
    fetchGallery();
    setFormData({ date: "", image: null, des: "" });
  }, [galleryType]);

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleFileChange = (e) =>
    setFormData({ ...formData, image: e.target.files[0] });

  const handleSubmit = async (e) => {
    e.preventDefault();

    const form = new FormData();
    form.append("date", formData.date);
    form.append("des", formData.description);
    form.append(
      galleryType === "gurukulam" ? "images" : "image",
      formData.image
    );

    try {
      await axios.post(endpoint, form, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      alert("Image uploaded!");
      setFormData({ date: "", image: null, des: "" });
      fetchGallery();
    } catch (err) {
      console.error("Upload error:", err);
      alert("Upload failed: " + (err.response?.data?.detail || err.message));
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Are you sure to delete this image?")) return;
    try {
      await axios.delete(`${endpoint}${id}/`);
      alert("Deleted!");
      fetchGallery();
    } catch (err) {
      console.error("Delete error:", err);
      alert("Failed to delete.");
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      {/* Toggle Buttons */}
      <div className="flex justify-center mb-10 gap-6">
        {["gurukulam", "adrishya"].map((type) => (
          <button
            key={type}
            onClick={() => setGalleryType(type)}
            className={`relative px-6 py-3 font-semibold rounded-full transition-all duration-300 
              ${
                galleryType === type
                  ? "bg-gray-700 text-white shadow-lg"
                  : "bg-gray-200 text-gray-700 hover:bg-indigo-100"
              }`}
          >
            {type.charAt(0).toUpperCase() + type.slice(1)} Gallery
          </button>
        ))}
      </div>

      {/* Upload Form */}
      <div className="bg-white shadow-xl rounded-2xl p-8 max-w-2xl mx-auto mb-14">
        <h2 className="text-3xl font-bold text-gray-700 mb-6 tracking-wide">
          Upload to {galleryType.charAt(0).toUpperCase() + galleryType.slice(1)} Gallery
        </h2>

        <form onSubmit={handleSubmit} encType="multipart/form-data" className="space-y-6">
          {/* Date */}
          <div>
            <label className="block text-gray-700 font-semibold mb-2">
              Select Date
            </label>
            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              required
              className="w-full rounded-lg border border-gray-300 px-4 py-3"
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-gray-700 font-semibold mb-2">
              Description
            </label>
            <input
              type="text"
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Eg: Gurukulam Annual Day"
              className="w-full rounded-lg border border-gray-300 px-4 py-3"
            />
          </div>

          {/* Image */}
            <div>
            <label
              htmlFor="image"
              className="block text-gray-700 font-semibold mb-2"
            >
              Choose Image
            </label>
            <input
              id="image"
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              required
              className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4
                file:rounded-full file:border-0
                file:text-sm file:font-semibold
                file:bg-gray-700
                file:text-white
                hover:file:brightness-110
                cursor-pointer
              "
            />
          </div>

          <button
            type="submit"
            className="w-full bg-gray-800 text-white font-bold py-3 rounded-full shadow-lg"
          >
            Upload Image
          </button>
        </form>
      </div>

      {/* Gallery Grid */}
      <div>
        <h2 className="text-4xl font-extrabold text-gray-900 mb-8 text-center tracking-wide">
          {galleryType.charAt(0).toUpperCase() + galleryType.slice(1)} Gallery
        </h2>

        {images.length === 0 ? (
          <p className="text-center text-gray-400 italic">No images uploaded yet.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {images.map((img) =>
              img.image || img.images ? (
                <div
                  key={img.id}
                  className="relative rounded-2xl overflow-hidden shadow-lg group"
                >
                  <img
                    src={img.image || img.images}
                    alt="Gallery"
                    className="w-full aspect-[4/3] object-cover transition-transform duration-500 group-hover:scale-105 rounded-2xl"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-3">
                    <p className="text-white text-sm font-semibold">
                      📅 {img.date || "Unknown Date"}
                    </p>
                    <p className="text-white text-xs italic mb-2">
                      {img.des || "No description"}
                    </p>
                    <button
                      onClick={() => handleDelete(img.id)}
                      className="bg-red-600 hover:bg-red-700 text-white text-xs px-3 py-1 rounded-full"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ) : null
            )}
          </div>
        )}
      </div>
    </div>
  );
}

    