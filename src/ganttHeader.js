import {dayUnitInPx} from "./intervalBetweenDates";

function toMonthYear(dateStr){
    const date = new Date(dateStr);
    return date.toLocaleDateString("en-US", { month: "long", year: "numeric" });
}

export function getGanttHeaders(lanes){
    const months = {};

    lanes.forEach(lane => {
        months[toMonthYear(lane.start)] = true;
        months[toMonthYear(lane.end)] = true;
    });

    const allMonths = Object.keys(months);
    allMonths.sort((a, b) => new Date(a) - new Date(b));
    return allMonths.map((month) => {
        const currentMonth = new Date(month);
        const year = currentMonth.getFullYear();
        const nextMonth = currentMonth.getMonth() + 1; //shift month to get the number of days inside current month
        const daysInMonth = new Date(year, nextMonth, 0).getDate();

        return {
            label: month,
            width: dayUnitInPx * daysInMonth,
        }
    });
}