# Collapsible Tree View Component

A comprehensive React implementation of a collapsible tree view component that displays hierarchical data with advanced features including lazy loading, search, keyboard navigation, and bulk operations.

## Features

### Core Functionality
- ✅ Render hierarchical data in a tree structure
- ✅ Support expand and collapse behavior for folders
- ✅ Visual differentiation between folders and files
- ✅ Recursive rendering for unlimited depth
- ✅ Maintain expansion state per node

### Interaction Features
- ✅ Click to select a node
- ✅ Highlight currently selected node
- ✅ Automatically expand folders when selected

### Keyboard Navigation
- ✅ Arrow Up/Down → move between visible nodes
- ✅ Arrow Right → expand folder
- ✅ Arrow Left → collapse folder

### Lazy Loading
- ✅ Simulate lazy-loaded children
- ✅ Display loading indicator while fetching
- ✅ Load children only when expanded

### Search & Highlight
- ✅ Search nodes by name
- ✅ Highlight matched nodes
- ✅ Automatically expand parent paths to reveal matches
- ✅ Clear highlights when search input is empty

### Bulk Operations
- ✅ Expand all nodes
- ✅ Collapse all nodes (reset to root)

### Performance & UX
- ✅ Efficient rendering for large trees
- ✅ Avoid unnecessary re-renders with memoization
- ✅ Smooth UI interactions
- ✅ Clear visual distinction between files/folders
- ✅ Loading indicators for async operations
- ✅ Keyboard accessibility support
- ✅ Scrollable tree container

## Project Setup

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd tree-view-assignment
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

### Linting

```bash
npm run lint
```

## Project Structure

```
src/
├── components/
│   ├── TreeView.jsx          # Main tree view component
│   ├── TreeNode.jsx          # Individual node component
│   └── TreeView.css          # Component styles
├── data/
│   └── treeData.js           # Mock data and lazy loading logic
├── App.jsx                   # Main application component
├── main.jsx                  # Application entry point
└── index.css                 # Global styles
```

## Component Architecture

### TreeView Component
- Manages global state (expanded nodes, selected node, search term)
- Handles keyboard navigation
- Provides bulk operations (expand/collapse all)
- Renders the root TreeNode

### TreeNode Component
- Renders individual nodes recursively
- Handles expand/collapse logic
- Manages lazy loading for child nodes
- Implements selection and highlighting

### Data Structure
```javascript
{
  id: 'unique-identifier',
  name: 'display-name',
  type: 'folder' | 'file',
  children: [...], // optional for folders
  isLazy: true // optional, for lazy loading simulation
}
```

## Key Implementation Details

### Performance Optimizations
- React.memo for TreeNode to prevent unnecessary re-renders
- useCallback for event handlers
- useMemo for flattened node list
- Efficient state updates with Set for expanded nodes

### Accessibility
- ARIA roles (tree, treeitem)
- Keyboard navigation support
- Focus management
- Screen reader friendly

### Lazy Loading
- Simulated async loading with setTimeout
- Loading state management
- Dynamic children injection

### Search Functionality
- Real-time filtering
- Auto-expansion of matching paths
- Visual highlighting of matches

## Browser Support

- Modern browsers with ES6+ support
- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## Technologies Used

- React 19.2.5
- Vite 8.0.10
- ESLint for code quality
- CSS for styling

## Future Enhancements

- [ ] Drag and drop functionality
- [ ] Context menus
- [ ] Virtual scrolling for extremely large datasets
- [ ] Animation transitions
- [ ] Custom theming support
- [ ] Export/import tree data
- [ ] Multi-selection support
