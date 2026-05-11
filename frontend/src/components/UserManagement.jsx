import { useEffect, useState } from "react";
import { getUsers, setUserRole, blockUser } from "../api/adminApi";

export default function UserManagement({ isAdmin }) {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const loadUsers = async () => {
    if (!isAdmin) return;
    setLoading(true);
    try {
      const data = await getUsers();
      setUsers(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isAdmin) loadUsers();
  }, [isAdmin]);

  const handleRoleChange = async (userId, newRole) => {
    try {
      await setUserRole(userId, newRole);
      await loadUsers();
    } catch (err) {
      alert("Не удалось изменить роль: " + err.message);
    }
  };

  const handleBlock = async (userId) => {
    if (!confirm("Заблокировать пользователя? Он не сможет войти.")) return;
    try {
      await blockUser(userId);
      await loadUsers();
    } catch (err) {
      alert("Ошибка блокировки: " + err.message);
    }
  };

  if (!isAdmin) return null;

  return (
    <div style={{ marginTop: 30, borderTop: "2px solid #e5e7eb", paddingTop: 20 }}>
      <h2>👥 Управление пользователями (администратор)</h2>
      {loading && <div>Загрузка...</div>}
      {error && <div style={{ color: "red" }}>{error}</div>}
      <ul style={{ listStyle: "none", padding: 0 }}>
        {users.map((u) => (
          <li key={u.id} style={{ border: "1px solid #ddd", marginBottom: 10, padding: 12, borderRadius: 12 }}>
            <div><strong>{u.email}</strong> – {u.first_name} {u.last_name} – <em>роль: {u.role}</em> – {u.isActive === false && <span style={{ color: "red" }}>🔒 Заблокирован</span>}</div>
            <div style={{ marginTop: 8 }}>
              <select value={u.role} onChange={(e) => handleRoleChange(u.id, e.target.value)}>
                <option value="user">Пользователь</option>
                <option value="seller">Продавец</option>
                <option value="admin">Администратор</option>
              </select>
              <button onClick={() => handleBlock(u.id)} style={{ marginLeft: 10, background: "#fee2e2", color: "#991b1b", border: "none", padding: "6px 12px", borderRadius: 8 }}>
                Заблокировать
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}