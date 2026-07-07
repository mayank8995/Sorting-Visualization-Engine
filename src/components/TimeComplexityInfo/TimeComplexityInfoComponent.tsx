import React from "react";

export const TimeComplexityInfo = ({metadata}:any) => {
  return (
    <React.Fragment>
    {metadata ? <div className="rounded-xl border border-gray-200 bg-gray-50/50 p-5 flex flex-col gap-3">
      <h3 className="text-base font-semibold text-gray-900 mb-1">Time and Space Complexity</h3>
      <div className="flex justify-between text-sm">
        <span className="text-gray-500">Name</span>
        <span className="font-semibold text-gray-900">{metadata.name}</span>
      </div>
      <div className="flex justify-between text-sm">
        <span className="text-gray-500">Best</span>
        <span className="font-semibold text-gray-900">{metadata.best}</span>
      </div>
      <div className="flex justify-between text-sm">
        <span className="text-gray-500">Average</span>
        <span className="font-semibold text-gray-900">{metadata.average}</span>
      </div>
      <div className="flex justify-between text-sm">
        <span className="text-gray-500">Worst</span>
        <span className="font-semibold text-gray-900">{metadata.worst}</span>
      </div>
      <div className="flex justify-between text-sm">
        <span className="text-gray-500">Space</span>
        <span className="font-semibold text-gray-900">{metadata.space}</span>
      </div>
      <div className="flex justify-between text-sm">
        <span className="text-gray-500">Stable</span>
        <span className="font-semibold text-gray-900">{metadata.stable}</span>
      </div>
      <div className="flex justify-between text-sm">
        <span className="text-gray-500">In place</span>
        <span className="font-semibold text-gray-900">{metadata.inPlace}</span>
      </div>
    </div>: <React.Fragment></React.Fragment>}
        </React.Fragment>
  );
};

export default TimeComplexityInfo;