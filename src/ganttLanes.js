import {dayUnitInPx, intervalBetweenDates} from "./intervalBetweenDates";


const colors = [
    '#0deebe',
    '#7f6fd6',
    '#64d4e8',
    '#c88ff5'
];

/**
 * Takes an array of items and assigns them to lanes based on start/end dates.
 * @returns an array of lanes
 */
export function ganttLanes(items) {
  const lanes = items.sort((a, b) =>
      new Date(a.start) - new Date(b.start)
  );

  const firstDate = lanes[0].start;

  return lanes.map((item) => {
     return {
         ...item,
         interval_days: intervalBetweenDates(item.end, item.start),
         background_color: colors[Math.floor(Math.random() * 4)],
         left: intervalBetweenDates(item.start, firstDate) * dayUnitInPx
     };
  });
}