import React from "react";
import type { VisualizationProps } from "../../utils/types";
import { BAR_WIDTH } from "../../utils/constant";


/**How do you prevent very small values from disappearing?
How do you keep bars proportional without knowing the largest value in advance? */
export const VisualizationComponent = ({array,handleAnimationEnd, ref}:VisualizationProps) => {
  const maxValue = Math.max(...array.map((element) => element.value));
  // console.log(array)
  return (
         <div ref={ref} className="relative h-87.5 max-w-362.5 overflow-x-auto w-full justify-center">
            {array?.map((element, index) => {
                return <React.Fragment key={index}>
          <div onTransitionEnd={handleAnimationEnd} style={{ zIndex: `${element.zIndex}`,transform: `translateX(${element.x}px)`, height: `${(element?.value / (maxValue)) * 350}px`, width: `${Number(((BAR_WIDTH * 10)/(array.length)))}px`}} 
          className={`absolute bottom-0 transition-transform duration-300 ease-in-out text-xs
          ${element.currentState === 'normal' ? 'bg-slate-500 ' : 
          element.currentState === 'compare' ? 'bg-yellow-400 ' : element.currentState === 'swap' ?   'bg-red-500 '
         : element.currentState === 'sorted' ? 'bg-emerald-500 ' : element.currentState === 'insert' ? 'bg-blue-500 ' : 
         element.currentState === 'shift' ? 'bg-orange-500 ': element.currentState === 'divide' ? 'bg-purple-500 ' : 
         element.currentState === 'copy' ? 'bg-cyan-500 ' : element.currentState === 'write' ? 'bg-indigo-500 ': element.currentState === 'currentMinimum' ? 'bg-pink-500 ' : 'bg-slate-500 '}`}>
        {/* {array.length <=18 ? <span className={`absolute ${element.value <= 5 ? '-top-7.5': ''} pt-2 text-sm font-semibold hidden sm:flex`}>{element?.value}</span> : (array.length <=21 && array.length <=50 ) ? <span className="pt-2 text-xs hidden sm:flex"></span> : <></>} */}
        <span className={`absolute ${element.value <= 6 ? '-top-7.5': ''} pt-2 text-sm font-semibold hidden sm:flex`}>{(array.length <=18 && (30/(array.length) > 3)) ? element?.value: ''}</span>
          </div>
                </React.Fragment>
            })}   
         </div>
  );
};

export default VisualizationComponent;