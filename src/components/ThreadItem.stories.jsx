
import ThreadItem from './ThreadItem';

export default {
  title: 'Components/ThreadItem',
  component: ThreadItem,
  tags: ['autodocs'],
  argTypes: {
    onUpVote: { control: false },
    onDownVote: { control: false },
  },
};

const defaultArgs = {
  id: 'thread-1',
  title: 'Belajar React untuk Pemula',
  body: '<p>Halo teman-teman! Saya sedang belajar React. Apa tips terbaik untuk memahami React Hooks dan State Management?</p>',
  category: 'programming',
  createdAt: '2026-12-25T08:00:00.000Z',
  upVotesBy: ['user-1', 'user-2'],
  downVotesBy: ['user-3'],
  totalComments: 5,
  owner: {
    id: 'user-1',
    name: 'Ridwan',
    avatar: 'https://ui-avatars.com/api/?name=Ridwan',
  },
  authUserId: 'user-4',
  onUpVote: () => {},
  onDownVote: () => {},
};

export const Default = {
  args: defaultArgs,
};

export const LongContent = {
  args: {
    ...defaultArgs,
    id: 'thread-2',
    title: 'Pengalaman Belajar React dan Redux Toolkit',
    body: `<p>
      Saya ingin berbagi pengalaman selama belajar React.
      Awalnya saya merasa kesulitan memahami komponen, props,
      state, dan bagaimana data mengalir di dalam aplikasi.
      Setelah mempelajari Redux Toolkit, saya mulai memahami
      bagaimana mengelola state secara terpusat.
      Menurut teman-teman, apa cara terbaik untuk meningkatkan
      kemampuan dalam membangun aplikasi React?
    </p>`,
    category: 'web-development',
    upVotesBy: ['user-1', 'user-2', 'user-3', 'user-4'],
    totalComments: 12,
  },
};
