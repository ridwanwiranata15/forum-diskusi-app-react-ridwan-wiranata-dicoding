import { Link } from 'react-router-dom';
import { FaComments, FaTrophy, FaPlus, FaSignOutAlt, FaSignInAlt } from 'react-icons/fa';

function Navigation({ authUser, onSignOut }) {
  return (
    <header className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="navbar-brand">
          <FaComments />
          <span>ForumDiskusi</span>
        </Link>

        <nav className="navbar-links">
          <Link to="/" className="nav-link">
            <FaComments /> <span>Threads</span>
          </Link>
          <Link to="/leaderboards" className="nav-link">
            <FaTrophy /> <span>Leaderboard</span>
          </Link>
          {authUser ? (
            <>
              <Link to="/new" className="nav-link nav-btn-primary">
                <FaPlus /> <span>Buat Thread</span>
              </Link>
              <div className="nav-user">
                <img src={authUser.avatar} alt={authUser.name} className="nav-avatar" />
                <span className="nav-username">{authUser.name}</span>
              </div>
              <button type="button" onClick={onSignOut} className="nav-link nav-btn-logout" title="Logout">
                <FaSignOutAlt /> <span>Keluar</span>
              </button>
            </>
          ) : (
            <Link to="/login" className="nav-link nav-btn-primary">
              <FaSignInAlt /> <span>Masuk</span>
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}

export default Navigation;