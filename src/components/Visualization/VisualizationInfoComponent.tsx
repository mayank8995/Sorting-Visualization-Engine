
export const VisualizationInfoComponent = () => {
  return (
    <div className='flex flex-col justify-evenly mb-2'>
        <h1 className="text-lg font-semibold">
         Statistics
        </h1>
        <div>
        <span className="text-xs">
        Comparisons
        </span>
        <div></div>
        </div>
        <div>      
      <span className="text-xs">
        Swaps
      </span>
       <div></div>
        </div>
      <div>      
      <span className="text-xs">
        Current steps
      </span>
       <div></div>
        </div>
    </div>
  );
};

export default VisualizationInfoComponent;