import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function UserDashboard() {
  const [weather, setWeather] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetch(
      "https://api.open-meteo.com/v1/forecast?latitude=17.3850&longitude=78.4867&current_weather=true"
    )
      .then((res) => res.json())
      .then((data) => setWeather(data.current_weather));
  }, []);

  const logout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <>
      <nav className="navbar navbar-dark bg-primary px-3">
        <span className="navbar-brand">User Dashboard</span>
        <button className="btn btn-danger" onClick={logout}>
          Logout
        </button>
      </nav>

      <div
        className="d-flex justify-content-center align-items-center"
        style={{
          height: "80vh",
          background: "linear-gradient(135deg,#00c6ff,#0072ff)",
        }}
      >
        <div className="card p-4 shadow-lg text-center">
          <h3>Weather Report</h3>

          {weather ? (
            <>
              <h5>Temperature: {weather.temperature}°C</h5>
              <p>Wind Speed: {weather.windspeed} km/h</p>
            </>
          ) : (
            <p>Loading...</p>
          )}
        </div>
      </div>
    </>
  );
}

export default UserDashboard;