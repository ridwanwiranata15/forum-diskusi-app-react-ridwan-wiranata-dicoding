import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { asyncPopulateUsersAndThreads } from '../states/shared/action';
import { asyncToggleUpVoteThread, asyncToggleDownVoteThread } from '../states/threads/action';
import ThreadsList from '../components/ThreadList';

function HomePage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { threads = [], users = [], authUser } = useSelector((state) => state);
  const [selectedCategory, setSelectedCategory] = useState('');

  useEffect(() => {
    dispatch(asyncPopulateUsersAndThreads());
  }, [dispatch]);

  const categories = [...new Set(threads.map((thread) => thread.category).filter(Boolean))];

  const filteredThreads = selectedCategory
    ? threads.filter((thread) => thread.category === selectedCategory)
    : threads;

  const threadListWithOwners = filteredThreads.map((thread) => ({
    ...thread,
    owner: users.find((user) => user.id === thread.ownerId),
  }));

  function handleUpVote(threadId) {
    if (!authUser) {
      alert('Silakan login terlebih dahulu untuk memberi vote.');
      navigate('/login');
      return;
    }
    dispatch(asyncToggleUpVoteThread(threadId));
  }

  function handleDownVote(threadId) {
    if (!authUser) {
      alert('Silakan login terlebih dahulu untuk memberi vote.');
      navigate('/login');
      return;
    }
    dispatch(asyncToggleDownVoteThread(threadId));
  }

  return (
    <section className="page-container">
      <div className="page-header">
        <div>
          <h1>Diskusi Terbaru</h1>
          <p className="subtitle">Jelajahi topik menarik atau bagikan pertanyaanmu ke komunitas.</p>
        </div>
      </div>

      {categories.length > 0 && (
        <div className="categories-section">
          <span className="categories-label">Filter Kategori:</span>
          <div className="categories-list">
            <button
              type="button"
              className={`category-chip ${selectedCategory === '' ? 'active' : ''}`}
              onClick={() => setSelectedCategory('')}
            >
              Semua
            </button>
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                className={`category-chip ${selectedCategory === category ? 'active' : ''}`}
                onClick={() => setSelectedCategory(category === selectedCategory ? '' : category)}
              >
                #{category}
              </button>
            ))}
          </div>
        </div>
      )}

      <ThreadsList
        threads={threadListWithOwners}
        authUserId={authUser?.id}
        onUpVote={handleUpVote}
        onDownVote={handleDownVote}
      />
    </section>
  );
}

export default HomePage;