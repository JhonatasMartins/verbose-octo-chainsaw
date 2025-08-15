
export const dayUnitInPx = 10;

export function intervalBetweenDates(startDate, endDate) {
    const start = new Date(startDate);
    const end = new Date(endDate);
    const diffInMs = end - start;
    return Math.abs(Math.ceil(diffInMs / (1000 * 60 * 60 * 24)));
}
