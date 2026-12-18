
import { useEffect, useState, useRef, useContext } from "react";
import { Link } from "react-router-dom";
import { UserContext } from "../UserContext";

export const DashbordComponent = () => {
  const { token } = useContext(UserContext);

  const [sessions, setSessions] = useState([]);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);

  // Store reminders that have already appeared
  const notifiedReminders = useRef(new Set());

  const API_URL = "http://localhost:3000/api/sessions";

  const getHeaders = () => ({
    Authorization: `Bearer ${token}`
  });

  // FETCH ALL SESSIONS
  const fetchSessions = async () => {
    try {
      setLoading(true);

      const response = await fetch(API_URL, {
        headers: getHeaders()
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to fetch sessions");
      }

      setSessions(data.sessions || []);
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSessions();
  }, []);

  // AUTOMATIC REMINDER FUNCTION
  useEffect(() => {
    const checkReminders = () => {
      const now = new Date();

      const today =
        now.getFullYear() +
        "-" +
        String(now.getMonth() + 1).padStart(2, "0") +
        "-" +
        String(now.getDate()).padStart(2, "0");

      sessions.forEach((session) => {
        if (
          session.status === "Completed" ||
          !session.studyDate ||
          !session.reminderTime
        ) {
          return;
        }

        const sessionDate = String(session.studyDate).slice(0, 10);

        if (sessionDate !== today) {
          return;
        }

        const time = String(session.reminderTime).trim();

        const match = time.match(
          /^(\d{1,2}):(\d{2})(?::\d{2})?\s*(AM|PM)?$/i
        );

        if (!match) {
          return;
        }

        let hours = Number(match[1]);
        const minutes = Number(match[2]);
        const period = match[3]?.toUpperCase();

        if (period === "PM" && hours < 12) {
          hours += 12;
        } else if (period === "AM" && hours === 12) {
          hours = 0;
        }

        if (
          hours < 0 ||
          hours > 23 ||
          minutes < 0 ||
          minutes > 59
        ) {
          return;
        }

        const reminderDate = new Date(
          now.getFullYear(),
          now.getMonth(),
          now.getDate(),
          hours,
          minutes,
          0
        );

        const reminderId = session._id;

        if (
          now >= reminderDate &&
          !notifiedReminders.current.has(reminderId)
        ) {
          notifiedReminders.current.add(reminderId);

          window.alert(
            `STUDY REMINDER!\n\n` +
            `Subject: ${session.subject}\n` +
            `Topic: ${session.topic}\n` +
            `Duration: ${session.duration} minutes\n\n` +
            `It's time to start studying!`
          );
        }
      });
    };

    checkReminders();

    const interval = setInterval(checkReminders, 15000);

    return () => clearInterval(interval);
  }, [sessions]);

  // DELETE SESSION
  const deleteSession = async (id) => {
    if (!window.confirm("Are you sure you want to delete this session?")) {
      return;
    }

    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
        headers: getHeaders()
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to delete session");
      }

      setSessions((previous) =>
        previous.filter((session) => session._id !== id)
      );

      setMessage("Session deleted successfully!");
    } catch (error) {
      setMessage(error.message);
    }
  };

  // MARK SESSION AS COMPLETED
  const completeSession = async (session) => {
    try {
      const response = await fetch(`${API_URL}/${session._id}`, {
        method: "PUT",
        headers: {
          ...getHeaders(),
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          status: "Completed"
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to update session");
      }

      fetchSessions();
    } catch (error) {
      setMessage(error.message);
    }
  };

  // CALCULATE COMPLETED AND PENDING SESSIONS
  const completedSessions = sessions.filter(
    (session) => session.status === "Completed"
  );

  const pendingSessions = sessions.filter(
    (session) => session.status === "Pending"
  );

  // CALCULATE COMPLETED MINUTES
  const totalMinutes = completedSessions.reduce(
    (total, session) => total + Number(session.duration || 0),
    0
  );

  // GET TODAY'S SESSIONS
  const today = new Date().toLocaleDateString("en-CA");

  const todaySessions = sessions.filter((session) => {
    const sessionDate = new Date(session.studyDate)
      .toLocaleDateString("en-CA");

    return sessionDate === today;
  });

  if (loading) {
    return (
      <section className="planner-card">
        Loading sessions...
      </section>
    );
  }

  return (
    <section className="planner-dashboard">

      <h2>My Study Dashboard</h2>

      {message && (
        <p className="planner-message">{message}</p>
      )}

      {/* DASHBOARD STATISTICS */}

      <div className="planner-stats">

        <div className="stat-card">
          <h3>{sessions.length}</h3>
          <p>Total Sessions</p>
        </div>

        <div className="stat-card">
          <h3>{completedSessions.length}</h3>
          <p>Completed</p>
        </div>

        <div className="stat-card">
          <h3>{pendingSessions.length}</h3>
          <p>Pending</p>
        </div>

        <div className="stat-card">
          <h3>{totalMinutes}</h3>
          <p>Completed Minutes</p>
        </div>

      </div>

      {/* TODAY'S STUDY SESSIONS */}

      <div className="planner-card">

        <h3>Today's Study Sessions</h3>

        {todaySessions.length === 0 ? (
          <p>No study sessions planned for today.</p>
        ) : (
          todaySessions.map((session) => (

            <div className="session-item" key={session._id}>

              <h4>{session.subject}</h4>

              <p>Topic: {session.topic}</p>

              <p>Duration: {session.duration} minutes</p>

              <p>Reminder: {session.reminderTime}</p>

              <p>Status: {session.status}</p>

            </div>

          ))
        )}

      </div>

      {/* ALL STUDY SESSIONS */}

      <div className="planner-card">

        <div className="session-heading">

          <h3>All Study Sessions</h3>

          <Link to="/addsession" className="planner-add-btn">
            + Add Session
          </Link>

        </div>

        {sessions.length === 0 ? (
          <p>No sessions found. Add your first study session!</p>
        ) : (

          <div className="session-list">

            {sessions.map((session) => (

              <div className="session-item" key={session._id}>

                <h4>{session.subject}</h4>

                <p>
                  Topic: {session.topic}
                </p>

                <p>
                  Date: {new Date(session.studyDate).toLocaleDateString()}
                </p>

                <p>
                  Duration: {session.duration} minutes
                </p>

                <p>
                  Reminder: {session.reminderTime}
                </p>

                <p>
                  Status: {session.status}
                </p>

                {session.status !== "Completed" && (

                  <button
                    onClick={() => completeSession(session)}
                  >
                    Mark Completed
                  </button>

                )}

                <Link
                  to={`/sessions/${session._id}/edit`}
                  className="planner-edit-btn"
                >
                  Edit
                </Link>

                <button
                  className="planner-delete-btn"
                  onClick={() => deleteSession(session._id)}
                >
                  Delete
                </button>

              </div>

            ))}

          </div>

        )}

      </div>

    </section>
  );
};
