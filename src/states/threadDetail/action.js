// src/states/threadDetail/action.js
import api from '../../utils/api';
import { showLoading, hideLoading } from '../loading/slice';

const ActionType = {
  RECEIVE_THREAD_DETAIL: 'RECEIVE_THREAD_DETAIL',
  CLEAR_THREAD_DETAIL: 'CLEAR_THREAD_DETAIL',
  ADD_COMMENT: 'ADD_COMMENT',
  TOGGLE_UP_VOTE_THREAD_DETAIL: 'TOGGLE_UP_VOTE_THREAD_DETAIL',
  TOGGLE_DOWN_VOTE_THREAD_DETAIL: 'TOGGLE_DOWN_VOTE_THREAD_DETAIL',
  NEUTRALIZE_THREAD_DETAIL_VOTE: 'NEUTRALIZE_THREAD_DETAIL_VOTE',
  TOGGLE_UP_VOTE_COMMENT: 'TOGGLE_UP_VOTE_COMMENT',
  TOGGLE_DOWN_VOTE_COMMENT: 'TOGGLE_DOWN_VOTE_COMMENT',
  NEUTRALIZE_COMMENT_VOTE: 'NEUTRALIZE_COMMENT_VOTE',
};

function receiveThreadDetailActionCreator(threadDetail) {
  return {
    type: ActionType.RECEIVE_THREAD_DETAIL,
    payload: { threadDetail },
  };
}

function clearThreadDetailActionCreator() {
  return {
    type: ActionType.CLEAR_THREAD_DETAIL,
  };
}

function addCommentActionCreator(comment) {
  return {
    type: ActionType.ADD_COMMENT,
    payload: { comment },
  };
}

function asyncReceiveThreadDetail(threadId) {
  return async (dispatch) => {
    dispatch(showLoading());
    dispatch(clearThreadDetailActionCreator());
    try {
      const threadDetail = await api.getThreadDetail(threadId);
      dispatch(receiveThreadDetailActionCreator(threadDetail));
    } catch (error) {
      alert(error.message);
    }
    dispatch(hideLoading());
  };
}

function asyncAddComment({ threadId, content }) {
  return async (dispatch) => {
    dispatch(showLoading());
    try {
      const comment = await api.createComment({ threadId, content });
      dispatch(addCommentActionCreator(comment));
    } catch (error) {
      alert(error.message);
    }
    dispatch(hideLoading());
  };
}

function asyncToggleUpVoteThreadDetail() {
  return async (dispatch, getState) => {
    const { authUser, threadDetail } = getState();
    const isAlreadyUpVoted = threadDetail.upVotesBy.includes(authUser.id);

    dispatch({
      type: isAlreadyUpVoted
        ? ActionType.NEUTRALIZE_THREAD_DETAIL_VOTE
        : ActionType.TOGGLE_UP_VOTE_THREAD_DETAIL,
      payload: { userId: authUser.id },
    });

    try {
      if (isAlreadyUpVoted) {
        await api.neutralizeThreadVote(threadDetail.id);
      } else {
        await api.upVoteThread(threadDetail.id);
      }
    } catch (error) {
      alert(error.message);
      dispatch(asyncReceiveThreadDetail(threadDetail.id));
    }
  };
}

function asyncToggleDownVoteThreadDetail() {
  return async (dispatch, getState) => {
    const { authUser, threadDetail } = getState();
    const isAlreadyDownVoted = threadDetail.downVotesBy.includes(authUser.id);

    dispatch({
      type: isAlreadyDownVoted
        ? ActionType.NEUTRALIZE_THREAD_DETAIL_VOTE
        : ActionType.TOGGLE_DOWN_VOTE_THREAD_DETAIL,
      payload: { userId: authUser.id },
    });

    try {
      if (isAlreadyDownVoted) {
        await api.neutralizeThreadVote(threadDetail.id);
      } else {
        await api.downVoteThread(threadDetail.id);
      }
    } catch (error) {
      alert(error.message);
      dispatch(asyncReceiveThreadDetail(threadDetail.id));
    }
  };
}

function asyncToggleUpVoteComment(commentId) {
  return async (dispatch, getState) => {
    const { authUser, threadDetail } = getState();
    const comment = threadDetail.comments.find((c) => c.id === commentId);
    const isAlreadyUpVoted = comment.upVotesBy.includes(authUser.id);

    dispatch({
      type: isAlreadyUpVoted
        ? ActionType.NEUTRALIZE_COMMENT_VOTE
        : ActionType.TOGGLE_UP_VOTE_COMMENT,
      payload: { commentId, userId: authUser.id },
    });

    try {
      if (isAlreadyUpVoted) {
        await api.neutralizeCommentVote({ threadId: threadDetail.id, commentId });
      } else {
        await api.upVoteComment({ threadId: threadDetail.id, commentId });
      }
    } catch (error) {
      alert(error.message);
      dispatch(asyncReceiveThreadDetail(threadDetail.id));
    }
  };
}

function asyncToggleDownVoteComment(commentId) {
  return async (dispatch, getState) => {
    const { authUser, threadDetail } = getState();
    const comment = threadDetail.comments.find((c) => c.id === commentId);
    const isAlreadyDownVoted = comment.downVotesBy.includes(authUser.id);

    dispatch({
      type: isAlreadyDownVoted
        ? ActionType.NEUTRALIZE_COMMENT_VOTE
        : ActionType.TOGGLE_DOWN_VOTE_COMMENT,
      payload: { commentId, userId: authUser.id },
    });

    try {
      if (isAlreadyDownVoted) {
        await api.neutralizeCommentVote({ threadId: threadDetail.id, commentId });
      } else {
        await api.downVoteComment({ threadId: threadDetail.id, commentId });
      }
    } catch (error) {
      alert(error.message);
      dispatch(asyncReceiveThreadDetail(threadDetail.id));
    }
  };
}

export {
  ActionType,
  receiveThreadDetailActionCreator,
  clearThreadDetailActionCreator,
  addCommentActionCreator,
  asyncReceiveThreadDetail,
  asyncAddComment,
  asyncToggleUpVoteThreadDetail,
  asyncToggleDownVoteThreadDetail,
  asyncToggleUpVoteComment,
  asyncToggleDownVoteComment,
};