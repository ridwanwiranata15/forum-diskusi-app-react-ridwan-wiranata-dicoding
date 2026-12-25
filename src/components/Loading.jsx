import { useSelector } from 'react-redux';

function Loading() {
  const isLoading = useSelector((state) => state.loading);

  if (!isLoading) return null;

  return (
    <div className="loading-bar-container" role="progressbar" aria-label="Memuat data">
      <div className="loading-bar" />
    </div>
  );
}

export default Loading;