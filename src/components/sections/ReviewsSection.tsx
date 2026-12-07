import { Carousel } from '@/components/common/Carousel';
import { StarRating } from '@/components/common/Icons';
import { useGoogleReviews } from '@/hooks/useGoogleReviews';

export function ReviewsSection() {
  const { data, isLoading } = useGoogleReviews();
  const { summary, reviews } = data;

  return (
    <div className="reviews-container">
      <div className="reviews-heading-wrap">
        <h3 className="reviews-heading">Loved by Divers Worldwide</h3>

        <div className="trust-banner">
          <span
            className="trust-stars"
            role="img"
            aria-label={`${summary.rating} out of 5 stars`}
          >
            <StarRating count={5} size={16} />
          </span>
          <span className="trust-text">
            <span>{summary.rating.toFixed(1)} / 5.0</span> {summary.sourceLabel} (
            {summary.totalReviews}+ Reviews)
          </span>
          {(isLoading || summary.isLiveApi) && (
            <span className="reviews-mode-badge">{isLoading ? 'Syncing...' : 'Live Google Reviews'}</span>
          )}
        </div>
      </div>

      <Carousel className="reviews-grid" label="Customer reviews" tone="dark">
        {reviews.map((review) => (
          <article key={review.id} className="review-card">
            <div>
              <div
                className="review-stars"
                role="img"
                aria-label={`${review.rating} out of 5 stars`}
              >
                <StarRating count={review.rating} />
              </div>
              <p className="review-quote">&ldquo;{review.text}&rdquo;</p>
            </div>

            <div className="reviewer-meta">
              <div className="reviewer-avatar">
                {review.authorPhotoUrl ? (
                  <img src={review.authorPhotoUrl} alt={review.authorName} loading="lazy" />
                ) : (
                  review.authorInitials
                )}
              </div>
              <div className="reviewer-info">
                <h4>{review.authorName}</h4>
                <p>{review.originAndActivity}</p>
              </div>
            </div>
          </article>
        ))}
      </Carousel>
    </div>
  );
}
