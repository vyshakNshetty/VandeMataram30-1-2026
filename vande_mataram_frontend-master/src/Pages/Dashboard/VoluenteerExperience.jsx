import { useState, useEffect } from "react";
import axios from "../../service/api"; // Adjust path if needed

export default function Dashboard_volunteer_experience() {
  const [formData, setFormData] = useState({
    name: "",
    role:"",
    experience: "",
    city: "",
    years_of_experience: "",
  });

  const [experienceList, setExperienceList] = useState([]);
  const [editId, setEditId] = useState(null);
  const endpoint = "volunteer_experience/";

  useEffect(() => {
    fetchExperiences();
  }, []);

  const fetchExperiences = async () => {
    try {
      const response = await axios.get(endpoint);
      setExperienceList(response.data);
      // console.log('role',response);
      
    } catch (error) {
      console.error("Error fetching volunteer experiences:", error);
    }
  };

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editId) {
        await axios.put(`${endpoint}${editId}/`, formData);
        alert("Volunteer experience updated successfully!");
      } else {
        await axios.post(endpoint, formData);
        alert("Volunteer experience added successfully!");
      }

      setFormData({
        name: "",
        role:"",
        experience: "",
        city: "",
        years_of_experience: "",
      });
      setEditId(null);
      fetchExperiences();
    } catch (error) {
      alert(
        "Failed to submit experience: " +
          (error.response?.data
            ? JSON.stringify(error.response.data)
            : error.message)
      );
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Are you sure you want to delete this volunteer experience?"))
      return;

    try {
      await axios.delete(`${endpoint}${id}/`);
      alert("Experience deleted successfully!");
      fetchExperiences();
    } catch (error) {
      alert(
        "Error deleting experience: " +
          (error.response?.data
            ? JSON.stringify(error.response.data)
            : error.message)
      );
    }
  };

  const handleEdit = (item) => {
    setFormData({
      name: item.name,
      role: item.role,
      experience: item.experience,
      city: item.city,
      years_of_experience: item.years_of_experience,
    });
    setEditId(item.id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const cancelEdit = () => {
    setFormData({
      name: "",
      role:"",
      experience: "",
      city: "",
      years_of_experience: "",
    });
    setEditId(null);
  };

  return (
    <div className="p-6 md:p-8 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
        {/* Form Section */}
        <div className="bg-white shadow-lg rounded-xl p-6 md:p-8">
          <h2 className="text-2xl sm:text-3xl font-bold mb-6 text-gray-800">
            {editId ? "✏️ Edit Volunteer Experience" : "🙌 Add Volunteer Experience"}
          </h2>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Name */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Name
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                required
              />
            </div>
            {/* {roll} */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Qualification
              </label>
              <input
                type="text"
                name="role"
                value={formData.role}
                onChange={handleChange}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                required
              />
            </div>

            {/* Experience */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Experience Description
              </label>
              <textarea
                name="experience"
                value={formData.experience}
                onChange={handleChange}
                rows="4"
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 outline-none transition-all resize-y"
                required
              />
            </div>

            {/* City */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                City
              </label>
              <input
                type="text"
                name="city"
                value={formData.city}
                onChange={handleChange}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                required
              />
            </div>

            {/* Years of Experience (as text input) */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Years of Experience (e.g., "1 year 6 months")
              </label>
              <input
                type="text"
                name="years_of_experience"
                value={formData.years_of_experience}
                onChange={handleChange}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                placeholder="e.g., 2 years or 1 year 3 months"
                required
              />
            </div>

            {/* Buttons */}
            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="submit"
                className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-5 py-2.5 rounded-lg shadow-md transition-colors"
              >
                {editId ? "Update Experience" : "Add Experience"}
              </button>
              {editId && (
                <button
                  type="button"
                  onClick={cancelEdit}
                  className="bg-gray-400 hover:bg-gray-500 text-white font-medium px-5 py-2.5 rounded-lg shadow-md transition-colors"
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        </div>

        {/* Experience List */}
        <div className="bg-white shadow-lg rounded-xl p-6 md:p-8 max-h-[calc(100vh-100px)] overflow-y-auto custom-scrollbar">
          <h2 className="text-2xl sm:text-3xl font-bold mb-6 text-gray-800">
            📋 Volunteer Experiences
          </h2>

          <div className="space-y-5">
            {experienceList.length === 0 ? (
              <p className="text-gray-500 italic">
                No volunteer experiences to display.
              </p>
            ) : (
              experienceList.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col sm:flex-row items-start gap-4 bg-gray-50 border border-gray-200 rounded-lg p-4 shadow-sm hover:shadow-md transition-all duration-200"
                >
                  <div className="flex-1 min-w-0">
                    <h3 className="text-lg font-semibold text-gray-800 break-words">
                      {item.name}
                    </h3>
                    <p className="text-gray-600 text-sm mt-1">
                      {item.role}
                    </p>
                    <p className="text-gray-600 text-sm mt-1">
                      {item.experience}
                    </p>
                    <p className="text-gray-500 text-sm mt-1">
                      🏙️ {item.city}
                    </p>
                    <p className="text-gray-400 text-xs mt-1">
                      ⏳ {item.years_of_experience}
                    </p>

                    <div className="mt-3 flex gap-3 flex-wrap">
                      <button
                        onClick={() => handleEdit(item)}
                        className="bg-blue-600 hover:bg-blue-700 text-white text-sm px-4 py-1.5 rounded-md shadow-sm transition-colors"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(item.id)}
                        className="bg-red-600 hover:bg-red-700 text-white text-sm px-4 py-1.5 rounded-md shadow-sm transition-colors"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Custom Scrollbar */}
      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 8px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: #f1f1f1;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #888;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #555;
        }
      `}</style>
    </div>
  );
}
