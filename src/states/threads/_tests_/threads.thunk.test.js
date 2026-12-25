
import api from '../../../utils/api';
import { showLoading, hideLoading } from '../../loading/slice';
import {
  ActionType,
  asyncAddThread,
  asyncToggleUpVoteThread,
  asyncToggleDownVoteThread,
} from '../action';

jest.mock('../../../utils/api', () => ({
  __esModule: true,
  default: {
    createThread: jest.fn(),
    upVoteThread: jest.fn(),
    downVoteThread: jest.fn(),
    neutralizeThreadVote: jest.fn(),
  },
}));

describe('threads thunk', () => {
  let dispatch;

  const authUser = {
    id: 'user-1',
  };

  const thread = {
    id: 'thread-1',
    title: 'Belajar Jest',
    body: 'Belajar Redux Thunk',
    upVotesBy: [],
    downVotesBy: [],
  };

  beforeEach(() => {
    dispatch = jest.fn();
    jest.clearAllMocks();
    global.alert = jest.fn();
  });

  describe('asyncAddThread', () => {
    const threadInput = {
      title: 'Belajar Jest',
      body: 'Belajar pengujian Redux Thunk',
      category: 'programming',
    };

    const fakeThread = {
      id: 'thread-1',
      ...threadInput,
      ownerId: 'user-1',
    };

    it('should dispatch actions and add thread when API succeeds', async () => {
      // Arrange
      api.createThread.mockResolvedValue(fakeThread);

      // Act
      await asyncAddThread(threadInput)(dispatch);

      // Assert
      expect(api.createThread).toHaveBeenCalledWith(threadInput);

      expect(dispatch).toHaveBeenNthCalledWith(1, showLoading());

      expect(dispatch).toHaveBeenNthCalledWith(2, {
        type: ActionType.ADD_THREAD,
        payload: { thread: fakeThread },
      });

      expect(dispatch).toHaveBeenNthCalledWith(3, hideLoading());
    });

    it('should dispatch hideLoading and throw error when API fails', async () => {
      // Arrange
      const error = new Error('Gagal menambahkan thread');
      api.createThread.mockRejectedValue(error);

      // Act & Assert
      await expect(
        asyncAddThread(threadInput)(dispatch),
      ).rejects.toThrow('Gagal menambahkan thread');

      expect(dispatch).toHaveBeenCalledWith(showLoading());
      expect(dispatch).toHaveBeenLastCalledWith(hideLoading());

      expect(global.alert).toHaveBeenCalledWith(
        'Gagal menambahkan thread',
      );
    });
  });

  describe('asyncToggleUpVoteThread', () => {
    it('should dispatch upvote action when user has not voted', async () => {
      // Arrange
      const getState = () => ({
        authUser,
        threads: [thread],
      });

      api.upVoteThread.mockResolvedValue({});

      // Act
      await asyncToggleUpVoteThread('thread-1')(dispatch, getState);

      // Assert
      expect(dispatch).toHaveBeenCalledWith({
        type: ActionType.TOGGLE_UP_VOTE_THREAD,
        payload: {
          threadId: 'thread-1',
          userId: 'user-1',
        },
      });

      expect(api.upVoteThread).toHaveBeenCalledWith('thread-1');
    });

    it('should neutralize vote when user has already upvoted', async () => {
      // Arrange
      const getState = () => ({
        authUser,
        threads: [
          {
            ...thread,
            upVotesBy: ['user-1'],
          },
        ],
      });

      api.neutralizeThreadVote.mockResolvedValue({});

      // Act
      await asyncToggleUpVoteThread('thread-1')(dispatch, getState);

      // Assert
      expect(dispatch).toHaveBeenCalledWith({
        type: ActionType.NEUTRALIZE_THREAD_VOTE,
        payload: {
          threadId: 'thread-1',
          userId: 'user-1',
        },
      });

      expect(api.neutralizeThreadVote).toHaveBeenCalledWith('thread-1');
    });
  });

  describe('asyncToggleDownVoteThread', () => {
    it('should dispatch downvote action when user has not voted', async () => {
      // Arrange
      const getState = () => ({
        authUser,
        threads: [thread],
      });

      api.downVoteThread.mockResolvedValue({});

      // Act
      await asyncToggleDownVoteThread('thread-1')(dispatch, getState);

      // Assert
      expect(dispatch).toHaveBeenCalledWith({
        type: ActionType.TOGGLE_DOWN_VOTE_THREAD,
        payload: {
          threadId: 'thread-1',
          userId: 'user-1',
        },
      });

      expect(api.downVoteThread).toHaveBeenCalledWith('thread-1');
    });
  });
});
