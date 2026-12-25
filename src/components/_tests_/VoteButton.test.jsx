
import { render, screen, fireEvent } from '@testing-library/react';
import VoteButton from '../VoteButton';

describe('VoteButton component', () => {
  it('should render upvote and downvote buttons', () => {
    // Arrange
    render(<VoteButton />);

    // Assert
    expect(screen.getByTitle('Up vote')).toBeInTheDocument();
    expect(screen.getByTitle('Down vote')).toBeInTheDocument();
  });

  it('should display the correct number of votes', () => {
    // Arrange
    render(
      <VoteButton
        upVotesBy={['user-1', 'user-2']}
        downVotesBy={['user-3']}
      />,
    );

    // Assert
    expect(screen.getByTitle('Up vote')).toHaveTextContent('2');
    expect(screen.getByTitle('Down vote')).toHaveTextContent('1');
  });

  it('should apply up-voted class when current user has upvoted', () => {
    // Arrange
    render(
      <VoteButton
        upVotesBy={['user-1']}
        downVotesBy={[]}
        authUserId="user-1"
      />,
    );

    // Assert
    expect(screen.getByTitle('Up vote')).toHaveClass('up-voted');
  });

  it('should apply down-voted class when current user has downvoted', () => {
    // Arrange
    render(
      <VoteButton
        upVotesBy={[]}
        downVotesBy={['user-1']}
        authUserId="user-1"
      />,
    );

    // Assert
    expect(screen.getByTitle('Down vote')).toHaveClass('down-voted');
  });

  it('should call the correct callback when vote buttons are clicked', () => {
    // Arrange
    const onUpVote = jest.fn();
    const onDownVote = jest.fn();

    render(
      <VoteButton
        upVotesBy={[]}
        downVotesBy={[]}
        onUpVote={onUpVote}
        onDownVote={onDownVote}
      />,
    );

    // Act
    fireEvent.click(screen.getByTitle('Up vote'));
    fireEvent.click(screen.getByTitle('Down vote'));

    // Assert
    expect(onUpVote).toHaveBeenCalledTimes(1);
    expect(onDownVote).toHaveBeenCalledTimes(1);
  });
});
