import { useState, useEffect, useContext } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { UserContext } from "../UserContext";

export const AddSessionComponent = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  // Get token from Context API
  const { token } = useContext(UserContext);

  const [formData, setFormData] = useState({
    subject: "",
    topic: "",
    studyDate: "",
    duration: "",
    reminderTime: ""
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const API_URL = "http://localhost:3000/api/sessions";

  // Load session details when editing
  useEffect(() => {
    if (id) {
      fetchSession();
    }
  }, [id]);

  const fetchSession = async () => {
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to load session");
      }

      const session = data.session || data;

      setFormData({
        subject: session.subject || "",
        topic: session.topic || "",
        studyDate: session.studyDate
          ? session.studyDate.substring(0, 10)
          : "",
        duration: session.duration || "",
        reminderTime: session.reminderTime || ""
      });
    } catch (error) {
      setMessage(error.message);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setLoading(true);

    try {
      const response = await fetch(
        id ? `${API_URL}/${id}` : API_URL,
        {
          method: id ? "PUT" : "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({
            ...formData,
            duration: Number(formData.duration)
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to save session");
      }

      setMessage(
        id
          ? "Session updated successfully!"
          : "Session added successfully!"
      );

      if (!id) {
        setFormData({
          subject: "",
          topic: "",
          studyDate: "",
          duration: "",
          reminderTime: ""
        });
      }

      setTimeout(() => navigate("/dashbord"), 1000);

    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="planner-card">
      <h2>
        {id ? "Edit Study Session" : "Add Study Session"}
      </h2>

      {message && (
        <p className="planner-message">{message}</p>
      )}

      <form onSubmit={handleSubmit}>
        <label>Subject</label>
        <input
          type="text"
          name="subject"
          placeholder="Enter subject"
          value={formData.subject}
          onChange={handleChange}
          required
        />

        <label>Topic</label>
        <input
          type="text"
          name="topic"
          placeholder="Enter topic"
          value={formData.topic}
          onChange={handleChange}
          required
        />

        <label>Study Date</label>
        <input
          type="date"
          name="studyDate"
          value={formData.studyDate}
          onChange={handleChange}
          required
        />

        <label>Duration (minutes)</label>
        <input
          type="number"
          name="duration"
          placeholder="Example: 60"
          min="1"
          value={formData.duration}
          onChange={handleChange}
          required
        />

        <label>Reminder Time</label>
        <input
          type="time"
          name="reminderTime"
          value={formData.reminderTime}
          onChange={handleChange}
          required
        />

        <button type="submit" disabled={loading}>
          {loading
            ? "Saving..."
            : id
              ? "Update Session"
              : "Add Session"}
        </button>
      </form>
    </section>
  );
};