import ActionComponent from "./Action/ActionComponent";
import Header from "./Header/HeaderComponent";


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