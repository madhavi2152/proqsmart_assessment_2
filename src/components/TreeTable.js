import React, { useState, useCallback } from 'react';
import './TreeTable.css';
import { formatCurrency, formatNumber } from '../utils/dataProcessor';

function deepCloneTree(node) {
  if (node === null || typeof node !== 'object') {
    return node;
  }

  if (Array.isArray(node)) {
    return node.map((item) => deepCloneTree(item));
  }

  const cloned = {};
  for (const key in node) {
    if (key !== 'parent') {
      cloned[key] = deepCloneTree(node[key]);
    }
  }
  return cloned;
}

function TreeTable({ data }) {
  const [treeData, setTreeData] = useState(data);

  const toggleExpand = useCallback((path) => {
    setTreeData((prevData) => {
      const newData = deepCloneTree(prevData);
      let currentNode = newData[path[0]];
      
      for (let i = 1; i < path.length; i++) {
        if (path[i] === 'items') {
          return prevData;
        } else if (typeof path[i] === 'number') {
          currentNode = currentNode.children[path[i]];
        }
      }
      
      currentNode.expanded = !currentNode.expanded;
      return newData;
    });
  }, []);

  const renderRow = (node, level = 0, path = []) => {
    const indent = level * 24;
    const isExpandable = node.children && node.children.length > 0;
    const hasChildren = isExpandable && node.expanded;
    const displayName = node.name;
    const uniqueKey = `${node.type}-${path.join('-')}-${displayName}`;

    const rows = [];

    rows.push(
      <tr key={uniqueKey} className="tree-row" data-type={node.type}>
        <td className="tree-cell category-cell">
          <div
            className="tree-cell-content"
            style={{ paddingLeft: `${indent}px` }}
          >
            {isExpandable && (
              <button
                className="expand-button"
                onClick={() => toggleExpand(path)}
                aria-label={node.expanded ? 'Collapse' : 'Expand'}
              >
                {node.expanded ? '▼' : '▶'}
              </button>
            )}
            {!isExpandable && <span className="expand-spacer" />}
            <span className="node-name">{displayName}</span>
          </div>
        </td>
        <td className="tree-cell">{formatCurrency(node.estRate || 0)}</td>
        <td className="tree-cell">{formatNumber(node.qty || 0)}</td>
      </tr>
    );

    if (hasChildren && node.children) {
      node.children.forEach((child, index) => {
        rows.push(...renderRow(child, level + 1, [...path, index]));
      });
    }

    return rows;
  };

  return (
    <div className="tree-table-container">
      <table className="tree-table">
        <thead>
          <tr>
            <th className="tree-header category-header">Category / Item</th>
            <th className="tree-header">Est. Rate</th>
            <th className="tree-header">Qty</th>
          </tr>
        </thead>
        <tbody>
          {treeData.map((node, index) => renderRow(node, 0, [index]))}
        </tbody>
      </table>
    </div>
  );
}

export default TreeTable;

