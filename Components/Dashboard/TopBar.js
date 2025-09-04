import { faBars } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useContext, useEffect, useState } from "react";
import { Menu } from "../../context/MenuContext";
import { LOGOUT, USER } from "../../Api/Api";
import { Navigate } from "react-router-dom";
import { Axios } from "../../Api/axios";
import { Dropdown, DropdownButton } from "react-bootstrap";
import Cookie from "cookie-universal";

export default function TopBar() {
  const menu = useContext(Menu);
  const setIsOpen = menu.setIsOpen;
  const cookie = Cookie;
  const [name, setName] = useState("");

  useEffect(() => {
    Axios.get(`/${USER}`)
      .then((data) => setName(data.data.name))
      .catch(() => Navigate("/login", { replace: true }));
  }, []);

  async function handleLogOut() {
    try {
      const res = await Axios.get(`/${LOGOUT}`);
      cookie.remove("e-commerce");
      window.location.pathname = "/login";
    } catch (err) {
      console.log(err);
    }
  }

  return (
    <div className="top-bar rounded mb-3 py-2 shadow-sm">
      <div className=" d-flex align-item-center justify-content-between h-100">
        <div
          className="d-flex align-item-center gap-5"
          style={{ marginTop: "10px" }}
        >
          <h3>E-Commerce</h3>
          <FontAwesomeIcon
            onClick={() => setIsOpen((Prev) => !Prev)}
            cursor={"pointer"}
            icon={faBars}
            style={{ marginTop: "10px" }}
          />
        </div>
        <div style={{ marginTop: "15px" }}>
          <DropdownButton id="dropdown-basic-button" title={name}>
            <Dropdown.Item onClick={handleLogOut}>Logout</Dropdown.Item>
          </DropdownButton>
        </div>
      </div>
    </div>
  );
}
