import { Link } from 'react-router-dom';
import { FaRegCommentAlt } from 'react-icons/fa';
import { postedAt } from '../utils';
import VoteButton from './VoteButton';

function ThreadItem({
  id,
  title,
  body,
  category,
  createdAt,
  upVotesBy,
  downVotesBy,
  totalComments,
  owner,
  authUserId,
  onUpVote,
  onDownVote,
}) {
  const plainText = body.replace(/<[^>]+>/g, '');
  const snippet = plainText.length > 180 ? `${plainText.slice(0, 180)}...` : plainText;

  return (
    <article className="thread-card">
      <div className="thread-card-header">
        <span className="thread-category">#{category || 'umum'}</span>
        <span className="thread-time">{postedAt(createdAt)}</span>
      </div>

      <h3 className="thread-title">
        <Link to={`/threads/${id}`}>{title}</Link>
      </h3>

      <p className="thread-body-snippet">{snippet}</p>

      <div className="thread-card-footer">
        <div className="thread-owner">
          {owner?.avatar && (
            <img src={owner.avatar} alt={owner.name} className="avatar-sm" />
          )}
          <span>Dibuat oleh <strong>{owner?.name || 'Anonim'}</strong></span>
        </div>

        <div className="thread-actions">
          <VoteButton
            upVotesBy={upVotesBy}
            downVotesBy={downVotesBy}
            authUserId={authUserId}
            onUpVote={() => onUpVote(id)}
            onDownVote={() => onDownVote(id)}
          />
          <Link to={`/threads/${id}`} className="comment-count">
            <FaRegCommentAlt /> <span>{totalComments}</span>
          </Link>
        </div>
      </div>
    </article>
  );
}

export default ThreadItem;