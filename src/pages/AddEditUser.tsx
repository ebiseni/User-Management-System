import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams, useNavigate } from "react-router-dom";
import type { RootState, AppDispatch } from "../app/store";
import { addUser, updateUser } from "../features/userSlice";

export const AddEditUser: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();

  const isEditMode = Boolean(id);

  const existingUser = useSelector((state: RootState) =>
    state.users.list.find((u) => u.id === Number(id)),
  );

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [city, setCity] = useState("");
  const [street, setStreet] = useState("");
  const [zipcode, setZipcode] = useState("");

  useEffect(() => {
    if (isEditMode && existingUser) {
      setName(existingUser.name || "");
      setEmail(existingUser.email || "");

      if (existingUser.address) {
        setCity(existingUser.address.city || "");
        setStreet(existingUser.address.street || "");
        setZipcode(existingUser.address.zipcode || "");
      }
    }
  }, [isEditMode, existingUser]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!name || !email) {
      alert("Please enter both a Name and Email address.");
      return;
    }

    const userData = {
      id:
        isEditMode && existingUser
          ? existingUser.id
          : Math.floor(Math.random() * 10000),
      name,
      email,
      address: {
        city,
        street,
        zipcode,
      },
    };

    if (isEditMode) {
      dispatch(updateUser(userData));
    } else {
      dispatch(addUser(userData));
    }

    navigate("/users");
  };

  const inputStyle = {
    width: "100%",
    padding: "10px",
    backgroundColor: "#2a2a32",
    color: "#f3f4f6",
    border: "1px solid #374151",
    borderRadius: "6px",
    boxSizing: "border-box" as const,
  };

  return (
    <div style={{ maxWidth: "450px", margin: "0 auto", padding: "20px" }}>
      <h2
        style={{ textAlign: "center", marginBottom: "30px", color: "#f3f4f6" }}
      >
        {isEditMode ? "Edit User Details" : "Register New User"}
      </h2>

      <form
        onSubmit={handleSubmit}
        style={{ display: "flex", flexDirection: "column", gap: "20px" }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
          <label style={{ fontSize: "14px", color: "#9ca3af" }}>
            Full Name
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            style={inputStyle}
            required
          />
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
          <label style={{ fontSize: "14px", color: "#9ca3af" }}>
            Email Address
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={inputStyle}
            required
          />
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
          <label style={{ fontSize: "14px", color: "#9ca3af" }}>City</label>
          <input
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            style={inputStyle}
          />
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
          <label style={{ fontSize: "14px", color: "#9ca3af" }}>Street</label>
          <input
            type="text"
            value={street}
            onChange={(e) => setStreet(e.target.value)}
            style={inputStyle}
          />
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
          <label style={{ fontSize: "14px", color: "#9ca3af" }}>Zip Code</label>
          <input
            type="text"
            value={zipcode}
            onChange={(e) => setZipcode(e.target.value)}
            style={inputStyle}
          />
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "10px",
            marginTop: "10px",
          }}
        >
          <button
            type="submit"
            style={{
              padding: "12px",
              backgroundColor: "#22c55e",
              color: "#fff",
              border: "none",
              borderRadius: "6px",
              fontWeight: "bold",
              cursor: "pointer",
            }}
          >
            {isEditMode ? "Save Changes" : "Create User"}
          </button>

          <button
            type="button"
            onClick={() => navigate("/users")}
            style={{
              padding: "12px",
              backgroundColor: "#374151",
              color: "#f3f4f6",
              border: "none",
              borderRadius: "6px",
              fontWeight: "bold",
              cursor: "pointer",
            }}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};
