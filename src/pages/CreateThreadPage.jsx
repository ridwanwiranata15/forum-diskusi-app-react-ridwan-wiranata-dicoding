import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, Navigate } from 'react-router-dom';
import { asyncAddThread } from '../states/threads/action';

function CreateThreadPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const authUser = useSelector((state) => state.authUser);

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('');
  const [body, setBody] = useState('');

  if (!authUser) {
    return <Navigate to="/login" replace />;
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (!title.trim() || !body.trim()) return;
    try {
      await dispatch(asyncAddThread({ title, body, category }));
      navigate('/');
    } catch {
      // error sudah ditangani alert di thunk
    }
  }

  return (
    <section className="page-container">
      <div className="form-card">
        <h1>Buat Thread Baru</h1>
        <p className="subtitle">Mulai diskusi baru dan dapatkan tanggapan dari komunitas.</p>

        <form onSubmit={handleSubmit} className="app-form">
          <div className="form-group">
            <label htmlFor="title">Judul Thread</label>
            <input
              id="title"
              type="text"
              placeholder="Contoh: Tips belajar Redux Toolkit untuk pemula"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="category">Kategori (opsional)</label>
            <input
              id="category"
              type="text"
              placeholder="Contoh: redux, react, javascript"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label htmlFor="body">Isi Diskusi</label>
            <textarea
              id="body"
              rows="8"
              placeholder="Tulis isi thread atau pertanyaan secara jelas..."
              value={body}
              onChange={(e) => setBody(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="btn-primary btn-full">
            Publikasikan Thread
          </button>
        </form>
      </div>
    </section>
  );
}

export default CreateThreadPage;