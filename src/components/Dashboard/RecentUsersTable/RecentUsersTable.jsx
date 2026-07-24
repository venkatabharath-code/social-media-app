import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Eye, MoreHorizontal } from "lucide-react";
import {
  RECENT_USERS,
  RECENT_USERS_STATUS_CLASS,
} from "../../../data/dashboardUiData";
import "./RecentUsersTable.css";

const RecentUsersTable = ({
  users = RECENT_USERS,
  onSuspend,
  onDelete,
  onEdit,
}) => {
  const navigate = useNavigate();
  const [viewingUser, setViewingUser] = useState(null);
  const [editingUser, setEditingUser] = useState(null);
  const [openMenuId, setOpenMenuId] = useState(null);
  const [loadingId, setLoadingId] = useState(null);

  const performAction = (user, action) => {
    setOpenMenuId(null);
    setLoadingId(user.email);
    setTimeout(() => {
      setLoadingId(null);
      if (action === "suspend" && onSuspend) onSuspend(user);
      if (action === "delete" && onDelete) onDelete(user);
    }, 300);
  };

  const saveEdit = (e) => {
    e.preventDefault();
    const newName = e.target.name.value;
    setEditingUser(null);
    setLoadingId(editingUser.email);
    setTimeout(() => {
      setLoadingId(null);
      if (onEdit) onEdit(editingUser, newName);
    }, 300);
  };

  const UserModal = ({ user, onClose }) => (
    <>
      <div className="ru-modal-backdrop" onClick={onClose} />
      <div
        className="card ru-modal shadow-lg p-4"
        onKeyDown={(e) => e.key === "Escape" && onClose()}
        tabIndex={-1}
        ref={(el) => el && el.focus()}
      >
        <div className="d-flex align-items-center mb-4">
          <span
            className={`ru-avatar d-flex align-items-center justify-content-center ${user.color} me-3 ru-modal-avatar`}
          >
            {user.initials}
          </span>
          <div>
            <h4 className="ru-modal-name m-0 mb-1">{user.name}</h4>
            <div className="ru-modal-email">{user.email}</div>
          </div>
        </div>
        <div className="ru-modal-details mb-4">
          <p className="mb-2 d-flex justify-content-between">
            <strong>Joined:</strong> <span>{user.joined}</span>
          </p>
          <p className="mb-2 d-flex justify-content-between">
            <strong>Status:</strong>{" "}
            <span
              className={`ru-badge ${RECENT_USERS_STATUS_CLASS[user.status] ?? "ru-badge-neutral"}`}
            >
              {user.status}
            </span>
          </p>
          <p className="mb-2 d-flex justify-content-between">
            <strong>Role:</strong> <span>User</span>
          </p>
        </div>
        <div className="d-flex justify-content-end">
          <button className="btn btn-secondary" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </>
  );

  const EditModal = ({ user, onClose, onSave }) => (
    <>
      <div className="ru-modal-backdrop" onClick={onClose} />
      <div
        className="card ru-modal shadow-lg p-4"
        onKeyDown={(e) => e.key === "Escape" && onClose()}
        tabIndex={-1}
        ref={(el) => el && el.focus()}
      >
        <h4 className="ru-modal-name m-0 mb-4">Edit User</h4>
        <form onSubmit={onSave}>
          <div className="mb-3">
            <label className="d-block mb-1 form-label-sm">Name</label>
            <input
              type="text"
              name="name"
              defaultValue={user.name}
              className="w-100 p-2 border rounded form-input"
              required
            />
          </div>
          <div className="mb-4">
            <label className="d-block mb-1 form-label-sm">Email</label>
            <input
              type="email"
              defaultValue={user.email}
              className="w-100 p-2 border rounded bg-light text-muted form-input"
              disabled
            />
          </div>
          <div className="d-flex justify-content-end gap-2">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onClose}
            >
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </>
  );

  return (
    <div className="card ru-card d-flex flex-column position-relative">
      <div className="ru-header d-flex justify-content-between align-items-center">
        <h3 className="ru-title">Recent Users</h3>
        <button
          className="view-all-btn"
          onClick={() => navigate("/dashboard/total-users")}
        >
          View All
        </button>
      </div>

      <div className="ru-table-wrap">
        <table className="ru-table">
          <thead>
            <tr>
              <th>User</th>
              <th>Email</th>
              <th>Joined</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u, index) => {
              const isNearBottom = index >= users.length - 2;
              return (
                <tr key={u.email} className="ru-row">
                  <td>
                    <div className="ru-user-cell d-flex align-items-center">
                      <span
                        className={`ru-avatar d-flex align-items-center justify-content-center ${u.color}`}
                      >
                        {u.initials}
                      </span>
                      <span className="ru-name">{u.name}</span>
                    </div>
                  </td>
                  <td className="ru-email">{u.email}</td>
                  <td className="ru-joined">{u.joined}</td>
                  <td>
                    {loadingId === u.email ? (
                      <div className="loading-spinner loading-spinner-sm" />
                    ) : (
                      <span
                        className={`ru-badge d-inline-flex align-items-center ${RECENT_USERS_STATUS_CLASS[u.status] ?? "ru-badge-neutral"}`}
                      >
                        {u.status}
                      </span>
                    )}
                  </td>
                  <td>
                    <div className="ru-actions d-flex align-items-center position-relative">
                      <button
                        className="ru-action-btn d-flex align-items-center justify-content-center"
                        aria-label="View user"
                        onClick={() => setViewingUser(u)}
                      >
                        <Eye size={15} />
                      </button>
                      <button
                        className="ru-action-btn d-flex align-items-center justify-content-center"
                        aria-label="More options"
                        onClick={() =>
                          setOpenMenuId(openMenuId === u.email ? null : u.email)
                        }
                      >
                        <MoreHorizontal size={15} />
                      </button>

                      {openMenuId === u.email && (
                        <>
                          <div
                            className="ru-menu-overlay"
                            onClick={() => setOpenMenuId(null)}
                          ></div>
                          <div
                            className={`ru-context-menu shadow-sm rounded border p-1 ${isNearBottom ? "ru-context-menu-up" : ""}`}
                          >
                            <button
                              className="ru-menu-item"
                              onClick={() => {
                                setOpenMenuId(null);
                                setViewingUser(u);
                              }}
                            >
                              View Profile
                            </button>
                            <button
                              className="ru-menu-item"
                              onClick={() => {
                                setOpenMenuId(null);
                                setEditingUser(u);
                              }}
                            >
                              Edit User
                            </button>
                            <button
                              className="ru-menu-item ru-menu-item-warning"
                              onClick={() => performAction(u, "suspend")}
                            >
                              Suspend User
                            </button>
                            <button
                              className="ru-menu-item ru-menu-item-danger"
                              onClick={() => performAction(u, "delete")}
                            >
                              Delete User
                            </button>
                          </div>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {viewingUser && (
        <UserModal user={viewingUser} onClose={() => setViewingUser(null)} />
      )}

      {editingUser && (
        <EditModal
          user={editingUser}
          onClose={() => setEditingUser(null)}
          onSave={saveEdit}
        />
      )}
    </div>
  );
};

export default RecentUsersTable;
