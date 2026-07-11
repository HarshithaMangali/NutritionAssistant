import { useEffect, useState } from "react";
import API from "../services/api";

function Profile() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await API.get("/users/profile", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setUser(response.data.user);
    } catch (error) {
      console.log(error);
      alert("Unable to fetch profile");
    }
  };

  if (!user) {
    return <h2 style={{ textAlign: "center" }}>Loading...</h2>;
  }

  return (
    <div style={{ padding: "30px" }}>
      <h1>My Profile</h1>

      <hr />

      <h3>Name</h3>
      <p>{user.name}</p>

      <h3>Email</h3>
      <p>{user.email}</p>

      <h3>User ID</h3>
      <p>{user._id}</p>
    </div>
  );
}

export default Profile;