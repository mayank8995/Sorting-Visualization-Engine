import type { ButtonProps } from "../../utils/types";

export const ButtonComponent = ({label, onClick, disabled,uitype='secondary'}:ButtonProps) => {
  return (
    <div className={`flex flex-col justify-evenly cursor-pointer`}>
      {/* <button type="button" className={`px-6 py-2.5
                        text-white font-semibold text-sm
                        rounded-xl
                        ${ disabled ? 'text-slate-500 bg-slate-700/50 disabled:cursor-not-allowed' : 'cursor-pointer transition-all duration-200 bg-linear-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700   shadow-lg shadow-indigo-500/30 hover:shadow-xl hover:shadow-indigo-500/40'}
                        `}
                        onClick={onClick}
                        id={label}
                        disabled={disabled}
                        >
                        {label}
                        </button> */}
                        <button type="button" className={`${uitype === 'primary' ? 'cursor-pointer w-full py-2.5 px-4 rounded-lg bg-[#534ab7] text-white font-medium  hover:bg-[#463f9e] active:scale-[0.98] transition disabled:opacity-40 disabled:cursor-not-allowed min-h-11' : uitype === 'ghost' ? 'cursor-pointer w-full py-2.5 px-4 rounded-lg border border-gray-300 text-gray-600 font-medium bg-transparent hover:bg-gray-50 active:scale-[0.98] transition' : 'cursor-pointer w-full py-2.5 px-4 rounded-lg border border-[#534ab7] text-[#534ab7] font-medium bg-transparent hover:bg-[#534ab7]/5 active:scale-[0.98] transition disabled:opacity-40 disabled:cursor-not-allowed disabled:border-gray-300 disabled:text-gray-400 min-h-11'}`}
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