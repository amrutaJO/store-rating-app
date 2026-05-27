import { useState } from "react";

import { useNavigate } from "react-router-dom";

import api from "../api";


export default function Signup() {

  const navigate = useNavigate();

  const [name, setName] =
    useState("");

  const [email, setEmail] =
    useState("");

  const [address, setAddress] =
    useState("");

  const [password, setPassword] =
    useState("");


  const signup = async () => {

    try {

      await api.post(
        "/auth/signup",
        {
          name,
          email,
          address,
          password,
        }
      );

      alert("Signup successful");

      navigate("/");

    } catch (err) {

      console.log(err);

      alert(
        err.response?.data?.message ||
        "Signup failed"
      );
    }
  };


return (

  <div
    style={{
      display: "flex",

      justifyContent: "center",

      alignItems: "center",

      height: "100vh",
    }}
  >

    <div className="card">

      <h1>
        Signup
      </h1>


      <input
        type="text"

        placeholder="Name"

        value={name}

        onChange={(e) =>
          setName(e.target.value)
        }
      />

      <br /><br />


      <input
        type="email"

        placeholder="Email"

        value={email}

        onChange={(e) =>
          setEmail(e.target.value)
        }
      />

      <br /><br />


      <input
        type="text"

        placeholder="Address"

        value={address}

        onChange={(e) =>
          setAddress(e.target.value)
        }
      />

      <br /><br />


      <input
        type="password"

        placeholder="Password"

        value={password}

        onChange={(e) =>
          setPassword(e.target.value)
        }
      />

      <br /><br />


      <button onClick={signup}>
        Signup
      </button>

      <p></p>
      <button onClick={() =>
        navigate("/")
      }
    >
      Go To Login
    </button>

    </div>

  </div>
);

}