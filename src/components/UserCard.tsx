import React from "react";
import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { deleteUser } from "../features/userSlice";
import type { AppDispatch } from "../app/store";

interface UserCardProps {
  user: {
    id: number;
    name: string;
    email: string;
    address?: {
      city: string;
      street?: string;
      zipcode?: string;
    };
  };
}

export const UserCard: React.FC<UserCardProps> = ({ user }) => {
  const dispatch = useDispatch<AppDispatch>();

  const handleDelete = () => {
    if (window.confirm(`Are you sure you want to remove ${user.name}?`)) {
      dispatch(deleteUser(user.id));
    }
  };

  const buttonStyle = {
    padding: "8px 12px",
    borderRadius: "6px",
    fontSize: "13px",
    fontWeight: "600",
    textDecoration: "none",
    border: "none",
    cursor: "pointer",
    textAlign: "center" as const,
    flex: 1,
    display: "inline-block",
  };

  return (
    <div
      style={{
        backgroundColor: "#1e1e24",
        border: "1px solid #2d2d34",
        padding: "24px",
        borderRadius: "12px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "between",
        boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "14px",
          marginBottom: "16px",
        }}
      >
        <div
          style={{
            width: "42px",
            height: "42px",
            borderRadius: "50%",
            backgroundColor: "#3b82f6",
            color: "#fff",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontWeight: "700",
            fontSize: "16px",
          }}
        >
          {user.name.charAt(0).toUpperCase()}
        </div>
        <div style={{ overflow: "hidden" }}>
          <h3
            style={{
              margin: 0,
              fontSize: "18px",
              color: "#f3f4f6",
              fontWeight: "600",
              whiteSpace: "nowrap",
              textOverflow: "ellipsis",
            }}
          >
            {user.name}
          </h3>
          <span style={{ fontSize: "12px", color: "#9ca3af" }}>
            ID: #{user.id}
          </span>
        </div>
      </div>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "8px",
          fontSize: "13px",
          color: "#9ca3af",
          borderTop: "1px solid #2d2d34",
          paddingTop: "14px",
          marginBottom: "20px",
        }}
      >
        <div>
          <strong style={{ color: "#f3f4f6" }}>Email:</strong> {user.email}
        </div>
        <div>
          <strong style={{ color: "#f3f4f6" }}>Location:</strong>{" "}
          {user.address?.street || "N/A"}, {user.address?.city || "N/A"}
        </div>
        <div>
          <strong style={{ color: "#f3f4f6" }}>Zip Code:</strong>{" "}
          {user.address?.zipcode || "N/A"}
        </div>
      </div>

      <div style={{ display: "flex", gap: "8px", marginTop: "auto" }}>
        <Link
          to={`/users/${user.id}`}
          style={{
            ...buttonStyle,
            backgroundColor: "#2d2d34",
            color: "#f3f4f6",
          }}
        >
          View
        </Link>

        <Link
          to={`/edit-user/${user.id}`}
          style={{
            ...buttonStyle,
            backgroundColor: "#0e7490",
            color: "#ffffff",
          }}
        >
          Edit
        </Link>

        <button
          onClick={handleDelete}
          style={{
            ...buttonStyle,
            backgroundColor: "#991b1b",
            color: "#ffffff",
          }}
        >
          Delete
        </button>
      </div>
    </div>
  );
};
