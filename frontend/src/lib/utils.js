export const truncateByWords = (text, wordLimit = 5) => {
  if (!text) return "";
  const words = text.split(' ');
  if (words.length <= wordLimit) return text;
  return words.slice(0, wordLimit).join(' ') + '...';
};