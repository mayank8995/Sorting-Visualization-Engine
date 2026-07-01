import React from "react";

export const TimeComplexityInfo = ({metadata}:any) => {
  return (
    <React.Fragment>
    {metadata ? <div className='flex flex-col justify-evenly'>
      <h1 className="text-lg font-semibold">
      Time Complexity
      </h1>
      <span className="text-xs">
        Name: {metadata.name}
      </span>
      <span className="text-xs">
        Best: {metadata.best}
      </span>
       <span className="text-xs">
        Average: {metadata.average}
      </span>
       <span className="text-xs">
        Worst: {metadata.worst}
      </span>
      <span className="text-xs">
        Space: {metadata.space}
      </span>
      <span className="text-xs">
        Stable: {metadata.stable}
      </span>
      <span className="text-xs">
        In Place: {metadata.inPlace}
      </span>
    </div> : <React.Fragment></React.Fragment>}
        </React.Fragment>
  );
};

export default TimeComplexityInfo;