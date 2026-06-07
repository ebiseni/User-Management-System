import React from "react";
import { useSelector } from "react-redux";
import { useParams, useNavigate, Link } from "react-router-dom";
import type { RootState } from "../app/store";

export const UserDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  // Find the detailed user record from Redux (convert id to match user id type)
  const user = useSelector((state: RootState) =>
    state.users.list.find((u) => String(u.id) === id),
  );

  if (!user) {
    return (
      <div style={{ padding: "40px", textAlign: "center", color: "#9ca3af" }}>
        <h3>User Record Not Found</h3>
        <button
          onClick={() => navigate("/users")}
          style={{
            padding: "10px 16px",
            backgroundColor: "#374151",
            color: "#fff",
            border: "none",
            borderRadius: "6px",
            marginTop: "15px",
            cursor: "pointer",
          }}
        >
          Return to Dashboard
        </button>
      </div>
    );
  }

  // Reusable styling layout rules for actions
  const actionButtonStyle = {
    padding: "10px 20px",
    borderRadius: "6px",
    fontSize: "14px",
    fontWeight: "600",
    textDecoration: "none",
    border: "none",
    cursor: "pointer",
    textAlign: "center" as const,
  };

  return (
    <div style={{ maxWidth: "550px", margin: "40px auto", padding: "0 20px" }}>
      <div
        style={{
          backgroundColor: "#1e1e24",
          border: "1px solid #2d2d34",
          borderRadius: "12px",
          padding: "30px",
          boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.3)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "20px",
            marginBottom: "24px",
            borderBottom: "1px solid #2d2d34",
            paddingBottom: "20px",
          }}
        >
          <div
            style={{
              width: "60px",
              height: "60px",
              borderRadius: "50%",
              backgroundColor: "#2563eb",
              color: "#ffffff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: "700",
              fontSize: "24px",
            }}
          >
            {user.name.charAt(0).toUpperCase()}
          </div>
          <div>
            <h2
              style={{
                margin: 0,
                fontSize: "22px",
                color: "#f3f4f6",
                fontWeight: "700",
              }}
            >
              Profile Details
            </h2>
            <p
              style={{
                margin: "4px 0 0 0",
                color: "#9ca3af",
                fontSize: "13px",
              }}
            >
              System Account ID: #{user.id}
            </p>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "16px",
            marginBottom: "30px",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
            <span
              style={{
                fontSize: "12px",
                color: "#9ca3af",
                fontWeight: "600",
                textTransform: "uppercase",
                letterSpacing: "0.5px",
              }}
            >
              Full Name
            </span>
            <span style={{ fontSize: "16px", color: "#f3f4f6" }}>
              {user.name}
            </span>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
            <span
              style={{
                fontSize: "12px",
                color: "#9ca3af",
                fontWeight: "600",
                textTransform: "uppercase",
                letterSpacing: "0.5px",
              }}
            >
              Email Address
            </span>
            <span style={{ fontSize: "16px", color: "#f3f4f6" }}>
              {user.email}
            </span>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
            <span
              style={{
                fontSize: "12px",
                color: "#9ca3af",
                fontWeight: "600",
                textTransform: "uppercase",
                letterSpacing: "0.5px",
              }}
            >
              City / Location
            </span>
            <span style={{ fontSize: "16px", color: "#f3f4f6" }}>
              {user.address?.city || "N/A"}
            </span>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
            <span
              style={{
                fontSize: "12px",
                color: "#9ca3af",
                fontWeight: "600",
                textTransform: "uppercase",
                letterSpacing: "0.5px",
              }}
            >
              Street Address
            </span>
            <span style={{ fontSize: "16px", color: "#f3f4f6" }}>
              {user.address?.street || "N/A"}
            </span>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
            <span
              style={{
                fontSize: "12px",
                color: "#9ca3af",
                fontWeight: "600",
                textTransform: "uppercase",
                letterSpacing: "0.5px",
              }}
            >
              Zip Code
            </span>
            <span style={{ fontSize: "16px", color: "#f3f4f6" }}>
              {user.address?.zipcode || "N/A"}
            </span>
          </div>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "12px",
            borderTop: "1px solid #2d2d34",
            paddingTop: "20px",
          }}
        >
          <button
            onClick={() => navigate("/users")}
            style={{
              ...actionButtonStyle,
              backgroundColor: "#374151",
              color: "#f3f4f6",
            }}
          >
            ← Back to List
          </button>

          <Link
            to={`/edit-user/${user.id}`}
            style={{
              ...actionButtonStyle,
              backgroundColor: "#0e7490",
              color: "#ffffff",
            }}
          >
            Edit Profile
          </Link>
        </div>
      </div>
    </div>
  );
};
