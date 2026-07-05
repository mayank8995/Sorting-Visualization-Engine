import type { Instruction } from "../utils/types";

type EngineState = "idle" | "running" | "paused" | "finished";

export class AnimationEngine {
  private instructions: Instruction[] = [];
  private currentInstructionIndex = 0;
  private state: EngineState = "idle";
  private speed = 2;
  private timerId: number | null = null;

  constructor(
    private executeInstruction: (instruction: Instruction) => void
  ) {}

  loadInstructions(instructions: Instruction[]) {
    if (this.timerId !== null) {
      clearTimeout(this.timerId);
    }

    this.instructions = instructions;
    console.log("this.instructions>>>",this.instructions)
    this.currentInstructionIndex = 0;
    this.state = "idle";
    this.timerId = null;
  }

  start() {
    if (this.instructions.length === 0) return;
    if (this.state === "running") return;

    this.state = "running";
    this.play();
  }

  private play() {
    if (this.state !== "running") return;

    if (this.currentInstructionIndex >= this.instructions.length) {
        this.state = "finished";
        return;
    }

    const instruction = this.instructions[this.currentInstructionIndex];
    this.executeInstruction(instruction);

    this.currentInstructionIndex++;

    this.timerId = window.setTimeout(() => {
        this.play();
    }, Math.ceil(2000 / this.speed));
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

    if (this.timerId !== null) {
        clearTimeout(this.timerId);
        this.timerId = null;
    }
}

resume() {
    if (this.state !== "paused") return;

    this.state = "running";

    this.play();
}

  reset() {
    if (this.timerId !== null) {
        clearTimeout(this.timerId);
        this.timerId = null;
    }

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
}