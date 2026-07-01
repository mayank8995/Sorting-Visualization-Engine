import ActionComponent from "./Action/ActionComponent";
import Header from "./Header/HeaderComponent";
import TimeComplexityInfo from "./TimeComplexityInfo/TimeComplexityInfoComponent";
import VisualizationComponent from "./Visualization/VisualizationComponent";


export const Root = () => {
  return (
    <div>
        <div>
            <Header />
        </div>
        <div className="p-2">
            <ActionComponent />
        </div> 
    </div>
  );
};

export default Root;