// src/states/threads/action.js
import api from '../../utils/api';
import { showLoading, hideLoading } from '../loading/slice';

const ActionType = {
  RECEIVE_THREADS: 'RECEIVE_THREADS',
  ADD_THREAD: 'ADD_THREAD',
  TOGGLE_UP_VOTE_THREAD: 'TOGGLE_UP_VOTE_THREAD',
  TOGGLE_DOWN_VOTE_THREAD: 'TOGGLE_DOWN_VOTE_THREAD',
  NEUTRALIZE_THREAD_VOTE: 'NEUTRALIZE_THREAD_VOTE',
};

function receiveThreadsActionCreator(threads) {
  return {
    type: ActionType.RECEIVE_THREADS,
    payload: { threads },
  };
}

function addThreadActionCreator(thread) {
  return {
    type: ActionType.ADD_THREAD,
    payload: { thread },
  };
}

function toggleUpVoteThreadActionCreator({ threadId, userId }) {
  return {
    type: ActionType.TOGGLE_UP_VOTE_THREAD,
    payload: { threadId, userId },
  };
}

function toggleDownVoteThreadActionCreator({ threadId, userId }) {
  return {
    type: ActionType.TOGGLE_DOWN_VOTE_THREAD,
    payload: { threadId, userId },
  };
}

function neutralizeThreadVoteActionCreator({ threadId, userId }) {
  return {
    type: ActionType.NEUTRALIZE_THREAD_VOTE,
    payload: { threadId, userId },
  };
}

function asyncAddThread({ title, body, category = '' }) {
  return async (dispatch) => {
    dispatch(showLoading());
    try {
      const thread = await api.createThread({ title, body, category });
      dispatch(addThreadActionCreator(thread));
    } catch (error) {
      alert(error.message);
      throw error;
    } finally {
      dispatch(hideLoading());
    }
  };
}

function asyncToggleUpVoteThread(threadId) {
  return async (dispatch, getState) => {
    const { authUser, threads } = getState();
    const thread = threads.find((t) => t.id === threadId);
    const isAlreadyUpVoted = thread.upVotesBy.includes(authUser.id);

    dispatch(
      isAlreadyUpVoted
        ? neutralizeThreadVoteActionCreator({ threadId, userId: authUser.id })
        : toggleUpVoteThreadActionCreator({ threadId, userId: authUser.id }),
    );

    try {
      if (isAlreadyUpVoted) {
        await api.neutralizeThreadVote(threadId);
      } else {
        await api.upVoteThread(threadId);
      }
    } catch (error) {
      alert(error.message);
      dispatch(
        isAlreadyUpVoted
          ? toggleUpVoteThreadActionCreator({ threadId, userId: authUser.id })
          : neutralizeThreadVoteActionCreator({ threadId, userId: authUser.id }),
      );
    }
  };
}

function asyncToggleDownVoteThread(threadId) {
  return async (dispatch, getState) => {
    const { authUser, threads } = getState();
    const thread = threads.find((t) => t.id === threadId);
    const isAlreadyDownVoted = thread.downVotesBy.includes(authUser.id);

    dispatch(
      isAlreadyDownVoted
        ? neutralizeThreadVoteActionCreator({ threadId, userId: authUser.id })
        : toggleDownVoteThreadActionCreator({ threadId, userId: authUser.id }),
    );

    try {
      if (isAlreadyDownVoted) {
        await api.neutralizeThreadVote(threadId);
      } else {
        await api.downVoteThread(threadId);
      }
    } catch (error) {
      alert(error.message);
      dispatch(
        isAlreadyDownVoted
          ? toggleDownVoteThreadActionCreator({ threadId, userId: authUser.id })
          : neutralizeThreadVoteActionCreator({ threadId, userId: authUser.id }),
      );
    }
  };
}

export {
  ActionType,
  receiveThreadsActionCreator,
  addThreadActionCreator,
  asyncAddThread,
  asyncToggleUpVoteThread,
  asyncToggleDownVoteThread,
};