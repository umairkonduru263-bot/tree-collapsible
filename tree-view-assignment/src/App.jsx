import TreeView from './components/TreeView';
import './components/TreeView.css';

function App() {
  return (
    <div className="app">
      <header style={{ textAlign: 'center', marginBottom: '20px' }}>
        <h1>Collapsible Tree View</h1>
        <p>A React component for displaying hierarchical data with expand/collapse functionality</p>
      </header>
      <TreeView />
    </div>
  );
}

export default App;
