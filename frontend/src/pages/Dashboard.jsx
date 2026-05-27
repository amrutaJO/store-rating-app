import {
  useEffect,
  useState,
} from "react";

import api from "../api";
import Navbar from "../components/Navbar";

export default function Dashboard() {

  const [stores, setStores] =
    useState([]);

  const [search, setSearch] =
    useState("");


  async function fetchStores() {

    try {

      const token =
        localStorage.getItem("token");

      const res = await api.get(
        `/user/stores?search=${search}`,
        {
          headers: {
            Authorization:
              `Bearer ${token}`,
          },
        }
      );

      setStores(res.data);

    } catch (err) {

      console.log(err);
    }
  }


  async function rateStore(
    storeId,
    rating
  ) {

    try {

      const token =
        localStorage.getItem("token");

      await api.post(
        "/user/rate-store",
        {
          storeId,
          rating,
        },
        {
          headers: {
            Authorization:
              `Bearer ${token}`,
          },
        }
      );

      alert("Rating submitted");

      await fetchStores();

    } catch (err) {

      console.log(err);
    }
  }


useEffect(() => {

  const loadStores = async () => {
    await fetchStores();
  };

  loadStores();

}, []);


  return (

<div
  style={{
    padding: "20px",
    background: "#f5f5f5",
    minHeight: "100vh",
  }}
>
      <Navbar />
      <h1>Dashboard</h1>
      <button
  style={{
    margin: "5px",
    padding: "8px 12px",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  }}
  onClick={() => {

    localStorage.clear();

    window.location.href = "/";
  }}
>
  Logout
</button>
<input
  type="text"
  placeholder="Search stores"
  value={search}
  onChange={(e) =>
    setSearch(e.target.value)
  }

  style={{
    padding: "8px",
    marginLeft: "10px",
  }}
/>

<button
  onClick={fetchStores}

  style={{
    marginLeft: "10px",
    padding: "8px 15px",
    cursor: "pointer",
  }}
>
  Search
</button>

      <br />
      <br />

      {
        Array.isArray(stores) &&

        stores.map((s) => (

          <div
            key={s.id}
            style={{
              background: "white",
              padding: "20px",
              borderRadius: "10px",
              marginBottom: "20px",
              boxShadow:
                "0 2px 10px rgba(0,0,0,0.1)",
            }}
          >

            <h3>{s.name}</h3>

            <p>{s.address}</p>

            <p>
              Overall Rating:
              {" "}
              {s.overallRating || "No Ratings"}
            </p>

            <p>
              Your Rating:
              {" "}
              {s.userRating || "Not Rated"}
            </p>

            {
              [1,2,3,4,5].map((r) => (

                <button
                style={{
                  margin: "5px",
                  padding: "8px 12px",
                  border: "none",
                  borderRadius: "5px",
                  cursor: "pointer",
                }}
                  key={r}
                  onClick={() =>
                    rateStore(s.id, r)
                  }
                >
                  {r}
                </button>
              ))
            }

          </div>
        ))
      }

    </div>
  );
}