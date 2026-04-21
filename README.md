# Currency Converter Technical Assessment

Welcome to the ProFinda React technical assessment. Your task is to build a functional currency converter using real-world exchange rate data.

## The Objective
Build a React application that allows users to convert values between different global currencies using the [Frankfurter API](https://frankfurter.dev).

## Requirements

### 1. Currency Selection
* Implement two dropdown elements for the **From** and **To** currencies.
* The options for these selects must be fetched dynamically from the Frankfurter API.

### 2. Conversion Logic
* Provide a numeric input field for the amount to be converted.
* Fetch the latest exchange rate and calculate the result whenever the input or selections change.

### 3. Technical Constraints
* **Styling**: Use **SCSS Modules**. No need for global CSS (except for resets) or CSS-in-JS libraries.
* **State Management**: Use standard React hooks (`useState`, `useEffect`). Avoid heavy state libraries unless you feel they are absolutely necessary for this scope.

## If time remains (Bonus)
If you complete the core logic before the deadline, consider the following:  
1.  **Polished UI**: Apply custom styling to make the converter look modern and user-friendly.
2.  **Error Handling**: Handle edge cases (e.g., API downtime or "From" and "To" being the same currency).
3.  **Swap Button**: Add a button to quickly switch the "From" and "To" selections.


## Getting Started

1.  **Clone the repository** (or use the provided template).
2.  **Install dependencies**:
    ```bash
    npm install
    ```
3.  **Run the development server**:
    ```bash
    npm run dev
    ```
