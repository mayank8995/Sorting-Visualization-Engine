import React from "react";
import type { Statistics } from "../../utils/types";
import { options } from "../../utils/constant";
export const VisualizationInfoComponent = ({comparisons,swaps,message, speed, total, progress, algorithm, shift, insert, divide, write, currentMinimum}:Statistics) => {
  return <React.Fragment>
  {(algorithm === options[0].value) ? <div className="rounded-xl border border-gray-200 bg-gray-50/50 p-5 flex flex-col gap-3">
      <h3 className="text-base font-semibold text-gray-900 mb-1">Statistics</h3>
      <div className="flex justify-between text-sm">
        <span className="text-gray-500">Comparisons</span>
        <span className="font-semibold text-gray-900">{comparisons}</span>
      </div>
      <div className="flex justify-between text-sm">
        <span className="text-gray-500">Swaps</span>
        <span className="font-semibold text-gray-900">{swaps}</span>
      </div>
      <div className="flex justify-between text-sm">
        <span className="text-gray-500">Current step</span>
        <span className="font-semibold text-gray-900">{message ? message : '—'}</span>
      </div>
      <div className="flex justify-between text-sm">
        <span className="text-gray-500">Total steps</span>
        <span className="font-semibold text-gray-900">{total}</span>
      </div>

      <div className="mt-2">
        <div className="flex justify-between text-sm mb-1">
          <span className="text-gray-500">Progress</span>
          <span className="font-semibold text-gray-900">{progress}</span>
        </div>
        <div className="w-full h-2 rounded-full bg-gray-200 overflow-hidden">
          <div className="h-full bg-[#534ab7] transition-all" style={{width: `${progress}`}}></div>
        </div>
      </div>

      <div className="flex justify-between text-sm pt-2 border-t border-gray-200 mt-1">
        <span className="text-gray-500">Speed</span>
        <span className="font-semibold text-gray-900">{speed}</span>
      </div>
    </div> : (algorithm === options[1].value) ? <div className="rounded-xl border border-gray-200 bg-gray-50/50 p-5 flex flex-col gap-3">
      <h3 className="text-base font-semibold text-gray-900 mb-1">Statistics</h3>
         <div className="flex justify-between text-sm">
        <span className="text-gray-500">Comparisons</span>
        <span className="font-semibold text-gray-900">{comparisons}</span>
      </div>
      <div className="flex justify-between text-sm">
        <span className="text-gray-500">Swaps</span>
        <span className="font-semibold text-gray-900">{swaps}</span>
      </div>
      <div className="flex justify-between text-sm">
        <span className="text-gray-500">Current step</span>
        <span className="font-semibold text-gray-900">{message ? message : '—'}</span>
      </div>
      <div className="flex justify-between text-sm">
        <span className="text-gray-500">Total steps</span>
        <span className="font-semibold text-gray-900">{total}</span>
      </div>

      <div className="mt-2">
        <div className="flex justify-between text-sm mb-1">
          <span className="text-gray-500">Progress</span>
          <span className="font-semibold text-gray-900">{progress}</span>
        </div>
         <div className="w-full h-2 rounded-full bg-gray-200 overflow-hidden">
          <div className="h-full bg-[#534ab7] transition-all" style={{width: `${progress}`}}></div>
        </div>
      </div>

      <div className="flex justify-between text-sm pt-2 border-t border-gray-200 mt-1">
        <span className="text-gray-500">Speed</span>
        <span className="font-semibold text-gray-900">{speed}</span>
      </div>
    </div> : (algorithm === options[2].value) ? <div className="rounded-xl border border-gray-200 bg-gray-50/50 p-5 flex flex-col gap-3">
      <h3 className="text-base font-semibold text-gray-900 mb-1">Statistics</h3>
          <div className="flex justify-between text-sm">
        <span className="text-gray-500">Comparisons</span>
        <span className="font-semibold text-gray-900">{comparisons}</span>
      </div>
      <div className="flex justify-between text-sm">
        <span className="text-gray-500">Insertion</span>
        <span className="font-semibold text-gray-900">{insert}</span>
      </div>
       <div className="flex justify-between text-sm">
        <span className="text-gray-500">Shifting</span>
        <span className="font-semibold text-gray-900">{shift}</span>
      </div>
      <div className="flex justify-between text-sm">
        <span className="text-gray-500">Current step</span>
        <span className="font-semibold text-gray-900">{message ? message : '—'}</span>
      </div>
      <div className="flex justify-between text-sm">
        <span className="text-gray-500">Total steps</span>
        <span className="font-semibold text-gray-900">{total}</span>
      </div>

      <div className="mt-2">
        <div className="flex justify-between text-sm mb-1">
          <span className="text-gray-500">Progress</span>
          <span className="font-semibold text-gray-900">{progress}</span>
        </div>
        <div className="w-full h-2 rounded-full bg-gray-200 overflow-hidden">
          <div className="h-full bg-[#534ab7] transition-all" style={{width: `${progress}`}}></div>
        </div>
      </div>

      <div className="flex justify-between text-sm pt-2 border-t border-gray-200 mt-1">
        <span className="text-gray-500">Speed</span>
        <span className="font-semibold text-gray-900">{speed}</span>
      </div>
    </div> : (algorithm === options[3].value) ? <div className="rounded-xl border border-gray-200 bg-gray-50/50 p-5 flex flex-col gap-3">
      <h3 className="text-base font-semibold text-gray-900 mb-1">Statistics</h3>
         <div className="flex justify-between text-sm">
        <span className="text-gray-500">Comparisons</span>
        <span className="font-semibold text-gray-900">{comparisons}</span>
      </div>
      <div className="flex justify-between text-sm">
        <span className="text-gray-500">Dividing</span>
        <span className="font-semibold text-gray-900">{divide}</span>
      </div>
       <div className="flex justify-between text-sm">
        <span className="text-gray-500">Writing</span>
        <span className="font-semibold text-gray-900">{write}</span>
      </div>
      <div className="flex justify-between text-sm">
        <span className="text-gray-500">Current step</span>
        <span className="font-semibold text-gray-900">{message ? message : '—'}</span>
      </div>
      <div className="flex justify-between text-sm">
        <span className="text-gray-500">Total steps</span>
        <span className="font-semibold text-gray-900">{total}</span>
      </div>

      <div className="mt-2">
        <div className="flex justify-between text-sm mb-1">
          <span className="text-gray-500">Progress</span>
          <span className="font-semibold text-gray-900">{progress}</span>
        </div>
        <div className="w-full h-2 rounded-full bg-gray-200 overflow-hidden">
          <div className="h-full bg-[#534ab7] transition-all" style={{width: `${progress}`}}></div>
        </div>
      </div>

      <div className="flex justify-between text-sm pt-2 border-t border-gray-200 mt-1">
        <span className="text-gray-500">Speed</span>
        <span className="font-semibold text-gray-900">{speed}</span>
      </div>
    </div> : <React.Fragment></React.Fragment>
    }
    </React.Fragment>
};

export default VisualizationInfoComponent;