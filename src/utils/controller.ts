
export function createResumePauseController(){
        let resolveResume:any = null;
        let promise:any = null;
        let idx:any;
        return {
           wait: async () =>{
                if(promise) await promise;
           },
           sleep: async (ms:number) => {
                promise = new Promise<void>((resolve) => {
                        resolveResume = resolve;
                        idx = setTimeout(resolve, ms);
                })
                return promise
           },

           pause:() => {
                clearTimeout(idx)
           },

           resume: async () =>{
                if(resolveResume){
                  resolveResume();
                  promise = null;
                  resolveResume = null;
                }
           }
        }
}