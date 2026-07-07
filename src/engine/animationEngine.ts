import type { Instruction } from "../utils/types";

type EngineState = "idle" | "running" | "paused" | "finished";

export class AnimationEngine {
  private instructions: Instruction[] = [];
  private currentInstructionIndex = 0;
  private state: EngineState = "idle";
  private speed = 2;

  constructor(
    private executeInstruction: (instruction: Instruction) => Promise<void>,
    private onStateChange?: (state: EngineState) => void
  ) {}

  loadInstructions(instructions: Instruction[]) {

    this.instructions = instructions;
    console.log("this.instructions>>>",this.instructions)
    this.currentInstructionIndex = 0;
    this.updateState("idle")
    // this.state = "idle";
  }

  start() {
    if (this.instructions.length === 0) return;
    if (this.state === "running") return;

    this.updateState("running")
    // this.state = "running";

    this.play();
  }

  private async play() {
    if (this.state !== "running") return;

    if (this.currentInstructionIndex >= this.instructions.length) {
          this.updateState("finished")
        // this.state = "finished";
        return;
    }

    const instruction = this.instructions[this.currentInstructionIndex];
    await this.executeInstruction(instruction);

    if (this.state !== "running") return;
    
    this.currentInstructionIndex++;
    this.play();

    
}

        getProgess(){
            return{
                current: this.instructions[this.currentInstructionIndex],
                total: this.instructions.length,
                percentage: Math.ceil((this.currentInstructionIndex/this.instructions.length)* 100) 
            }
        }

pause() {
    if (this.state !== "running"){
      return;
    } 
    this.updateState("paused")

    // this.state = "paused";
}

resume() {
    if (this.state !== "paused") return;

    // this.state = "running";
    this.updateState("running")


    this.play();
}

  reset() {
    this.currentInstructionIndex = 0;
    this.updateState("idle")
    // this.state = "idle";
}

  setSpeed(speed: number) {
    this.speed = speed;
  }

  getSpeed(){
    return this.speed;
  }

  updateState(state: EngineState){
    this.state = state;
    this.onStateChange?.(state);
  }
  getState(){
    return this.state;
  }

  getAnimationtimeOut(){
    return Math.ceil(1200/this.speed)
  }
}