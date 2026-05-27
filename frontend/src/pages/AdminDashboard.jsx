import { useEffect, useState } from "react";

import api from "../api";

import Navbar from "../components/Navbar";
export default function AdminDashboard() {

  const [stats, setStats] =
    useState({});

  async function fetchStats() {

    try {

      const token =
        localStorage.getItem("token");

      const res = await api.get(
        "/admin/stats",
        {
          headers: {
            Authorization:
              `Bearer ${token}`,
          },
        }
      );

      setStats(res.data);

    } catch (err) {

      console.log(err);
    }
  }


    useEffect(() => {

    const loadStats = async () => {

        await fetchStats();
    };

    loadStats();

    }, []);


  return (
    
    <div
      style={{
        padding: "30px",
        background: "#f5f5f5",
        minHeight: "100vh",
      }}
    >
<Navbar />
      <h1>
        Admin Dashboard
      </h1>


      <button
        onClick={() => {

          localStorage.clear();

          window.location.href = "/";
        }}

        style={{
          padding: "10px",
          marginBottom: "20px",
          cursor: "pointer",
        }}
      >
        Logout
      </button>


      <div
        style={{
          display: "flex",
          gap: "20px",
          flexWrap: "wrap",
        }}
      >

        <div style={cardStyle}>
          <h2>Total Users</h2>

          <h1>
            {stats.users}
          </h1>
        </div>


        <div style={cardStyle}>
          <h2>Total Stores</h2>

          <h1>
            {stats.stores}
          </h1>
        </div>


        <div style={cardStyle}>
          <h2>Total Ratings</h2>

          <h1>
            {stats.ratings}
          </h1>
        </div>

      </div>

    </div>
  );
}

const cardStyle = {

  background:
    "linear-gradient(135deg,#2563eb,#1e40af)",

  color: "white",

  padding: "30px",

  borderRadius: "15px",

  width: "250px",

  boxShadow:
    "0 4px 15px rgba(0,0,0,0.2)",
};