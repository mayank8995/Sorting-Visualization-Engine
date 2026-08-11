import {
  barColors,
  type ScreenType,
  type VisualizationProps,
} from "../../utils/types";
import { BAR_WIDTH, BAR_WIDTH_SMALL } from "../../utils/constant";
import React from "react";
import useScreenType from "../../hooks/useScreenType";

function getBarWidth(screenType: ScreenType) {
  if (screenType === "sm") {
    return BAR_WIDTH_SMALL;
  }
  return BAR_WIDTH;
}
/**How do you prevent very small values from disappearing?
How do you keep bars proportional without knowing the largest value in advance? */
export const VisualizationComponent = ({
  array,
  handleFloatingAnimationEnd,
  handleSwapAnimationEnd,
  ref,
  movingValue,
  duration,
  containerWidth,
}: VisualizationProps) => {
  const { screenType } = useScreenType();
  const maxValue = Math.max(...array.map((element) => element.value));
  return (
    <div
      ref={ref}
      className={`pl-2 relative h-108.75 max-w-${containerWidth} overflow-x-auto w-[95vw] rounded-xl border border-gray-200 shadow-sm bg-white`}
    >
      {array?.map((element) => {
        return (
          <div
            onTransitionEnd={handleSwapAnimationEnd}
            key={element.id}
            style={{
              transition: `transform ${duration}ms ease-in-out, height ${duration}ms ease-in-out `,
              zIndex: `${element.zIndex}`,
              transform: `translateX(${element.x}px)`,
              height: `${(element?.value / maxValue) * 350}px`,
              width: `${Number((getBarWidth(screenType) * 10) / array.length)}px`,
            }}
            className={`absolute  bottom-0 text-xs 
          ${
            element.currentState === "normal"
              ? barColors.normal
              : element.currentState === "compare"
                ? barColors.compare
                : element.currentState === "swap"
                  ? barColors.swap
                  : element.currentState === "sorted"
                    ? barColors.sorted
                    : element.currentState === "insert"
                      ? barColors.insert
                      : element.currentState === "shift"
                        ? barColors.shift
                        : element.currentState === "divide"
                          ? barColors.divide
                          : element.currentState === "copy"
                            ? barColors.copy
                            : element.currentState === "write"
                              ? barColors.write
                              : element.currentState === "currentMinimum"
                                ? barColors.currentMinimum
                                : "bg-slate-500 "
          }`}
          >
            {/* {array.length <=18 ? <span className={`absolute ${element.value <= 5 ? '-top-7.5': ''} pt-2 text-sm font-semibold hidden sm:flex`}>{element?.value}</span> : (array.length <=21 && array.length <=50 ) ? <span className="pt-2 text-xs hidden sm:flex"></span> : <></>} */}
            {element.display && (
              <span
                className={`absolute bottom-full pt-2 text-sm font-semibold left-[50%] -translate-x-1/2 sm:flex`}
              >
                {array.length <= 18 &&
                (getBarWidth(screenType) * 10) / array.length > 3
                  ? element?.value
                  : ""}
              </span>
            )}
          </div>
        );
      })}
      {
        <div
          onTransitionEnd={handleFloatingAnimationEnd}
          style={{
            transition: `transform ${duration}ms ease-in-out`,
            transform: `translateX(${movingValue.x}px)`,
            height: `${(movingValue?.value / maxValue) * 350}px`,
            width: `${Number((getBarWidth(screenType) * 10) / array.length)}px`,
          }}
          className={`${movingValue.visible ? "" : "hidden opacity-0 pointer-events-none"} z-20 absolute left-0 bottom-0 will-change-transform bg-orange-500`}
        >
          <span
            className={`absolute bottom-full pt-2 text-sm font-semibold left-[50%] -translate-x-1/2 sm:flex`}
          >
            {array.length <= 18 &&
            (getBarWidth(screenType) * 10) / array.length > 3
              ? movingValue?.value
              : ""}
          </span>
        </div>
      }
    </div>
  );
};

export default React.memo(VisualizationComponent);
