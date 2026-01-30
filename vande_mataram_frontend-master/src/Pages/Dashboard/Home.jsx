import { useEffect, useState } from "react";
import axios from "../../service/api";

const formatDate = (isoDate) => {
  const date = new Date(isoDate);
  return date.toLocaleDateString() + " " + date.toLocaleTimeString();
};

export default function Home() {
  const [adminName, setAdminName] = useState("Admin");

  const [adrishyaVolunteers, setAdrishyaVolunteers] = useState([]);
  const [volunteers, setVolunteers] = useState([]);
  const [messages, setMessages] = useState([]);

  const [readMessages, setReadMessages] = useState({});
  const [readVolunteers, setReadVolunteers] = useState({});
  const [readAdrishyaVolunteers, setReadAdrishyaVolunteers] = useState({});

  const sortByOldest = (arr) => {
    return [...arr].sort((a, b) => new Date(a.date) - new Date(b.date));
  };

  const toggleRead = (id, type) => {
    if (type === "message") {
      setReadMessages((prev) => ({ ...prev, [id]: !prev[id] }));
    } else if (type === "volunteer") {
      setReadVolunteers((prev) => ({ ...prev, [id]: !prev[id] }));
    } else if (type === "adrishya") {
      setReadAdrishyaVolunteers((prev) => ({ ...prev, [id]: !prev[id] }));
    }
  };

  const deleteItem = async (id, type) => {
    let url = "";
    let updateState = null;

    if (type === "message") {
      url = `/messages/${id}/`;
      updateState = () => setMessages((prev) => prev.filter((item) => item.id !== id));
    } else if (type === "volunteer") {
      url = `/Volunteers_msg/${id}/`;
      updateState = () => setVolunteers((prev) => prev.filter((item) => item.id !== id));
    } else if (type === "adrishya") {
      url = `/adrishya_Volunteers_msg/${id}/`;
      updateState = () => setAdrishyaVolunteers((prev) => prev.filter((item) => item.id !== id));
    }

    try {
      await axios.delete(url);
      updateState();
    } catch (err) {
      console.error("Error deleting item:", err);
    }
  };

  useEffect(() => {
    setAdminName("");

    const fetchAll = async () => {
      try {
        const [volRes, adrishyaRes, msgRes] = await Promise.all([
          axios.get("/Volunteers_msg/"),
          axios.get("/adrishya_Volunteers_msg/"),
          axios.get("/messages/"),
        ]);
        setVolunteers(sortByOldest(volRes.data));
        setAdrishyaVolunteers(sortByOldest(adrishyaRes.data));
        setMessages(sortByOldest(msgRes.data));
      } catch (error) {
        console.error("Fetching error:", error);
      }
    };

    fetchAll();
  }, []);

  const Card = ({ title, icon, items, type, readState }) => (
    <div className="bg-white rounded-xl p-4 shadow-md border border-gray-200">
      <h3 className="text-lg sm:text-xl font-semibold mb-4 text-slate-700 flex items-center gap-1">
        {icon} {title}
      </h3>
      <div className="space-y-3 max-h-[70vh] overflow-y-auto pr-1">
        {items.length === 0 && (
          <p className="text-sm text-gray-500">No data available.</p>
        )}
        {items.map((item) => (
          <div
            key={item.id}
            className={`p-3 sm:p-4 rounded border text-sm sm:text-base ${
              readState[item.id] ? "border-green-400 bg-green-50" : "border-gray-100 bg-gray-50"
            }`}
          >
            <div className="flex justify-between items-start">
              <div
                onClick={() => toggleRead(item.id, type)}
                className="cursor-pointer space-y-1"
              >
                <p className="font-medium text-gray-800 truncate">
                  Name: {item.name}
                </p>
                {readState[item.id] && (
                  <span className="text-green-500 text-xs sm:text-sm">✔️ Read</span>
                )}
              </div>
              <button
                onClick={() => deleteItem(item.id, type)}
                className="text-red-500 text-xs hover:underline"
              >
                🗑️ Delete
              </button>
            </div>

            {item.email && (
              <p className="text-gray-600 text-xs sm:text-sm">Email: {item.email}</p>
            )}
            {item.subject && (
              <p className="text-gray-600 text-xs sm:text-sm">Subject: {item.subject}</p>
            )}
            {item.message && (
              <p className="text-gray-600 text-xs sm:text-sm">Message: {item.message}</p>
            )}
            {item.des && (
              <p className="text-gray-600 text-xs sm:text-sm">Description: {item.des}</p>
            )}
              {item.phone_number && (
              <p className="text-gray-600 text-xs sm:text-sm">Phone: {item.phone_number}</p>
            )}

            {item.how_you_contribute && (
              <p className="text-gray-600 text-xs sm:text-sm">
                Contribution: {item.how_you_contribute}
              </p>
            )}

            <p className="text-gray-400 text-xs mt-1">
              {formatDate(item.date)}
            </p>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="p-4 sm:p-6">
      <h2 className="text-xl sm:text-3xl font-bold text-gray-800 mb-6">
        Welcome, {adminName} 👋
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6">
        <Card
          title="Contact Messages"
          icon="📬"
          items={messages}
          type="message"
          readState={readMessages}
        />
        <Card
          title="Volunteers"
          icon="🙋"
          items={volunteers}
          type="volunteer"
          readState={readVolunteers}
        />
        <Card
          title="Adrishya Volunteers"
          icon="🌿"
          items={adrishyaVolunteers}
          type="adrishya"
          readState={readAdrishyaVolunteers}
        />
      </div>
    </div>
  );
}
