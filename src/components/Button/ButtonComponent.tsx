import type { ButtonProps } from "../../utils/types";

export const ButtonComponent = ({label, onClick, disabled}:ButtonProps) => {
  return (
    <div className={`flex flex-col justify-evenly`}>
      <button type="button" className={`px-6 py-2.5
                        text-white font-semibold text-sm
                        rounded-xl
                        ${ disabled ? 'text-slate-500 bg-slate-700/50 disabled:cursor-not-allowed' : 'cursor-pointer transition-all duration-200 bg-linear-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700   shadow-lg shadow-indigo-500/30 hover:shadow-xl hover:shadow-indigo-500/40'}
                        `}
                        onClick={onClick}
                        id={label}
                        disabled={disabled}
                        >
                        {label}
                        </button>
    </div>
  );
};

export default ButtonComponent;