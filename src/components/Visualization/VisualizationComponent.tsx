import type { VisualizationProps } from "../../utils/types";
import { BAR_WIDTH } from "../../utils/constant";
import React from "react";


/**How do you prevent very small values from disappearing?
How do you keep bars proportional without knowing the largest value in advance? */
export const VisualizationComponent = ({array,handleFloatingAnimationEnd, handleSwapAnimationEnd, ref,movingValue,duration}:VisualizationProps) => {
  const maxValue = Math.max(...array.map((element) => element.value));
  return (
         <div ref={ref} className="relative h-108.75 max-w-250 overflow-x-auto w-full justify-center">
            {array?.map((element) => {
                return  <div onTransitionEnd={handleSwapAnimationEnd} key={element.id}   style={{ transition: `transform ${duration}ms ease-in-out, height ${duration}ms ease-in-out `, zIndex: `${element.zIndex}`,transform: `translateX(${element.x}px)`, height: `${(element?.value / (maxValue)) * 350}px`, width: `${Number(((BAR_WIDTH * 10)/(array.length)))}px`}} 
          className={`absolute  bottom-0 text-xs 
          ${element.currentState === 'normal' ? 'bg-slate-500 ' : 
          element.currentState === 'compare' ? 'bg-yellow-400 ' : element.currentState === 'swap' ?   'bg-red-500 '
         : element.currentState === 'sorted' ? 'bg-emerald-500 ' : element.currentState === 'insert' ? 'bg-blue-500 ' : 
         element.currentState === 'shift' ? 'bg-orange-500 ': element.currentState === 'divide' ? 'bg-purple-500 ' : 
         element.currentState === 'copy' ? 'bg-cyan-500 ' : element.currentState === 'write' ? 'bg-indigo-800 ': element.currentState === 'currentMinimum' ? 'bg-pink-500 ' : 'bg-slate-500 '}`}>
        {/* {array.length <=18 ? <span className={`absolute ${element.value <= 5 ? '-top-7.5': ''} pt-2 text-sm font-semibold hidden sm:flex`}>{element?.value}</span> : (array.length <=21 && array.length <=50 ) ? <span className="pt-2 text-xs hidden sm:flex"></span> : <></>} */}
        {element.display && (<span className={`absolute bottom-full pt-2 text-sm font-semibold left-[50%] -translate-x-1/2 sm:flex`}>{(array.length <=18 && (((BAR_WIDTH * 10)/(array.length)) > 3)) ? element?.value: ''}</span>)}
          </div>
            })}   
            {<div onTransitionEnd={handleFloatingAnimationEnd} style={{ transition: `transform ${duration}ms ease-in-out`, transform: `translateX(${movingValue.x}px)`, height: `${(movingValue?.value / (maxValue)) * 350}px`,width: `${Number(((BAR_WIDTH * 10)/(array.length)))}px`}} className={`${movingValue.visible ? '' : 'hidden opacity-0 pointer-events-none'} z-20 absolute left-0 bottom-0 will-change-transform bg-orange-500`}>
              <span className={`absolute bottom-full pt-2 text-sm font-semibold left-[50%] -translate-x-1/2 sm:flex`}>
              {(array.length <=18 && (((BAR_WIDTH * 10)/(array.length)) > 3)) ? movingValue?.value: ''}
              </span>
            </div>}
         </div>
  );
};

export default React.memo(VisualizationComponent);