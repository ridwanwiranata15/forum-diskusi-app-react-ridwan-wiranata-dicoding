
import threadsReducer from '../reducer';
import { ActionType } from '../action';

describe('threadsReducer function', () => {
  const initialThreads = [
    {
      id: 'thread-1',
      title: 'Belajar React',
      upVotesBy: [],
      downVotesBy: [],
    },
    {
      id: 'thread-2',
      title: 'Belajar Redux',
      upVotesBy: ['user-2'],
      downVotesBy: [],
    },
  ];

  // Skenario 1:
  // Mengembalikan daftar thread ketika menerima action RECEIVE_THREADS.
  it('should return threads when RECEIVE_THREADS action is dispatched', () => {
    const action = {
      type: ActionType.RECEIVE_THREADS,
      payload: {
        threads: initialThreads,
      },
    };

    const nextState = threadsReducer([], action);

    expect(nextState).toEqual(initialThreads);
  });

  // Skenario 2:
  // Menambahkan thread baru ke urutan paling atas.
  it('should add new thread when ADD_THREAD action is dispatched', () => {
    const newThread = {
      id: 'thread-3',
      title: 'Belajar Jest',
      upVotesBy: [],
      downVotesBy: [],
    };

    const action = {
      type: ActionType.ADD_THREAD,
      payload: {
        thread: newThread,
      },
    };

    const nextState = threadsReducer(initialThreads, action);

    expect(nextState).toHaveLength(3);
    expect(nextState[0]).toEqual(newThread);
    expect(nextState[1]).toEqual(initialThreads[0]);
  });

  // Skenario 3:
  // Menambahkan upvote dan menghapus downvote pengguna yang sama.
  it('should add upvote and remove existing downvote', () => {
    const threads = [
      {
        id: 'thread-1',
        title: 'Belajar React',
        upVotesBy: [],
        downVotesBy: ['user-1', 'user-2'],
      },
    ];

    const action = {
      type: ActionType.TOGGLE_UP_VOTE_THREAD,
      payload: {
        threadId: 'thread-1',
        userId: 'user-1',
      },
    };

    const nextState = threadsReducer(threads, action);

    expect(nextState[0].upVotesBy).toContain('user-1');
    expect(nextState[0].downVotesBy).not.toContain('user-1');
    expect(nextState[0].downVotesBy).toContain('user-2');
  });

  // Skenario 4:
  // Menghapus upvote dan downvote pengguna ketika vote dinetralkan.
  it('should neutralize user vote when NEUTRALIZE_THREAD_VOTE is dispatched', () => {
    const threads = [
      {
        id: 'thread-1',
        title: 'Belajar React',
        upVotesBy: ['user-1', 'user-2'],
        downVotesBy: ['user-3'],
      },
    ];

    const action = {
      type: ActionType.NEUTRALIZE_THREAD_VOTE,
      payload: {
        threadId: 'thread-1',
        userId: 'user-1',
      },
    };

    const nextState = threadsReducer(threads, action);

    expect(nextState[0].upVotesBy).not.toContain('user-1');
    expect(nextState[0].upVotesBy).toContain('user-2');
    expect(nextState[0].downVotesBy).toEqual(['user-3']);
  });
});
