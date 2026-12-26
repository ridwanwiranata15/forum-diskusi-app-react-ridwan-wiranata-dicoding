
import api from '../../../utils/api';
import { showLoading, hideLoading } from '../../loading/slice';
import {
  ActionType,
  asyncReceiveLeaderboards,
} from '../action';

jest.mock('../../../utils/api', () => ({
  __esModule: true,
  default: {
    getLeaderboards: jest.fn(),
  },
}));

describe('leaderboards thunk', () => {
  let dispatch;

  const fakeLeaderboards = [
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

  beforeEach(() => {
    dispatch = jest.fn();
    jest.clearAllMocks();
    global.alert = jest.fn();
  });

  describe('asyncReceiveLeaderboards', () => {
    // Skenario 1:
    // Berhasil mengambil data leaderboard dari API.
    it('should dispatch leaderboard data when API succeeds', async () => {
      // Arrange
      api.getLeaderboards.mockResolvedValue(fakeLeaderboards);

      // Act
      await asyncReceiveLeaderboards()(dispatch);

      // Assert
      expect(api.getLeaderboards).toHaveBeenCalledTimes(1);

      expect(dispatch).toHaveBeenNthCalledWith(
        1,
        showLoading(),
      );

      expect(dispatch).toHaveBeenNthCalledWith(2, {
        type: ActionType.RECEIVE_LEADERBOARDS,
        payload: {
          leaderboards: fakeLeaderboards,
        },
      });

      expect(dispatch).toHaveBeenNthCalledWith(
        3,
        hideLoading(),
      );

      expect(global.alert).not.toHaveBeenCalled();
    });

    // Skenario 2:
    // Menampilkan pesan error ketika pengambilan data leaderboard gagal.
    it('should display error and hide loading when API fails', async () => {
      // Arrange
      const error = new Error('Gagal mengambil data leaderboard');

      api.getLeaderboards.mockRejectedValue(error);

      // Act
      await asyncReceiveLeaderboards()(dispatch);

      // Assert
      expect(api.getLeaderboards).toHaveBeenCalledTimes(1);

      expect(dispatch).toHaveBeenNthCalledWith(
        1,
        showLoading(),
      );

      expect(global.alert).toHaveBeenCalledWith(
        'Gagal mengambil data leaderboard',
      );

      expect(dispatch).toHaveBeenLastCalledWith(
        hideLoading(),
      );

      expect(dispatch).not.toHaveBeenCalledWith(
        expect.objectContaining({
          type: ActionType.RECEIVE_LEADERBOARDS,
        }),
      );
    });
  });
});
