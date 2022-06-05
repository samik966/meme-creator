export const range = (start, end) => {
  if (end < start) {
    throw new Error('End must be greater than start')
  }
  return Array.from({ length: end - start + 1 }, (_, i) => i + start)
}