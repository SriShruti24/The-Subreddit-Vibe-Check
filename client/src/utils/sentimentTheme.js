export const SENTIMENT_META = {
  positive: { label: 'Positive', bg: 'bg-yellow', emoji: '😊' },
  neutral: { label: 'Neutral', bg: 'bg-teal', emoji: '😐' },
  negative: { label: 'Negative', bg: 'bg-salmon', emoji: '😟' },
};

export const OVERALL_COPY = {
  positive: 'Reddit is feeling optimistic today.',
  neutral: "Reddit's mood is pretty even today.",
  negative: 'Reddit is feeling a bit gloomy today.',
};

export const SORT_OPTIONS = [
  { value: 'score', label: 'Highest Score' },
  { value: 'comments', label: 'Most Comments' },
  { value: 'sentiment', label: 'Sentiment' },
  { value: 'newest', label: 'Newest' },
];

export const FILTER_OPTIONS = ['all', 'positive', 'neutral', 'negative'];
