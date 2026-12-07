import { useMemo } from 'react';
import { Check, ChevronRight, Lightbulb, Star } from 'lucide-react';
import { Carousel } from '@/components/common/Carousel';
import { ExperienceMetaIconView } from '@/components/common/Icons';
import { experienceFilters, experiences } from '@/data/experiences';
import type { BookingSelection } from '@/types/booking';
import type { ExperienceFilter } from '@/types/experience';

interface ExperiencesSectionProps {
  activeFilter: ExperienceFilter;
  onFilterChange: (filter: ExperienceFilter) => void;
  onSelectExperience: (selection: BookingSelection) => void;
}

export function ExperiencesSection({
  activeFilter,
  onFilterChange,
  onSelectExperience,
}: ExperiencesSectionProps) {

  const filteredExperiences = useMemo(() => {
    if (activeFilter === 'all') {
      return experiences;
    }
    return experiences.filter((item) => item.categories.includes(activeFilter));
  }, [activeFilter]);

  return (
    <section className="experiences-section" id="experiences">
      <div className="section-container">
        <div className="section-header">
          <h2 className="section-title">Choose Your Underwater Adventure</h2>
          <p className="section-subtitle">
            Guided boat trips, snorkeling tours, and certified PADI courses in Budva.
          </p>
        </div>

        <div className="filter-tabs" role="tablist" aria-label="Filter diving experiences">
          {experienceFilters.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeFilter === tab.id}
              className={`filter-btn ${activeFilter === tab.id ? 'active' : ''}`}
              onClick={() => onFilterChange(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <Carousel className="cards-grid" label="Diving experiences" resetKey={activeFilter}>
          {filteredExperiences.map((item) => {
            const handleBookClick = () => {
              onSelectExperience({
                id: item.id,
                title: item.title,
                priceEur: item.priceEur,
                trekksoftItemId: item.trekksoftItemId,
              });
            };

            return (
              <article key={item.id} className="activity-card">
                <div className="card-img-wrapper">
                  <span className={`card-badge badge-${item.badge.variant}`}>
                    {item.badge.starred && (
                      <Star size={12} fill="currentColor" strokeWidth={0} aria-hidden="true" />
                    )}
                    {item.badge.label}
                  </span>
                  <img
                    src={item.image}
                    alt={item.imageAlt}
                    className="card-img"
                    loading="lazy"
                    decoding="async"
                    width={1200}
                    height={800}
                  />
                </div>

                <div className="card-body">
                  <div className="card-meta">
                    {item.meta.map((metaItem) => (
                      <span key={metaItem.label}>
                        <ExperienceMetaIconView name={metaItem.icon} />
                        {metaItem.label}
                      </span>
                    ))}
                  </div>

                  <h3 className="card-title">{item.title}</h3>

                  <ul className="card-perks">
                    {item.perks.map((perk) => (
                      <li key={perk}>
                        <Check size={16} strokeWidth={3} aria-hidden="true" />
                        {perk}
                      </li>
                    ))}
                  </ul>

                  {item.note && (
                    <p className="card-note">
                      <Lightbulb size={15} aria-hidden="true" />
                      {item.note}
                    </p>
                  )}

                  <div className="card-footer">
                    <div className="card-price">
                      <span className="price-label">From</span>
                      <span className="price-amount">€{item.priceEur}</span>
                    </div>

                    <div className="booking-action">
                      <button
                        type="button"
                        className="btn-book-card"
                        onClick={handleBookClick}
                      >
                        Book Now
                      </button>
                      <button
                        type="button"
                        className="details-link"
                        onClick={handleBookClick}
                      >
                        More details &amp; schedule
                        <ChevronRight size={13} aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </Carousel>
      </div>
    </section>
  );
}
