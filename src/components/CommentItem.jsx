import { postedAt } from '../utils';
import VoteButton from './VoteButton';

function CommentItem({
  id,
  content,
  createdAt,
  owner,
  upVotesBy,
  downVotesBy,
  authUserId,
  onUpVote,
  onDownVote,
}) {
  return (
    <div className="comment-card">
      <div className="comment-header">
        <div className="comment-owner">
          <img src={owner.avatar} alt={owner.name} className="avatar-sm" />
          <strong>{owner.name}</strong>
        </div>
        <span className="comment-time">{postedAt(createdAt)}</span>
      </div>

      <div
        className="comment-content"
        dangerouslySetInnerHTML={{ __html: content }}
      />

      <div className="comment-footer">
        <VoteButton
          upVotesBy={upVotesBy}
          downVotesBy={downVotesBy}
          authUserId={authUserId}
          onUpVote={() => onUpVote(id)}
          onDownVote={() => onDownVote(id)}
        />
      </div>
    </div>
  );
}

export default CommentItem;