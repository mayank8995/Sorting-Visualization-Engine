import React from "react";
import type { Statistics } from "../../utils/types";
import { options } from "../../utils/constant";

export const VisualizationInfoComponent = ({comparisons,swaps,message, speed, total, progress, algorithm, shift, insert, divide, write, currentMinimum}:Statistics) => {
  return (
    <React.Fragment>
    {((algorithm === options[0].value)) ? <div className='flex flex-col flex-1 justify-evenly'>
        <h1 className="text-lg font-semibold ">
         Statistics
        </h1>
        <div>
        <span className="text-sm ">
        Comparisons(count): {comparisons}
        </span>
        </div>
        <div>      
      <span className="text-sm ">
        Swaps(count): {swaps}
      </span>
        </div>
      <div>      
      <span className="text-sm ">
        Current step: {message}
      </span>
        </div>
        <div>      
      <span className="text-sm ">
        Total steps: {total}
      </span>
        </div>
        <div  className="flex flex-row justify-start items-center">
          <span className="text-sm ">
            Progress:
         </span>
        <div className={`m-2 h-6 w-80 bg-gray-200`}>
           <div style={{width: `${progress}`}} className={`flex items-center text-sm  h-6 bg-linear-to-r dark:bg-linear-to-r from-violet-600 to-indigo-700`}>
            <span className="pl-2 text-slate-100 font-semibold">
              {progress}
            </span>
           </div>
        </div>
        </div>
        <div>      
      <span className="text-sm ">
        Speed: {speed}
      </span>
        </div>
    </div> : (algorithm === options[1].value) ?  <div className='flex flex-col flex-1 justify-evenly mb-2'>
        <h1 className="text-lg font-semibold">
         Statistics
        </h1>
        <div>
        <span className="text-sm ">
        Current Minimum(count): {currentMinimum}
        </span>
        </div>
        <div>
        <span className="text-sm ">
        Comparisons(count): {comparisons}
        </span>
        </div>
        <div>      
      <span className="text-sm ">
        Swaps(count): {swaps}
      </span>
        </div>
      <div>      
      <span className="text-sm ">
        Current step: {message}
      </span>
        </div>
        <div>      
      <span className="text-sm ">
        Total steps: {total}
      </span>
        </div>
        <div  className="flex flex-row justify-start items-center">
          <span className="text-sm ">
            Progress:
         </span>
        <div className={`m-2 h-6 w-80 bg-gray-200`}>
           <div style={{width: `${progress}`}} className={`flex items-center text-sm  h-6 bg-linear-to-r dark:bg-linear-to-r from-violet-600 to-indigo-700`}>
            <span className="pl-2 text-slate-100 font-semibold">
              {progress}
            </span>
           </div>
        </div>
        </div>
        <div>      
      <span className="text-sm ">
        Speed: {speed}
      </span>
        </div>
    </div> :
     (algorithm === options[2].value) ? <div className='flex flex-col flex-1 justify-evenly mb-2'>
        <h1 className="text-lg font-semibold">
         Statistics
        </h1>
        <div>
        <span className="text-sm ">
        Comparisons(count): {comparisons}
        </span>
        </div>
        <div>      
      <span className="text-sm ">
        Insertion(count): {insert}
      </span>
        </div>
        <div>      
      <span className="text-sm ">
        Shifting(count): {shift}
      </span>
        </div>
      <div>      
      <span className="text-sm ">
        Current step: {message}
      </span>
        </div>
        <div>      
      <span className="text-sm ">
        Total steps: {total}
      </span>
        </div>
        <div  className="flex flex-row justify-start items-center">
          <span className="text-sm ">
            Progress:
         </span>
        <div className={`m-2 h-6 w-80 bg-gray-200`}>
           <div style={{width: `${progress}`}} className={`flex items-center text-sm  h-6 bg-linear-to-r dark:bg-linear-to-r from-violet-600 to-indigo-700`}>
            <span className="pl-2 text-slate-100 font-semibold">
              {progress}
            </span>
           </div>
        </div>
        </div>
        <div>      
      <span className="text-sm ">
        Speed: {speed}
      </span>
        </div>
    </div> : (algorithm === options[3].value) ? <div className='flex flex-col flex-1 justify-evenly mb-2'>
        <h1 className="text-lg font-semibold">
         Statistics
        </h1>
        <div>
        <span className="text-sm ">
        Comparisons(count): {comparisons}
        </span>
        </div>
        <div>      
      <span className="text-sm ">
        Dividing(count): {divide}
      </span>
        </div>
        <div>      
      <span className="text-sm ">
        Writing(count): {write}
      </span>
        </div>
      <div>      
      <span className="text-sm ">
        Current step: {message}
      </span>
        </div>
        <div>      
      <span className="text-sm ">
        Total steps: {total}
      </span>
        </div>
        <div  className="flex flex-row justify-start items-center">
          <span className="text-sm ">
            Progress:
         </span>
        <div className={`m-2 h-6 w-80 bg-gray-200`}>
           <div style={{width: `${progress}`}} className={`flex items-center text-sm  h-6 bg-linear-to-r dark:bg-linear-to-r from-violet-600 to-indigo-700`}>
            <span className="pl-2 text-slate-100 font-semibold">
              {progress}
            </span>
           </div>
        </div>
        </div>
        <div>      
      <span className="text-sm ">
        Speed: {speed}
      </span>
        </div>
    </div> : <React.Fragment></React.Fragment>
  }
   
    </React.Fragment>
  );
};

export default VisualizationInfoComponent;