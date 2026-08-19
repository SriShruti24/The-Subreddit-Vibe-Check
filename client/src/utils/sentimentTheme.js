export const SENTIMENT_META = {
  positive: { label: 'Positive', bg: 'bg-yellow', emoji: '😊' },
  neutral: { label: 'Neutral', bg: 'bg-teal', emoji: '😐' },
  negative: { label: 'Negative', bg: 'bg-salmon', emoji: '😟' },
};

export function overallCopy(overallLabel, sourceLabel) {
  const copy = {
    positive: `${sourceLabel} is feeling optimistic today.`,
    neutral: `${sourceLabel}'s mood is pretty even today.`,
    negative: `${sourceLabel} is feeling a bit gloomy today.`,
  };
  return copy[overallLabel];
}

export const SORT_OPTIONS = [
  { value: 'score', label: 'Highest Score' },
  { value: 'comments', label: 'Most Comments' },
  { value: 'sentiment', label: 'Sentiment' },
  { value: 'newest', label: 'Newest' },
];

export const FILTER_OPTIONS = ['all', 'positive', 'neutral', 'negative'];
