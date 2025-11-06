import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../../theme/scss/AdminUsersPage.scss";

export function AdminUsersPage() {
  const navigate = useNavigate();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [unauthorized, setUnauthorized] = useState(false);

  useEffect(() => {
    const role = localStorage.getItem("role");
    const token = localStorage.getItem("token");

    if (role !== "admin") {
      setUnauthorized(true);
      setLoading(false);
      return;
    }

    if (token) {
      axios
        .get("http://localhost:3001/users-with-profiles", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        })
        .then((res) => {
          setUsers(res.data);
          setLoading(false);
        })
        .catch((err) => {
          console.error("Ошибка загрузки пользователей:", err);
          setUnauthorized(true);
          setLoading(false);
        });
    } else {
      setUnauthorized(true);
      setLoading(false);
    }
  }, []);

  if (loading) {
    return <div className="admin-users">Загрузка...</div>;
  }

  if (unauthorized) {
    return (
      <div className="admin-users">
        <h2>Доступ запрещён</h2>
        <p>У вас нет прав для просмотра этой страницы.</p>
      </div>
    );
  }

  return (
    <div className="admin-users">
      <h2>Пользователи сайта</h2>
      <div className="admin-users__list">
        {users.map((user) => (
          <div key={user.idUser} className="admin-users__card">
            <h3>{user.email}</h3>
            {user.profile ? (
              <>
                <p>ФИО: {user.profile.fullName || "—"}</p>
                <p>Класс: {user.profile.grade || "—"}</p>
                <button
                  className="admin-users__edit-btn"
                  onClick={() =>
                    navigate(`/admin/profile/${user.profile.idProfile}`)
                  }
                >
                  ✏️ Редактировать профиль
                </button>
              </>
            ) : (
              <p>Профиль не создан</p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
