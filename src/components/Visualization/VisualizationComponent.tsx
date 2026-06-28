import React from "react";
import VisualizationInfoComponent from "./VisualizationInfoComponent";
import type { VisualizationProps } from "../../utils/types";

export const VisualizationComponent = ({array}:VisualizationProps) => {
  return (
        <div className='flex flex-col justify-evenly'>
         <div className="flex flex-col mb-2">
            {array?.map((element, index) => {
                return <React.Fragment key={index}>
                 <div className="flex flex-row items-center"><div style={{width: `${element.value*1.5}px`}} className={`items-center flex mb-2 h-5.5  bg-linear-to-br from-pink-400 to-rose-500`}></div><span className="text-xs">{element.value}</span></div>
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