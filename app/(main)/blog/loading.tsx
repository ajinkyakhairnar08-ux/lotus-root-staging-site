export default function Loading() {
  return (
    <div className="page-top">
      <div className="wrap blog-grid" aria-busy="true" aria-label="Loading">
        {[0, 1, 2].map((i) => <div key={i} className="blog-skel" aria-hidden="true" />)}
      </div>
    </div>
  );
}
