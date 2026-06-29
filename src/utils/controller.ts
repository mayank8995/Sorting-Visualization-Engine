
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
                         console.log("idx>>> inside setitmeout",idx)
                })
                console.log("idx>>> outside setitmeout",idx)
                return promise
           },

           pause:() => {
                console.log("idx>>> clearing",idx)
                clearTimeout(idx)
           },

           resume: async () =>{
                console.log("resolveResume>>>>",resolveResume)
                if(resolveResume){
                  resolveResume();
                  promise = null;
                  resolveResume = null;
                }
           }
        }
}