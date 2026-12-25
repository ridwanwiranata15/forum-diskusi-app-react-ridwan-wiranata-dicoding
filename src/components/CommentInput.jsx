import { useState } from 'react';

function CommentInput({ onAddComment }) {
  const [content, setContent] = useState('');

  function handleSubmit(event) {
    event.preventDefault();
    if (!content.trim()) return;
    onAddComment(content);
    setContent('');
  }

  return (
    <form onSubmit={handleSubmit} className="comment-form">
      <h3>Beri Komentar</h3>
      <textarea
        rows="4"
        placeholder="Tulis tanggapan atau jawabanmu di sini..."
        value={content}
        onChange={(e) => setContent(e.target.value)}
        required
      />
      <button type="submit" className="btn-primary">
        Kirim Komentar
      </button>
    </form>
  );
}

export default CommentInput;