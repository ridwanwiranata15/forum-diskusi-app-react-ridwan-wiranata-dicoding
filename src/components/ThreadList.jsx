import ThreadItem from './ThreadItem';

function ThreadsList({ threads, authUserId, onUpVote, onDownVote }) {
  if (!threads.length) {
    return (
      <div className="empty-state">
        <p>Belum ada thread untuk kategori ini.</p>
      </div>
    );
  }

  return (
    <div className="threads-list">
      {threads.map((thread) => (
        <ThreadItem
          key={thread.id}
          {...thread}
          authUserId={authUserId}
          onUpVote={onUpVote}
          onDownVote={onDownVote}
        />
      ))}
    </div>
  );
}

export default ThreadsList;