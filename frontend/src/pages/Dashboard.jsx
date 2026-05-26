import { useEffect, useState } from "react";
import api from "../api";

export default function Dashboard() {
  const [stores, setStores] = useState([]);

  const user = JSON.parse(localStorage.getItem("user"));

  const fetchStores = async () => {
    try {
      const res = await api.get(`/user/stores/${user.id}`);
      setStores(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchStores();
  }, []);

  const rateStore = async (storeId, rating) => {
    await api.post("/user/rate", {
      userId: user.id,
      storeId,
      rating,
    });

    fetchStores(); 
  };

  return (
    <div>
      <h2>Dashboard</h2>

      {stores.map((s) => (
        <div key={s.id}>
          <h3>{s.name}</h3>
          <p>{s.address}</p>

          <p>Avg: {s.avgRating}</p>
          <p>Your: {s.myRating}</p>

          {[1, 2, 3, 4, 5].map((r) => (
            <button key={r} onClick={() => rateStore(s.id, r)}>
              {r}
            </button>
          ))}
        </div>
      ))}
    </div>
  );
}