
import VoteButton from './VoteButton';

export default {
  title: 'Components/VoteButton',
  component: VoteButton,
  tags: ['autodocs'],
  argTypes: {
    onUpVote: { control: false },
    onDownVote: { control: false },
  },
};

export const Default = {
  args: {
    upVotesBy: ['user-1', 'user-2'],
    downVotesBy: ['user-3'],
    authUserId: 'user-4',
    onUpVote: () => {},
    onDownVote: () => {},
  },
};

export const UpVoted = {
  args: {
    upVotesBy: ['user-1', 'user-2'],
    downVotesBy: ['user-3'],
    authUserId: 'user-1',
    onUpVote: () => {},
    onDownVote: () => {},
  },
};

export const DownVoted = {
  args: {
    upVotesBy: ['user-2'],
    downVotesBy: ['user-1', 'user-3'],
    authUserId: 'user-1',
    onUpVote: () => {},
    onDownVote: () => {},
  },
};
