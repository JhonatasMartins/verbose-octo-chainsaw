# Simple Timeline / Gantt Chart

I built a simple timeline using this example:  
[Venngage Timeline Diagram Template](https://venngage.com/templates/infographics/timeline-diagram-9b186125-f35b-4972-b47b-d1b49f07f9c2)

---

## What I Did

1. Made `assignLanes.js` exportable.
2. Refactored `assignLanes` to create `ganttLanes.js`.
3. Created a new file for month headers from date: `ganttHeader.js`.
4. Added `intervalBetweenDates.js` to calculate the difference between start and end dates.
5. Refactored `index.js` to build the Gantt chart.

---

## Current Limitations / To Improve

I have a lot of things to improve. I didn't have enough time to implement the improvements listed in `instructions.md`. Below is a description of what is missing based on the current implementation:

1. Transform into a **generic component** to receive any type of data, passing a set of parameters to set up the Gantt chart.
2. Add **responsiveness**.
3. Improve **vertical lines**.
4. Add **details/tooltips on item hover**.