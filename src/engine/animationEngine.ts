import type { Instruction } from "../utils/types";

type EngineState = "idle" | "running" | "paused" | "finished";

export class AnimationEngine {
  private instructions: Instruction[] = [];
  private currentInstructionIndex = 0;
  private state: EngineState = "idle";
  private speed = 2;

  constructor(
    private executeInstruction: (instruction: Instruction) => Promise<void>
  ) {}

  loadInstructions(instructions: Instruction[]) {

    this.instructions = instructions;
    console.log("this.instructions>>>",this.instructions)
    this.currentInstructionIndex = 0;
    this.state = "idle";
  }

  start() {
    if (this.instructions.length === 0) return;
    if (this.state === "running") return;

    this.state = "running";
    this.play();
  }

  private async play() {
    if (this.state !== "running") return;

    if (this.currentInstructionIndex >= this.instructions.length) {
        this.state = "finished";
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
    if (this.state !== "running") return;

    this.state = "paused";
}

resume() {
    if (this.state !== "paused") return;

    this.state = "running";

    this.play();
}

  reset() {


    this.currentInstructionIndex = 0;
    this.state = "idle";
}

  setSpeed(speed: number) {
    this.speed = speed;
  }

  getSpeed(){
    return this.speed;
  }

  getState(){
    return this.state;
  }

  getAnimationtimeOut(){
    return Math.ceil(1200/this.speed)
  }
}