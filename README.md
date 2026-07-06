# Sorting Algorithm Visualizer

An interactive Sorting Algorithm Visualizer built with **React**, **TypeScript**, and **Tailwind CSS** that demonstrates how different sorting algorithms work through smooth animations and user-controlled playback.

The project focuses on understanding the internal working of sorting algorithms rather than just displaying the final sorted output.

---

## ✨ Features

### Algorithms
- Bubble Sort
- Selection Sort
- Insertion Sort
- Merge Sort

---

## 🎬 Animation Engine

A custom-built animation engine powers the visualization.

Features include:

- Play
- Pause
- Resume
- Reset
- Adjustable animation speed
- Step-by-step instruction execution
- Animation-driven execution (next instruction waits until current animation completes)

---

## 🎨 Visualizations

### Bubble Sort
- Compare animation
- Swap animation
- Sorted indication

### Selection Sort
- Current minimum highlight
- Compare animation
- Swap animation

### Insertion Sort
- Compare animation
- Shift animation
- Insert operation

### Merge Sort
- Divide visualization
- Compare animation
- Write animation
- Final sorted state

---

## 📊 Statistics

Tracks algorithm execution in real time.

- Comparisons
- Swaps
- Shifts
- Writes
- Divides

---

## ⚙️ Controls

- Generate Random Array
- Change Array Size
- Change Animation Speed
- Select Algorithm
- Start
- Pause
- Resume
- Reset

---

## 🏗️ Architecture

The project follows an instruction-based architecture.

```
Sorting Algorithm

        │

        ▼

Instruction Generator

        │

        ▼

Animation Engine

        │

        ▼

Visualization Layer

        │

        ▼

React State
```

Each algorithm generates instructions such as:

- Compare
- Swap
- Shift
- Write
- Divide
- Sorted

The Animation Engine executes one instruction at a time and waits for the corresponding animation to finish before proceeding.

This keeps the sorting logic completely independent from the visualization logic.

---

## 🛠️ Tech Stack

- React
- TypeScript
- Tailwind CSS
- Vite

---

## 📁 Project Structure

```
src
│
├── algorithms
│   ├── bubbleSort.ts
│   ├── selectionSort.ts
│   ├── insertionSort.ts
│   └── mergeSort.ts
│
├── components
│
├── engine
│   └── AnimationEngine.ts
│
├── hooks
│
├── utils
│
└── types
```

---

## 🚀 Getting Started

Clone the repository

```bash
git clone <repository-url>
```

Install dependencies

```bash
npm install
```

Run locally

```bash
npm run dev
```

---

## 🎯 Learning Objectives

This project explores:

- Sorting algorithms
- Algorithm visualization
- Animation orchestration
- React state management
- TypeScript
- Separation of concerns
- Reusable architecture
- Asynchronous animation handling

---

## 📸 Screenshots

<img width="1920" height="874" alt="Screenshot 2026-07-06 153117" src="https://github.com/user-attachments/assets/382447d7-068d-4cb4-ad83-2abbf4a0b105" />

## 📄 License

MIT

https://sorting-animation-visualizer.netlify.app/
