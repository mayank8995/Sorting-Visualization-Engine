import React from "react";
import VisualizationInfoComponent from "./VisualizationInfoComponent";
import type { VisualizationProps } from "../../utils/types";


/**How do you prevent very small values from disappearing?
How do you keep bars proportional without knowing the largest value in advance? */
export const VisualizationComponent = ({array}:VisualizationProps) => {
  return (
        <div className='flex flex-col justify-evenly'>
         <div className="flex flex-col mb-2">
            {array?.map((element, index) => {
                return <React.Fragment key={index}>
                  {/* /**a software engineering principle :One concept → One piece of state.  */}
        <div id={`${index}`} data-value={element?.value} className="flex flex-row items-center"><div style={{width: `${element?.value * 1.15}px`}} className={`items-center flex mb-2 h-5.5  ${element.currentState === 'normal' ? 'bg-linear-to-br from-pink-400 to-rose-500' : element.currentState === 'compare' ? 'bg-linear-to-br from-indigo-400 to-violet-500' : element.currentState === 'swap' ?   'bg-linear-to-br from-emerald-400 to-teal-500' : element.currentState === 'sorted' ? 'bg-linear-to-br from-amber-400 to-orange-500' : ''}`}></div><span className="text-xs">{element?.value}</span></div>
                </React.Fragment>
            })}   
         </div>
         <div className="flex flex-col p-4 mb-2">
          <VisualizationInfoComponent />
         </div>
        </div>
  );
};

export default VisualizationComponent;