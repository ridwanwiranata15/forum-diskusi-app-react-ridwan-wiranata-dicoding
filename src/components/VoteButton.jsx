import { FaThumbsUp, FaThumbsDown } from 'react-icons/fa';

function VoteButton({
  upVotesBy = [],
  downVotesBy = [],
  authUserId,
  onUpVote,
  onDownVote,
}) {
  const isUpVoted = authUserId ? upVotesBy.includes(authUserId) : false;
  const isDownVoted = authUserId ? downVotesBy.includes(authUserId) : false;

  return (
    <div className="vote-buttons">
      <button
        type="button"
        className={`vote-btn ${isUpVoted ? 'up-voted' : ''}`}
        onClick={onUpVote}
        title="Up vote"
      >
        <FaThumbsUp /> <span>{upVotesBy.length}</span>
      </button>
      <button
        type="button"
        className={`vote-btn ${isDownVoted ? 'down-voted' : ''}`}
        onClick={onDownVote}
        title="Down vote"
      >
        <FaThumbsDown /> <span>{downVotesBy.length}</span>
      </button>
    </div>
  );
}

export default VoteButton;