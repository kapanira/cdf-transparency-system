import React, { useRef, useState } from "react";
import axios from "axios";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

import { Bar } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

export default function App() {
  // =========================
  // PAGE CONTROL
  // =========================
  const [page, setPage] = useState("home");

  // =========================
  // MENU
  // =========================
  const [menuOpen, setMenuOpen] = useState(false);

  // =========================
  // LOADING + ERROR
  // =========================
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // =========================
  // ADMIN
  // =========================
  const [isAdmin, setIsAdmin] = useState(false);

  // =========================
  // LOGIN
  // =========================
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // =========================
  // REGISTER
  // =========================
  const [fullname, setFullname] = useState("");
  const [registerEmail, setRegisterEmail] = useState("");
  const [registerPassword, setRegisterPassword] =
    useState("");

  // =========================
  // FEEDBACK
  // =========================
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  // =========================
  // PROJECT UPDATE
  // =========================
  const [id, setId] = useState("");
  const [projectName, setProjectName] =
    useState("");
  const [funding, setFunding] = useState("");
  const [duration, setDuration] = useState("");
  const [status, setStatus] = useState("");

  // =========================
  // REFS
  // =========================
  const homeRef = useRef(null);

  // =========================
  // CHART DATA
  // =========================
  const chartData = {
    labels: [
      "Education",
      "Health",
      "Roads",
      "Water",
      "Agriculture",
    ],
    datasets: [
      {
        label: "Funding (MWK Millions)",
        data: [120, 95, 80, 60, 50],
        backgroundColor: "#4db8ff",
      },
      {
        label: "Project Duration (Months)",
        data: [12, 8, 10, 6, 5],
        backgroundColor: "#0b1f3a",
      },
    ],
  };

  // =========================
  // REGISTER USER
  // =========================
  const registerUser = async () => {
    setLoading(true);
    setError("");

    try {
      await axios.post(
        "http://localhost:5000/api/auth/register",
        {
          fullname,
          email: registerEmail,
          password: registerPassword,
        }
      );

      alert("Registration Successful");

      // GO TO LOGIN
      setPage("login");
    } catch (err) {
      console.log(err);
      setError("Registration Failed");
    } finally {
      setLoading(false);
    }
  };

  // =========================
  // LOGIN USER
  // =========================
  const loginUser = async () => {
    setLoading(true);
    setError("");

    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/login",
        {
          email,
          password,
        }
      );

      localStorage.setItem(
        "token",
        res.data.token
      );

      // SIMPLE ADMIN CHECK
      if (email === "admin@gmail.com") {
        setIsAdmin(true);
      }

      alert("Login Successful");

      // GO TO DASHBOARD
      setPage("dashboard");
    } catch (err) {
      console.log(err);
      setError("Login Failed");
    } finally {
      setLoading(false);
    }
  };

  // =========================
  // FEEDBACK
  // =========================
  const submitFeedback = async () => {
    setLoading(true);

    try {
      await axios.post(
        "http://localhost:5000/api/feedback",
        {
          name,
          email,
          message,
        }
      );

      alert("Feedback Submitted");
    } catch (err) {
      console.log(err);
      setError("Feedback Failed");
    } finally {
      setLoading(false);
    }
  };

  // =========================
  // UPDATE PROJECT
  // =========================
  const updateProject = async () => {
    setLoading(true);

    try {
      await axios.put(
        `http://localhost:5000/api/projects/${id}`,
        {
          projectName,
          funding,
          duration,
          status,
        },
        {
          headers: {
            authorization:
              localStorage.getItem("token"),
          },
        }
      );

      alert("Project Updated");
    } catch (err) {
      console.log(err);
      setError("Update Failed");
    } finally {
      setLoading(false);
    }
  };

  // =========================
  // ERROR SCREEN
  // =========================
  if (error) {
    console.log(error);
  }

  return (
    <div>
      {/* ================= STYLE ================= */}
      <style>{`
        *{
          margin:0;
          padding:0;
          box-sizing:border-box;
          font-family:Arial;
        }

        body{
          background:#f4f7fb;
        }

        header{
          background:#0b1f3a;
          padding:15px 25px;
          display:flex;
          justify-content:space-between;
          align-items:center;
          position:sticky;
          top:0;
          z-index:1000;
        }

        .logo{
          color:white;
          font-size:24px;
          font-weight:bold;
        }

        nav ul{
          display:flex;
          gap:20px;
          list-style:none;
        }

        nav ul li{
          color:white;
          cursor:pointer;
        }

        nav ul li:hover{
          color:#4db8ff;
        }

        .menu{
          display:none;
          color:white;
          font-size:28px;
          cursor:pointer;
        }

        .hero{
          height:100vh;
          display:flex;
          justify-content:center;
          align-items:center;
          text-align:center;
          color:white;
          padding:20px;
          background:
          linear-gradient(
            rgba(0,0,0,0.6),
            rgba(0,0,0,0.7)
          ),
          url("https://images.unsplash.com/photo-1520607162513-77705c0f0d4a");

          background-size:cover;
          background-position:center;
        }

        .hero h1{
          font-size:55px;
          margin-bottom:20px;
        }

        .hero p{
          margin-bottom:20px;
          font-size:20px;
        }

        .btn{
          padding:12px 25px;
          border:none;
          border-radius:30px;
          background:#4db8ff;
          color:white;
          cursor:pointer;
          font-size:16px;
        }

        .btn:hover{
          opacity:0.9;
        }

        .container{
          padding:60px 20px;
        }

        .title{
          text-align:center;
          margin-bottom:25px;
          color:#0b1f3a;
          font-size:35px;
        }

        .form-box{
          width:380px;
          margin:auto;
          background:white;
          padding:25px;
          border-radius:10px;
          box-shadow:0 5px 15px rgba(0,0,0,0.1);
        }

        input,
        textarea{
          width:100%;
          padding:12px;
          margin:10px 0;
          border:1px solid #ccc;
          border-radius:5px;
        }

        .dashboard{
          display:grid;
          grid-template-columns:
          repeat(auto-fit,minmax(220px,1fr));

          gap:20px;
          margin-bottom:30px;
        }

        .card{
          background:white;
          padding:20px;
          border-radius:10px;
          text-align:center;
          box-shadow:0 5px 15px rgba(0,0,0,0.1);
        }

        iframe{
          width:100%;
          height:400px;
          border:none;
          margin-top:30px;
          border-radius:10px;
        }

        footer{
          background:#0b1f3a;
          color:white;
          text-align:center;
          padding:20px;
          margin-top:40px;
        }

        .error{
          color:red;
          text-align:center;
          margin-top:10px;
        }

        @media(max-width:768px){

          nav ul{
            display:${
              menuOpen ? "flex" : "none"
            };

            flex-direction:column;
            position:absolute;
            top:70px;
            right:0;
            width:220px;
            background:#0b1f3a;
            padding:20px;
          }

          .menu{
            display:block;
          }

          .hero h1{
            font-size:34px;
          }

          .form-box{
            width:95%;
          }
        }
      `}</style>

      {/* ================= NAVBAR ================= */}
      <header>
        <div className="logo">
          CDF System
        </div>

        <nav>
          <ul>
            <li onClick={() => setPage("home")}>
              Home
            </li>

            <li onClick={() => setPage("register")}>
              Register
            </li>

            <li onClick={() => setPage("login")}>
              Login
            </li>

            <li onClick={() => setPage("dashboard")}>
              Dashboard
            </li>

            <li onClick={() => setPage("feedback")}>
              Feedback
            </li>
          </ul>
        </nav>

        <div
          className="menu"
          onClick={() =>
            setMenuOpen(!menuOpen)
          }
        >
          ☰
        </div>
      </header>

      {/* ================= HOME ================= */}
      {page === "home" && (
        <div
          ref={homeRef}
          className="hero"
        >
          <div>
            <h1>
              CDF Transparency System
            </h1>

            <p>
              Professional Monitoring &
              Development Platform
            </p>

            <button
              className="btn"
              onClick={() =>
                setPage("register")
              }
            >
              Get Started
            </button>
          </div>
        </div>
      )}

      {/* ================= REGISTER ================= */}
      {page === "register" && (
        <div className="container">
          <h1 className="title">
            Register Account
          </h1>

          <div className="form-box">
            <input
              type="text"
              placeholder="Full Name"
              value={fullname}
              onChange={(e) =>
                setFullname(e.target.value)
              }
            />

            <input
              type="email"
              placeholder="Email"
              value={registerEmail}
              onChange={(e) =>
                setRegisterEmail(
                  e.target.value
                )
              }
            />

            <input
              type="password"
              placeholder="Password"
              value={registerPassword}
              onChange={(e) =>
                setRegisterPassword(
                  e.target.value
                )
              }
            />

            <button
              className="btn"
              onClick={registerUser}
            >
              {loading
                ? "Loading..."
                : "Register"}
            </button>

            {error && (
              <p className="error">
                {error}
              </p>
            )}
          </div>
        </div>
      )}

      {/* ================= LOGIN ================= */}
      {page === "login" && (
        <div className="container">
          <h1 className="title">
            Login
          </h1>

          <div className="form-box">
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) =>
                setEmail(e.target.value)
              }
            />

            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) =>
                setPassword(e.target.value)
              }
            />

            <button
              className="btn"
              onClick={loginUser}
            >
              {loading
                ? "Loading..."
                : "Login"}
            </button>

            {error && (
              <p className="error">
                {error}
              </p>
            )}
          </div>
        </div>
      )}

      {/* ================= DASHBOARD ================= */}
      {page === "dashboard" && (
        <div className="container">
          <h1 className="title">
            Project Dashboard
          </h1>

          <div className="dashboard">
            <div className="card">
              <h2>Projects</h2>
              <p>120</p>
            </div>

            <div className="card">
              <h2>Funding</h2>
              <p>MWK 450M</p>
            </div>

            <div className="card">
              <h2>Completed</h2>
              <p>85</p>
            </div>

            <div className="card">
              <h2>Pending</h2>
              <p>35</p>
            </div>
          </div>

          <Bar data={chartData} />

          {/* ADMIN PANEL */}
          {isAdmin && (
            <div
              className="form-box"
              style={{
                marginTop: "30px",
              }}
            >
              <h2
                style={{
                  marginBottom: "15px",
                }}
              >
                Admin Panel
              </h2>

              <input
                placeholder="Project ID"
                onChange={(e) =>
                  setId(e.target.value)
                }
              />

              <input
                placeholder="Project Name"
                onChange={(e) =>
                  setProjectName(
                    e.target.value
                  )
                }
              />

              <input
                placeholder="Funding"
                onChange={(e) =>
                  setFunding(
                    e.target.value
                  )
                }
              />

              <input
                placeholder="Duration"
                onChange={(e) =>
                  setDuration(
                    e.target.value
                  )
                }
              />

              <input
                placeholder="Status"
                onChange={(e) =>
                  setStatus(
                    e.target.value
                  )
                }
              />

              <button
                className="btn"
                onClick={updateProject}
              >
                Update Project
              </button>
            </div>
          )}

          {/* MAP */}
          <iframe
            src="https://maps.google.com/maps?q=lilongwe&output=embed"
            title="map"
          ></iframe>

          {/* FEEDBACK BUTTON */}
          <div
            style={{
              textAlign: "center",
              marginTop: "30px",
            }}
          >
            <button
              className="btn"
              onClick={() =>
                setPage("feedback")
              }
            >
              Go To Feedback
            </button>
          </div>
        </div>
      )}

      {/* ================= FEEDBACK ================= */}
      {page === "feedback" && (
        <div className="container">
          <h1 className="title">
            Feedback
          </h1>

          <div className="form-box">
            <input
              placeholder="Name"
              value={name}
              onChange={(e) =>
                setName(e.target.value)
              }
            />

            <textarea
              placeholder="Write feedback..."
              value={message}
              onChange={(e) =>
                setMessage(
                  e.target.value
                )
              }
            />

            <button
              className="btn"
              onClick={submitFeedback}
            >
              Submit Feedback
            </button>
          </div>
        </div>
      )}

      {/* ================= FOOTER ================= */}
      <footer>
        © 2026 CDF Transparency System
      </footer>
    </div>
  );
}