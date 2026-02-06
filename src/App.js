import React from 'react';
import './App.css';
import TreeTable from './components/TreeTable';
import { buildTreeData } from './utils/dataProcessor';
import { sampleData } from './data/sampleData';

function App() {
  const treeData = React.useMemo(() => buildTreeData(sampleData), []);

  return (
    <div className="App">
      <header className="App-header">
        <h1>Tree Table Component</h1>
      </header>
      <main className="App-main">
        <TreeTable data={treeData} />
      </main>
    </div>
  );
}

export default App;

