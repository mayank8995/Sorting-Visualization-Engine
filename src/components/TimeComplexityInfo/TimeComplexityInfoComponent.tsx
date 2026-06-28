
export const TimeComplexityInfo = () => {
  return (
    <div className='flex flex-col justify-evenly'>
      <h1 className="text-lg font-semibold">
      Time Complexity
      </h1>
      <span className="text-xs">
        Best
      </span>
       <span className="text-xs">
        Average
      </span>
       <span className="text-xs">
        Worst
      </span>
    </div>
  );
};

export default TimeComplexityInfo;