const GOOGLE_REVIEW_URL = "https://g.page/r/CZqpjn--FLKOEBM/review";

export function Reviews() {
 return <section className="section light" id="reviews" aria-labelledby="reviews-heading">
  <div className="shell">
   <p className="eyebrow dark">Reviews</p>
   <h2 id="reviews-heading">What homeowners <em>actually say.</em></h2>
   <p className="reviews-invite"><a href={GOOGLE_REVIEW_URL} target="_blank" rel="noopener noreferrer">Leave us a Google review</a></p>
  </div>
 </section>;
}
