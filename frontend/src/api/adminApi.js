import { api } from "./apiClient";

// Получить всех пользователей (только админ)
export async function getUsers() {
  return (await api.get("/users")).data;
}

// Получить пользователя по id
export async function getUserById(id) {
  return (await api.get(`/users/${id}`)).data;
}

// Обновить данные пользователя
export async function updateUser(id, userData) {
  return (await api.put(`/users/${id}`, userData)).data;
}

// Заблокировать пользователя (DELETE)
export async function blockUser(id) {
  return (await api.delete(`/users/${id}`)).data;
}

// Сменить роль (используем старый admin-эндпоинт, если нужен)
export async function setUserRole(userId, role) {
  return (await api.patch(`/admin/users/${userId}/role`, { role })).data;
}