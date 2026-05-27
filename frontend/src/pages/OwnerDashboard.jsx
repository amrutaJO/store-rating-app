import { useEffect, useState } from "react";

import api from "../api";

import Navbar from "../components/Navbar";
export default function OwnerDashboard() {

  const [data, setData] =
    useState([]);


  async function fetchData() {

    try {

      const token =
        localStorage.getItem("token");

      const res = await api.get(
        "/owner/dashboard",
        {
          headers: {
            Authorization:
              `Bearer ${token}`,
          },
        }
      );

      setData(res.data);

    } catch (err) {

      console.log(err);
    }
  }


  useEffect(() => {

    const loadData = async () => {

      await fetchData();
    };

    loadData();

  }, []);

<Navbar />
  return (

    <div
    
        style={{
        background: "white",
        width: "100%",
        borderCollapse: "collapse",
        }}
    >
<Navbar />
      <h1>
        Store Owner Dashboard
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


      {
        data.length > 0 && (

          <div
            style={{
              background: "white",
              padding: "20px",
              borderRadius: "10px",
              marginBottom: "20px",
            }}
          >

            <h2>
              Store:
              {" "}
              {data[0].storeName}
            </h2>

            <h3>
              Average Rating:
              {" "}
              {data[0].averageRating}
            </h3>

          </div>
        )
      }


      <table
        border="1"
        cellPadding="10"

        style={{
          background: "white",
          width: "100%",
        }}
      >

        <thead>

          <tr>
            <th>User Name</th>
            <th>Email</th>
            <th>Rating</th>
          </tr>

        </thead>


        <tbody>

          {
            data.map((item, index) => (

              <tr key={index}>

                <td>
                  {item.userName}
                </td>

                <td>
                  {item.email}
                </td>

                <td>
                  {item.rating}
                </td>

              </tr>
            ))
          }

        </tbody>

      </table>

    </div>
  );
}