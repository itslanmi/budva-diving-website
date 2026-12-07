/** Muted, single-colour payment marks for the footer. Swap for official artwork if desired. */
const common = { height: 26, fill: 'currentColor', 'aria-hidden': true } as const;

export function PaymentIcons() {
  return (
    <div className="payment-icons-row" role="list" aria-label="Accepted payment methods">
      <span role="listitem" className="payment-mark" title="Visa">
        <svg viewBox="0 0 48 30" width="42" {...common}>
          <rect width="48" height="30" rx="4" opacity=".14" />
          <text x="24" y="21" textAnchor="middle" fontSize="15" fontStyle="italic" fontWeight="800" fontFamily="Arial, sans-serif">VISA</text>
        </svg>
      </span>
      <span role="listitem" className="payment-mark" title="Mastercard">
        <svg viewBox="0 0 48 30" width="42" {...common}>
          <rect width="48" height="30" rx="4" opacity=".14" />
          <circle cx="19" cy="15" r="8" opacity=".85" />
          <circle cx="29" cy="15" r="8" opacity=".55" />
        </svg>
      </span>
      <span role="listitem" className="payment-mark" title="Apple Pay">
        <svg viewBox="0 0 48 30" width="42" {...common}>
          <rect width="48" height="30" rx="4" opacity=".14" />
          <text x="24" y="19" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="Arial, sans-serif">Apple Pay</text>
        </svg>
      </span>
      <span role="listitem" className="payment-mark" title="Google Pay">
        <svg viewBox="0 0 48 30" width="42" {...common}>
          <rect width="48" height="30" rx="4" opacity=".14" />
          <text x="24" y="20" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="Arial, sans-serif">G Pay</text>
        </svg>
      </span>
      <span role="listitem" className="payment-mark" title="256-bit SSL">
        <svg viewBox="0 0 48 30" width="42" {...common}>
          <rect width="48" height="30" rx="4" opacity=".14" />
          <rect x="18" y="13" width="12" height="9" rx="2" />
          <path d="M20.500 13v-2.500a3.500 3.500 0 0 1 7 0V13" fill="none" stroke="currentColor" strokeWidth="2" />
        </svg>
      </span>
    </div>
  );
}
