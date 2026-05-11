const express = require("express");
const { authMiddleware, requireRole } = require("../middleware/authJwt");
const { users, publicUser } = require("../store/usersStore");

const router = express.Router();

/**
 * Все маршруты /api/users доступны только администратору.
 */

// GET /api/users – список всех пользователей
router.get("/", authMiddleware, requireRole("admin"), (req, res) => {
  res.json(users.map(publicUser));
});

// GET /api/users/:id – получить одного пользователя
router.get("/:id", authMiddleware, requireRole("admin"), (req, res) => {
  const user = users.find(u => u.id === req.params.id);
  if (!user) {
    return res.status(404).json({ error: "user_not_found", message: "Пользователь не найден" });
  }
  res.json(publicUser(user));
});

// PUT /api/users/:id – обновить информацию о пользователе (first_name, last_name, email)
router.put("/:id", authMiddleware, requireRole("admin"), (req, res) => {
  const { first_name, last_name, email } = req.body;
  const user = users.find(u => u.id === req.params.id);
  if (!user) {
    return res.status(404).json({ error: "user_not_found", message: "Пользователь не найден" });
  }
  if (first_name !== undefined) user.first_name = String(first_name);
  if (last_name !== undefined) user.last_name = String(last_name);
  if (email !== undefined) user.email = String(email).toLowerCase();
  res.json(publicUser(user));
});

// DELETE /api/users/:id – заблокировать пользователя (устанавливаем флаг isActive = false)
// Для простоты – удаляем из массива (или добавляем поле isActive)
// Добавим поле isActive в модель пользователя (см. следующий пункт)
router.delete("/:id", authMiddleware, requireRole("admin"), (req, res) => {
  const userIndex = users.findIndex(u => u.id === req.params.id);
  if (userIndex === -1) {
    return res.status(404).json({ error: "user_not_found", message: "Пользователь не найден" });
  }
  // Вместо удаления из массива установим isActive = false
  users[userIndex].isActive = false;
  res.json({ ok: true, message: "Пользователь заблокирован" });
});

module.exports = router;