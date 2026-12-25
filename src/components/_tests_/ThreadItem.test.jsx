
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import ThreadItem from '../ThreadItem';

describe('ThreadItem component', () => {
  const mockThread = {
    id: 'thread-123',
    title: 'Belajar React untuk Pemula',
    body: '<p>React adalah library JavaScript untuk membangun antarmuka pengguna.</p>',
    category: 'programming',
    createdAt: '2026-12-25T08:00:00.000Z',
    upVotesBy: ['user-1'],
    downVotesBy: ['user-2'],
    totalComments: 5,
    owner: {
      name: 'Ridwan',
      avatar: 'https://example.com/avatar.png',
    },
    authUserId: 'user-1',
    onUpVote: jest.fn(),
    onDownVote: jest.fn(),
  };

  const renderThreadItem = (props = {}) => {
    return render(
      <MemoryRouter>
        <ThreadItem {...mockThread} {...props} />
      </MemoryRouter>
    );
  };

  it('should render thread title', () => {
    renderThreadItem();

    expect(
      screen.getByRole('heading', {
        name: 'Belajar React untuk Pemula',
      })
    ).toBeInTheDocument();
  });

  it('should render thread category', () => {
    renderThreadItem();

    expect(screen.getByText('#programming')).toBeInTheDocument();
  });

  it('should render thread body', () => {
    renderThreadItem();

    expect(
      screen.getByText(
        'React adalah library JavaScript untuk membangun antarmuka pengguna.'
      )
    ).toBeInTheDocument();
  });

  it('should render owner name and total comments', () => {
    renderThreadItem();

    expect(screen.getByText('Ridwan')).toBeInTheDocument();
    expect(screen.getByText('5')).toBeInTheDocument();
  });

  it('should call vote callbacks with thread id when clicked', () => {
    renderThreadItem();

    fireEvent.click(screen.getByTitle('Up vote'));
    fireEvent.click(screen.getByTitle('Down vote'));

    expect(mockThread.onUpVote).toHaveBeenCalledWith('thread-123');
    expect(mockThread.onDownVote).toHaveBeenCalledWith('thread-123');
  });
});
