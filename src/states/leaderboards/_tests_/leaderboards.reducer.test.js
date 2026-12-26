
import leaderboardsReducer from '../reducer';
import { ActionType } from '../action';

describe('leaderboardsReducer function', () => {
  // Skenario 1:
  // Mengembalikan data leaderboard ketika menerima action RECEIVE_LEADERBOARDS.
  it('should return leaderboards when RECEIVE_LEADERBOARDS action is dispatched', () => {
    const initialLeaderboards = [
      {
        user: {
          id: 'user-1',
          name: 'Ridwan',
          avatar: 'https://example.com/avatar.png',
        },
        score: 150,
      },
      {
        user: {
          id: 'user-2',
          name: 'Budi',
          avatar: 'https://example.com/avatar2.png',
        },
        score: 100,
      },
    ];

    const action = {
      type: ActionType.RECEIVE_LEADERBOARDS,
      payload: {
        leaderboards: initialLeaderboards,
      },
    };

    const nextState = leaderboardsReducer([], action);

    expect(nextState).toEqual(initialLeaderboards);
    expect(nextState).toHaveLength(2);
  });

  // Skenario 2:
  // Mempertahankan state sebelumnya ketika menerima action yang tidak dikenal.
  it('should return current state when unknown action is dispatched', () => {
    const currentLeaderboards = [
      {
        user: {
          id: 'user-1',
          name: 'Ridwan',
          avatar: 'https://example.com/avatar.png',
        },
        score: 150,
      },
    ];

    const action = {
      type: 'UNKNOWN_ACTION',
    };

    const nextState = leaderboardsReducer(currentLeaderboards, action);

    expect(nextState).toEqual(currentLeaderboards);
    expect(nextState).toBe(currentLeaderboards);
  });

  // Skenario 3:
  // Mengembalikan array kosong sebagai state awal jika belum ada data.
  it('should return empty array as initial state', () => {
    const nextState = leaderboardsReducer(undefined, {});

    expect(nextState).toEqual([]);
    expect(nextState).toHaveLength(0);
  });
});
