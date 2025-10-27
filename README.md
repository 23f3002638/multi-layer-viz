# 🚀 Multi-Layer Visualization Challenge

This project is a dynamic, multi-layered visualization web application built to fulfill the Visualli.ai frontend challenge. It takes a hierarchical data structure as input and renders an interactive, "Google Maps-style" interface that allows users to zoom and pan between different layers of data.

This solution is built with a focus on **Animation (40%)** and **Maintainability (40%)**, using modern, declarative libraries to achieve a fluid user experience with clean, scalable code.

## 🧭 Overview

The application renders a series of interactive, pannable layers. Users can navigate this data hierarchy by:
* **Zooming In:** Left-clicking or scrolling up on a node.
* **Zooming Out:** Right-clicking or scrolling down anywhere on the layer.
* **Panning:** Clicking and dragging the layer background.

The visualization is entirely dynamic. The number of layers, their content, and their relationships are all defined in a central `config.js` file, allowing for easy updates without changing the application logic.

### Core Features
* **Smooth Layer Transitions:** The current layer animates "outward" (scaling up and fading) while the next layer animates "in" (scaling up from the center).
* **Color Inheritance:** The background color of a new layer is inherited from the color of the node that was clicked to open it.
* **Fully Pannable:** Each layer can be panned by clicking and dragging, just like a map.
* **Stateful Navigation:** A complete navigation UI allows users to return to the "Home" (root) layer or jump to any previously visited layer via "bubbles."
* **Dynamic & Attractive UI:** The app features a blended, animated gradient and image background, with "glassmorphism" UI controls.

---

## 🧩 Design

### Architectural Approach
The application is built as a single-page application using **React**.

* **State Management:** All application state is centralized in the main `App.jsx` component using the `useState` hook. The core piece of state is the `history` array, which acts as a "stack." The "current view" is always the last item in this stack.
    * Zooming in `pushes` a new view onto the stack.
    * Zooming out `pops` the last view from the stack.
    * Clicking a bubble `slices` the stack to that point.

* **Rendering:** The view is rendered declaratively. `App.jsx` passes the `currentView` to the `Visualization` component, which uses **Framer Motion's** `<AnimatePresence>` to manage the transitions. When the `key` of the `<Layer>` component changes, `AnimatePresence` automatically orchestrates the complex `enter` and `exit` animations.

* **Panning:** Panning is achieved by wrapping all nodes in a `NodeContainer` component inside the `Layer`. This container has the `drag="true"` prop from Framer Motion. Interaction with the nodes themselves (for zooming) is preserved by using `e.stopPropagation()` on `onPointerDown`, preventing the drag event from firing on the nodes.

---

## ⚙️ Tech Choices

| Technology | Justification |
| :--- | :--- |
| **React** | Provides a robust and maintainable component-based structure. Ideal for managing complex UI state (like the navigation history) declaratively. |
| **Vite** | Used as the build tool for its blazing-fast HMR development server and optimized production builds. |
| **Framer Motion** | This library is the core of the project. It handles all animation and interaction logic declaratively.
| | **Animation (40%):** `<AnimatePresence>` is used for the enter/exit animations. `variants` define the smooth scale/fade.
| | **Interaction:** `drag="true"` provides the "pannable" feature. `whileHover` provides attractive hover effects.
| | **Maintainability (40%):** By using Framer Motion, we avoid thousands of lines of manual CSS or JavaScript animation code. |
| **Styled-Components** | Allows for dynamic CSS properties (like `background-color`) to be passed directly as props. This is perfect for the color inheritance requirement and keeps component logic, styles, and markup in one clean file. |
| **JS Object (`config.js`)** | Chosen as the input format (over JSON) as it's native to the ecosystem, requires no parsing, and allows for comments. |

---

## ✅ Tests

This project is structured for easy unit and integration testing using **Jest** and **React Testing Library**.

### How to Run Tests (Example)
1.  Install development dependencies: `npm install --save-dev @testing-library/react jest`
2.  Run the test suite: `npm test`

### Test Strategy
* **`App.jsx` (State Logic):**
    * Test that `handleZoomIn` adds a new item to the `history` array.
    * Test that `handleZoomOut` removes an item from the `history` array (and does not go below 1 item).
    * Test that `handleHomeClick` resets the `history` array to its initial state (1 item).
* **`Layer.jsx` (Rendering):**
    * Render a `<Layer>` with mock data.
    * Assert that the correct number of `<Node>` components are rendered based on the `nodeIds` prop.
    * Assert that the `LayerContainer` has the correct `background-color` from the `originColor` prop.
* **`Controls.jsx` (User Interaction):**
    * Render the `<Controls>` component with a sample `history` prop (e.g., length 3).
    * Assert that the correct number of "bubbles" are rendered.
    * Simulate a click on the "Home" button and verify the `onHomeClick` mock function was called.

---

## 💻 Working Code (How to Run Locally)

1.  **Clone the repository:**
    ```bash
    git clone [https://github.com/23f3002638/multi-layer-viz.git](https://github.com/23f3002638/multi-layer-viz)
    cd multi-layer-viz
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Run the development server:**
    ```bash
    npm run dev
    ```

4.  Open the provided URL (e.g., `http://localhost:5173`) in your browser.