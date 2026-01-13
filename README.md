# Calculator Project

A simple, functional calculator built with HTML, CSS, and JavaScript as part of The Odin Project curriculum.

![alt text](image.png)

## Features

- **Basic Arithmetic Operations**: Addition (+), Subtraction (-), Multiplication (x), and Division (÷)
- **Decimal Support**: Handles floating-point numbers with intelligent decimal point validation
- **Smart Input Validation**:
  - Prevents multiple decimal points in a single number
  - Prevents consecutive operators
  - Prevents division by zero (displays ERROR)
- **Clear and Delete**: 
  - CLR button clears the entire display
  - DEL button removes the last character
- **Automatic Precision**: Rounds non-integer results to 6 decimal places
- **Event Delegation**: Efficient single event listener for all button clicks
- **Chain Calculations**: Start a new calculation immediately after getting a result

## Technologies Used

- HTML5
- CSS3
- Vanilla JavaScript (ES6+)

## Project Structure

```
calculator-project-odin/
├── index.html      # Calculator structure and layout
├── style.css       # Styling and responsive design
├── script.js       # Calculator logic and functionality
└── README.md       # Project documentation
```

## Key Implementation Details

### Event Delegation
Uses a single event listener on the parent container instead of individual listeners for each button, improving performance and maintainability.

### Input Validation
- Tracks the last character to prevent consecutive operators
- Analyzes the current number being typed to prevent multiple decimal points
- Validates expressions before calculation

### Calculation Logic
- Parses display string to extract operands and operator
- Implements separate functions for each arithmetic operation
- Handles edge cases like division by zero and NaN values

## Live Demo

Open `index.html` in your browser to use the calculator.

## Acknowledgments

Built as part of [The Odin Project](https://www.theodinproject.com/) Foundations curriculum.