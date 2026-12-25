import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { FaTrophy } from 'react-icons/fa';
import { asyncReceiveLeaderboards } from '../states/leaderboards/action';

function LeaderboardPage() {
  const dispatch = useDispatch();
  const leaderboards = useSelector((state) => state.leaderboards);

  useEffect(() => {
    dispatch(asyncReceiveLeaderboards());
  }, [dispatch]);

  return (
    <section className="page-container">
      <div className="page-header">
        <div>
          <h1><FaTrophy className="trophy-icon" /> Klasemen Pengguna Aktif</h1>
          <p className="subtitle">Pengguna dengan kontribusi dan interaksi tertinggi di forum.</p>
        </div>
      </div>

      <div className="leaderboard-card">
        <div className="leaderboard-header">
          <span>Peringkat &amp; Pengguna</span>
          <span>Skor</span>
        </div>

        <div className="leaderboard-list">
          {leaderboards.map(({ user, score }, index) => (
            <div key={user.id} className="leaderboard-row">
              <div className="leaderboard-user">
                <span className={`rank-badge ${index < 3 ? `rank-${index + 1}` : ''}`}>
                  {index + 1}
                </span>
                <img src={user.avatar} alt={user.name} className="avatar-md" />
                <div>
                  <strong>{user.name}</strong>
                  <span className="user-email">{user.email}</span>
                </div>
              </div>
              <span className="leaderboard-score">{score}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default LeaderboardPage;