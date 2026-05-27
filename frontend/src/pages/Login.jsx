import { useState } from "react";

import { useNavigate } from "react-router-dom";

import api from "../api";

export default function Login() {

  const navigate = useNavigate();

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");


  const login = async () => {

    try {

      const res = await api.post(
        "/auth/login",
        {
          email,
          password,
        }
      );

      console.log(res.data);

      localStorage.setItem(
        "token",
        res.data.token
      );

      localStorage.setItem(
        "user",
        JSON.stringify(res.data.user)
      );

      alert("Login successful");
      if (
        res.data.user.role === "ADMIN"
      ) {

        navigate("/admin");

      }

      else if (
        res.data.user.role === "OWNER"
      ) {

        navigate("/owner");

      }

      else {

        navigate("/dashboard");
      }
    } catch (err) {

      console.log(err);

      alert(
        err.response?.data?.message ||
        "Login failed"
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

      <h1>Login</h1>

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
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) =>
          setPassword(e.target.value)
        }
      />
      <br />
      <br />
    

      <button onClick={login}>
        Login
      </button>
      <p></p>
      <button
        onClick={() =>
          navigate("/signup")
        }
      >
        Go To Signup
      </button>

    </div>

  </div>
  );
}