import { useState, useEffect } from "react";
import axios from "../../service/api";

export default function Dashboard_news() {
  const [formData, setFormData] = useState({
    news_name: "",
    description: "",
    date: "",
    hyperlink: "",
    uploading_images: [],
  });

  const [newsList, setNewsList] = useState([]);
  const [editId, setEditId] = useState(null);
  const endpoint = "news/";

  useEffect(() => {
    fetchNews();
  }, []);

  const fetchNews = async () => {
    try {
      const response = await axios.get(endpoint);
      setNewsList(response.data);
    } catch (error) {
      console.error("Error fetching news:", error);
    }
  };

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleMultipleFileChange = (e) => {
    const files = Array.from(e.target.files);

    if (files.length > 5) {
      alert("You can upload maximum 5 images only.");
      return;
    }

    setFormData({ ...formData, uploading_images: files });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formDataToSend = new FormData();
    formDataToSend.append("news_name", formData.news_name);
    formDataToSend.append("description", formData.description);
    formDataToSend.append("date", formData.date);
    formDataToSend.append("hyperlink", formData.hyperlink);

    // append multiple images
    formData.uploading_images.forEach((file) => {
      formDataToSend.append("uploading_images", file);
    });

    try {
      if (editId) {
        await axios.put(`${endpoint}${editId}/`, formDataToSend, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        alert("News updated successfully!");
      } else {
        await axios.post(endpoint, formDataToSend, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        alert("News added successfully!");
      }

      setFormData({
        news_name: "",
        description: "",
        date: "",
        hyperlink: "",
        uploading_images: [],
      });
      setEditId(null);
      fetchNews();
    } catch (error) {
      console.log(error?.response)
      alert("Submit failed: " + error.response.data[0]);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete this news?")) return;

    try {
      await axios.delete(`${endpoint}${id}/`);
      fetchNews();
    } catch (error) {
      alert("Delete failed");
    }
  };

  const handleImageDelete = async (id) => {
  // Using confirm for simple Yes/No
  const isConfirmed = window.confirm("Are you sure you want to delete this image?");
  
  if (!isConfirmed) {
    return; // User clicked Cancel
  }

  try {
    await axios.delete(`news/image/${id}/delete/`);
    alert('Image deleted successfully!');
    window.location.reload();
  } catch (error) {
    alert('Failed to delete image: ' + (error.response?.data?.message || error.message));
  }
};

  const handleEdit = (item) => {
    setFormData({
      news_name: item.news_name,
      description: item.description,
      date: item.date,
      hyperlink: item.hyperlink || "",
      uploading_images: [],
    });
    setEditId(item.id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const cancelEdit = () => {
    setFormData({
      news_name: "",
      description: "",
      date: "",
      hyperlink: "",
      uploading_images: [],
    });
    setEditId(null);
  };

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

        {/* FORM */}
        <div className="bg-white shadow-lg rounded-xl p-6">
          <h2 className="text-2xl font-bold mb-6">
            {editId ? "Edit News" : "Add News"}
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">

            <input
              type="text"
              name="news_name"
              placeholder="Title"
              value={formData.news_name}
              onChange={handleChange}
              className="w-full border p-2 rounded"
              required
            />

            <textarea
              name="description"
              placeholder="Description"
              value={formData.description}
              onChange={handleChange}
              className="w-full border p-2 rounded"
              required
            />

            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              className="w-full border p-2 rounded"
              required
            />

            <input
              type="url"
              name="hyperlink"
              placeholder="Hyperlink"
              value={formData.hyperlink}
              onChange={handleChange}
              className="w-full border p-2 rounded"
            />

            {/* MULTIPLE IMAGES */}
            <input
              type="file"
              multiple
              accept="image/*"
              onChange={handleMultipleFileChange}
              className="w-full border p-2 rounded"
            />

            {formData.uploading_images.length > 0 && (
              <p className="text-sm text-gray-500">
                Selected: {formData.uploading_images.length} image(s)
              </p>
            )}

            <div className="flex gap-3">
              <button className="bg-blue-600 text-white px-4 py-2 rounded">
                {editId ? "Update" : "Add"}
              </button>

              {editId && (
                <button
                  type="button"
                  onClick={cancelEdit}
                  className="bg-gray-500 text-white px-4 py-2 rounded"
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        </div>

        {/* LIST */}
        <div className="bg-white shadow-lg rounded-xl p-6 max-h-[80vh] overflow-y-auto">
          <h2 className="text-2xl font-bold mb-4">News List</h2>

          {newsList.map((item, index) => (
            <div key={index} className="border p-4 mb-4 rounded">

              {/* IMAGES GRID */}
              <div className="grid grid-cols-3 gap-2 mb-3">
  {item.image_section?.map((img) => (
    <div key={img.id} className="relative group">
      
      {/* Image */}
      <img
        src={img.images}
        alt=""
        className="w-full h-24 object-cover rounded"
      />

      {/* Delete Icon (UI only) */}
      <button
        type="button"
        className="absolute top-1 right-1 bg-red-600 text-white rounded-full p-1 text-xs opacity-80 hover:opacity-100 transition"
        onClick={()=>handleImageDelete(img.id)}
      >
        ✕
      </button>

    </div>
  ))}
</div>


              <h3 className="font-semibold">{item.news_name}</h3>
              <p className="text-sm">{item.description}</p>
              <p className="text-xs text-gray-500">{item.date}</p>

              {item.hyperlink && (
                <a
                  href={item.hyperlink}
                  target="_blank"
                  className="text-blue-500 text-xs"
                >
                  {item.hyperlink}
                </a>
              )}

              <div className="mt-2 flex gap-2">
                <button
                  onClick={() => handleEdit(item)}
                  className="bg-blue-500 text-white px-3 py-1 rounded"
                >
                  Edit
                </button>

                <button
                  onClick={() => handleDelete(item.id)}
                  className="bg-red-500 text-white px-3 py-1 rounded"
                >
                  Delete
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
