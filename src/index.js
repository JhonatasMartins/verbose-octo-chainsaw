import React, {useState} from "react";
import ReactDOM from "react-dom/client";
import timelineItems from "./timelineItems.js";
import {ganttLanes} from "./ganttLanes";
import {dayUnitInPx} from "./intervalBetweenDates";
import {getGanttHeaders} from "./ganttHeader";


function Timeline(){
  const timelineData = ganttLanes(timelineItems);
  const [data, setData] = useState(timelineData);
  const [headers, setHeaders] = useState(getGanttHeaders(timelineData));

  return (
      <div className="timeline-container">
        <div className="vertical-lines">
          {headers.map((month, index) => (
              <div key={`divider-${index}`} style={{width: month.width}}>
                <div className="divider"></div>
              </div>
          ))}
        </div>
        <header>
          {headers.map((month, index) => (
              <div
                  key={`month-${index}`}
                  style={{width: month.width}}>
                <span>{month.label}</span>
              </div>
          ))}
        </header>
        {data.map((items, index) => {
          return (
              <div className="item-row" key={`item-${index}`}>
                <span>
                  {items.name}
                </span>
                <div className="lane">
                  <div
                      className="item-lane"
                      style={{
                        backgroundColor: items.background_color,
                        minWidth: dayUnitInPx,
                        width: items.interval_days * dayUnitInPx,
                        marginLeft: items.left
                      }}></div>
                </div>
              </div>
          );
            }
        )}
      </div>
  );
}


function App() {
  return <Timeline />;
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);