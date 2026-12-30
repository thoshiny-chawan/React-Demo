import { Link } from "react-router-dom";
import { useState } from "react";

function UserList({
  users = [],
  onEdit,
  onDelete,
  onSelectUser
}) {

  const [editUser, setEditUser] = useState(null);
  const [deleteUser, setDeleteUser] = useState(null);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  console.log("UsersList:", users);
  console.log("isARRAYList", Array.isArray(users));
  console.log("userList rendered");

  function openEditModal(user) {
    setEditUser(user);
    setName(user.name);
    setEmail(user.email);
  }

  function handleEditSubmit(e) {
    e.preventDefault();

    if (!name.trim() || !email.trim()) {
      return;
    }

    onEdit({
      ...editUser,
      name: name.trim(),
      email: email.trim()
    });

    setEditUser(null);
  }

  function handleDelete() {
    onDelete(deleteUser.id);
    setDeleteUser(null);
  }

  return (
    <div className="user-list">

      <h2>User List ({users.length})</h2>

      {users.length === 0 ? (
        <p>No users found</p>
      ) : (
        users.map((user) => (
          <div className="user-card" key={user.id}>

            <Link
              to={`/user/${user.id}`}
              className="user-card-link"
            >
              <h3>{user.name}</h3>
              <p>{user.email}</p>
            </Link>

            <button
              className="edit-btn"
              onClick={() => openEditModal(user)}
            >
              Edit
            </button>

            <button
              className="delete-btn"
              onClick={() => setDeleteUser(user)}
            >
              Delete
            </button>

          </div>
        ))
      )}

    
      {editUser && (
        <div className="modal-overlay">
          <div className="modal-box">

            <h2>Edit User</h2>

            <form onSubmit={handleEditSubmit}>

              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter name"
              />

              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter email"
              />

              <div className="modal-buttons">

                <button
                  type="button"
                  onClick={() => setEditUser(null)}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="edit-btn"
                >
                  Save
                </button>

              </div>

            </form>

          </div>
        </div>
      )}


      {deleteUser && (
        <div className="modal-overlay">
          <div className="modal-box">

            <h2>Delete User</h2>

            <p>
              Are you sure you want to delete{" "}
              <strong>{deleteUser.name}</strong>?
            </p>

            <div className="modal-buttons">

              <button
                type="button"
                onClick={() => setDeleteUser(null)}
              >
                Cancel
              </button>

              <button
                type="button"
                className="delete-btn"
                onClick={handleDelete}
              >
                Delete
              </button>

            </div>

          </div>
        </div>
      )}

    </div>
  );
}

export default UserList;