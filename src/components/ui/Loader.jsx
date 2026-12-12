function Loader({ text = 'Yükleniyor...' }) {
  return (
    <div className="loader-wrap" role="status" aria-live="polite">
      <span className="loader-spinner" aria-hidden="true" />
      <span>{text}</span>
    </div>
  );
}

export default Loader;
