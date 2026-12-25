import { useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import {
  asyncReceiveThreadDetail,
  asyncAddComment,
  asyncToggleUpVoteThreadDetail,
  asyncToggleDownVoteThreadDetail,
  asyncToggleUpVoteComment,
  asyncToggleDownVoteComment,
} from '../states/threadDetail/action';
import { postedAt } from '../utils';
import VoteButton from '../components/VoteButton';
import CommentInput from '../components/CommentInput';
import CommentItem from '../components/CommentItem';

function DetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { threadDetail, authUser } = useSelector((state) => state);

  useEffect(() => {
    dispatch(asyncReceiveThreadDetail(id));
  }, [id, dispatch]);

  if (!threadDetail) {
    return (
      <section className="page-container">
        <p className="loading-text">Memuat detail thread...</p>
      </section>
    );
  }

  function handleUpVoteThread() {
    if (!authUser) {
      alert('Silakan login terlebih dahulu untuk memberi vote.');
      navigate('/login');
      return;
    }
    dispatch(asyncToggleUpVoteThreadDetail());
  }

  function handleDownVoteThread() {
    if (!authUser) {
      alert('Silakan login terlebih dahulu untuk memberi vote.');
      navigate('/login');
      return;
    }
    dispatch(asyncToggleDownVoteThreadDetail());
  }

  function handleAddComment(content) {
    dispatch(asyncAddComment({ threadId: id, content }));
  }

  function handleUpVoteComment(commentId) {
    if (!authUser) {
      alert('Silakan login terlebih dahulu untuk memberi vote.');
      navigate('/login');
      return;
    }
    dispatch(asyncToggleUpVoteComment(commentId));
  }

  function handleDownVoteComment(commentId) {
    if (!authUser) {
      alert('Silakan login terlebih dahulu untuk memberi vote.');
      navigate('/login');
      return;
    }
    dispatch(asyncToggleDownVoteComment(commentId));
  }

  return (
    <section className="page-container">
      <Link to="/" className="back-link">&larr; Kembali ke daftar thread</Link>

      <article className="thread-detail-card">
        <div className="thread-card-header">
          <span className="thread-category">#{threadDetail.category || 'umum'}</span>
          <span className="thread-time">{postedAt(threadDetail.createdAt)}</span>
        </div>

        <h1 className="thread-detail-title">{threadDetail.title}</h1>

        <div className="thread-detail-owner">
          <img src={threadDetail.owner.avatar} alt={threadDetail.owner.name} className="avatar-md" />
          <div>
            <strong>{threadDetail.owner.name}</strong>
            <span className="owner-label">Penulis Thread</span>
          </div>
        </div>

        <div
          className="thread-detail-body"
          dangerouslySetInnerHTML={{ __html: threadDetail.body }}
        />

        <div className="thread-detail-footer">
          <VoteButton
            upVotesBy={threadDetail.upVotesBy}
            downVotesBy={threadDetail.downVotesBy}
            authUserId={authUser?.id}
            onUpVote={handleUpVoteThread}
            onDownVote={handleDownVoteThread}
          />
        </div>
      </article>

      <section className="comments-section">
        {authUser ? (
          <CommentInput onAddComment={handleAddComment} />
        ) : (
          <div className="login-prompt">
            <p>
              <Link to="/login">Masuk</Link> untuk memberikan komentar pada diskusi ini.
            </p>
          </div>
        )}

        <h2>Komentar ({threadDetail.comments.length})</h2>
        <div className="comments-list">
          {threadDetail.comments.map((comment) => (
            <CommentItem
              key={comment.id}
              {...comment}
              authUserId={authUser?.id}
              onUpVote={handleUpVoteComment}
              onDownVote={handleDownVoteComment}
            />
          ))}
        </div>
      </section>
    </section>
  );
}

export default DetailPage;