import { useState, useEffect } from "react";
import { getProductById, updateProduct } from "../api/productsApi";

export default function ProductDetailModal({ productId, onClose, onUpdated, canEdit }) {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editMode, setEditMode] = useState(false);
  const [form, setForm] = useState({ title: "", price: 0, category: "", description: "" });

  useEffect(() => {
    if (!productId) return;
    getProductById(productId)
      .then((p) => {
        setProduct(p);
        setForm({
          title: p.title,
          price: p.price,
          category: p.category || "",
          description: p.description || "",
        });
        setLoading(false);
      })
      .catch((err) => {
        alert("Ошибка загрузки товара");
        onClose();
      });
  }, [productId, onClose]);

  const handleSave = async () => {
    try {
      await updateProduct(productId, form);
      alert("Товар обновлён");
      setEditMode(false);
      setProduct({ ...product, ...form });
      if (onUpdated) onUpdated();
    } catch (err) {
      alert("Ошибка обновления: " + err.message);
    }
  };

  if (loading) return <div style={{ padding: 20 }}>Загрузка...</div>;
  if (!product) return null;

  return (
    <div style={{
      position: "fixed", top: 0, left: 0, right: 0, bottom: 0,
      background: "rgba(0,0,0,0.5)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000
    }}>
      <div style={{ background: "white", padding: 24, borderRadius: 16, minWidth: 400, maxWidth: 500 }}>
        <h3>📦 Детали товара</h3>
        {editMode ? (
          <>
            <input value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} placeholder="Название" style={{ width: "100%", marginBottom: 8 }} />
            <input type="number" value={form.price} onChange={e => setForm({ ...form, price: +e.target.value })} placeholder="Цена" style={{ width: "100%", marginBottom: 8 }} />
            <input value={form.category} onChange={e => setForm({ ...form, category: e.target.value })} placeholder="Категория" style={{ width: "100%", marginBottom: 8 }} />
            <textarea value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} placeholder="Описание" style={{ width: "100%", marginBottom: 8 }} rows={3} />
            <button onClick={handleSave} style={{ marginRight: 8 }}>Сохранить</button>
            <button onClick={() => setEditMode(false)}>Отмена</button>
          </>
        ) : (
          <>
            <p><strong>Название:</strong> {product.title}</p>
            <p><strong>Цена:</strong> {product.price} ₽</p>
            <p><strong>Категория:</strong> {product.category || "—"}</p>
            <p><strong>Описание:</strong> {product.description || "—"}</p>
            <p><strong>ID:</strong> {product.id}</p>
            {canEdit && <button onClick={() => setEditMode(true)} style={{ marginRight: 8 }}>✏️ Редактировать</button>}
            <button onClick={onClose}>Закрыть</button>
          </>
        )}
      </div>
    </div>
  );
}