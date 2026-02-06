# Tree Table Component

React application for displaying hierarchical data in a tree table format.

## Getting Started

```bash
npm install
npm start
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

## Features

- Hierarchical data display with proper indentation
- Expand/collapse functionality for tree nodes
- Automatic aggregation of Est. Rate and Quantity at each level
- Responsive design

## Project Structure

```
src/
├── components/
│   ├── TreeTable.js
│   └── TreeTable.css
├── data/
│   └── sampleData.js
├── utils/
│   └── dataProcessor.js
├── App.js
└── index.js
```

## Data Format

```javascript
{
  Category: 'Aerospace Parts',
  'Sub Category 1': 'Structural',
  'Sub Category 2': 'Support strut for seat mounting',
  'Item Code': 'ITEM-1234',
  Description: 'Aerospace parts flying',
  Quantity: 20,
  Rate: 40
}
```

## Implementation Notes

- Est. Rate is calculated as Quantity × Rate, then aggregated up the tree
- Uses deep cloning for immutable state updates
- Recursive rendering for tree structure

