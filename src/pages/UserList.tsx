import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import type { RootState, AppDispatch } from "../app/store";
import { fetchUsers } from "../features/userSlice";
import { UserCard } from "../components/UserCard";

export const UserList: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const { list, loading, error } = useSelector(
    (state: RootState) => state.users,
  );

  useEffect(() => {
    if (list.length === 0 && !loading) {
      dispatch(fetchUsers());
    }
  }, [dispatch, list.length]);

  if (loading) return <h2>Loading users... Please wait.</h2>;
  if (error) return <h2>Error: {error}</h2>;

  return (
    <div style={{ padding: "20px 0", minHeight: "100vh", color: "#f3f4f6" }}>
      <div
        style={{
          display: "flex",
          flexDirection: "row",
          flexWrap: "wrap",
          justifyContent: "space-between",
          alignItems: "center",
          gap: "20px",
          marginBottom: "32px",
          borderBottom: "1px solid #2d2d34",
          paddingBottom: "20px",
        }}
      >
        <div style={{ flex: "1 1 280px" }}>
          {" "}
          <h1
            style={{
              margin: 0,
              fontSize: "26px",
              fontWeight: "700",
              letterSpacing: "-0.5px",
              color: "#f3f4f6",
            }}
          >
            User Management System
          </h1>
          <p
            style={{
              margin: "6px 0 0 0",
              color: "#9ca3af",
              fontSize: "14px",
              lineHeight: "1.4",
            }}
          >
            Manage your system users, profiles, and routing locations.
          </p>
        </div>

        <button
          onClick={() => navigate("/add-user")}
          style={{
            padding: "12px 20px",
            backgroundColor: "#2563eb",
            color: "#ffffff",
            border: "none",
            borderRadius: "8px",
            fontWeight: "600",
            fontSize: "14px",
            cursor: "pointer",
            boxShadow: "0 4px 12px rgba(37, 99, 235, 0.2)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "8px",
            whiteSpace: "nowrap",
            height: "46px",
            flex: "1 1 auto",
            maxWidth: "180px",
          }}
        >
          <span style={{ fontSize: "18px", fontWeight: "bold" }}>+</span> Add
          New User
        </button>
      </div>

      {loading && (
        <p style={{ color: "#9ca3af", textAlign: "center" }}>
          Syncing repository information...
        </p>
      )}
      {error && (
        <p style={{ color: "#ef4444", textAlign: "center" }}>Error: {error}</p>
      )}

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
          gap: "20px",
        }}
      >
        {list.map((user) => (
          <UserCard key={user.id} user={user} />
        ))}
      </div>
    </div>
  );
};
