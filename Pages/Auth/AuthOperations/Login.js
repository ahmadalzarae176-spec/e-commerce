import axios from "axios";
import { useEffect, useRef, useState } from "react";
import { baseURL, LOGIN } from "../../../Api/Api";
import LoadingSubmit from "../../../Components/Loading/Loading";
import Cookie from "cookie-universal";
import { Form } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import "../AuthOperations/Auth.css";

export default function Login() {
  //States
  const [form, setform] = useState({
    email: "",
    password: "",
  });
  const navigate = useNavigate();
  // Err
  const [err, setErr] = useState("");

  // Ref
  const focus = useRef("");

  //Loading

  const [loading, setLoading] = useState(false);

  // Cookies
  const cookie = Cookie();

  //    Handle Form Change
  function handleChange(e) {
    setform({ ...form, [e.target.name]: e.target.value });
  }

  //  Handel Focus
  useEffect(() => {
    focus.current.focus();
  },[])

  //  Handle Submit
  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await axios.post(`${baseURL}/${LOGIN}`, {
        email: form.email,
        password: form.password,
      });
      setLoading(false);
      const token = res.data.token;
      const role = res.data.user.role;
      const go = role === "1995" ? "users" : "writer";
      cookie.set("e-commerce", token);
      window.location.pathname = `/dashboard/${go}`;
    } catch (err) {
      console.log(err);
      setLoading(false);
      if (err.response.status === 401) {
        setErr("Wrong Email Or Password");
      } else {
        setErr("Internel Server Error");
      }
    }
  }

  return (
    <>
      {loading && <LoadingSubmit />}
      <div className="container">
        <div className="row" style={{ height: "100vh" }}>
          <Form onSubmit={handleSubmit} className="form">
            <div className="custom-form">
              <h1 className="mb-5">Login Now</h1>

              <Form.Group className="form-custom">
                <Form.Control
                  ref={focus}
                  type="email"
                  name="email"
                  onChange={handleChange}
                  value={form.email}
                  placeholder="Enter Your Email..."
                  required
                />
                <Form.Label>Email:</Form.Label>
              </Form.Group>
              <Form.Group className="form-custom">
                <Form.Control
                  type="password"
                  name="password"
                  onChange={handleChange}
                  value={form.password}
                  placeholder="Enter Your Password..."
                  minLength="6"
                  required
                />
                <Form.Label>Password:</Form.Label>
              </Form.Group>
              <button className="btn btn-primary">Login</button>
              <div className="google-btn">
                <a href={`http://127.0.0.1:8000/login-google`}>
                  <div className="google-icon-wrapper">
                    <img
                      className="google-icon"
                      src="https://Google-lo.jpg"
                      /*  alt="sign in with google" */
                    />
                  </div>
                  <p className="btn-text">
                    <b>sign in with google</b>
                  </p>
                </a>
              </div>
              {err !== "" && <span className="error">{err}</span>}
            </div>
          </Form>
        </div>
      </div>
    </>
  );
}
