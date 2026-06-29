import { resume } from "react-dom/server";

export function deepCloneCustom(obj: any) {
  if (obj === null || typeof obj !== 'object') return obj;
  if (obj instanceof Date) return new Date(obj.getTime());  
  
  const newObject: any = Array.isArray(obj) ? [] : {};
  for (const key in obj) {
    if (Object.prototype.hasOwnProperty.call(obj, key)) {  
      newObject[key] = deepCloneCustom(obj[key]);
    }
  }
  return newObject;
}

// const eventBus = {
//         events: {} as Record<string, any[]>,

//         subscribe(eventName:string, callback: any){
//                 if(!this.events[eventName]){
//                     this.events[eventName] = [];
//                 }
//                 this.events[eventName].push(callback);

//                 return () => {
//                 this.events[eventName] = this.events[eventName].filter(cb => cb !== callback);
//     };
//         },
       
//         dispatch(eventName:string, ...args:any[]){
//                 const callbacks = this.events[eventName];
//                 if(callbacks){
//                         callbacks.forEach(cb => cb(...args));
//                 }
//         }
// }

// export default eventBus;


//
