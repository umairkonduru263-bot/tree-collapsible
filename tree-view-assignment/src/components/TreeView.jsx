import { useState, useCallback, useMemo, useRef, useEffect } from 'react';
import TreeNode from './TreeNode';
import { mockTreeData } from '../data/treeData';

const TreeView = () => {
  const [treeData, setTreeData] = useState(mockTreeData);
  const [expandedNodes, setExpandedNodes] = useState(new Set(['root']));
  const [selectedNode, setSelectedNode] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const treeRef = useRef(null);

  // Flatten tree for keyboard navigation and determine visible nodes
  const flattenedNodes = useMemo(() => {
    const nodes = [];
    const visibleNodes = new Set();

    const traverse = (node, level = 0, parentVisible = true) => {
      const isVisible = parentVisible || (searchTerm && node.name.toLowerCase().includes(searchTerm.toLowerCase()));
      if (isVisible) {
        visibleNodes.add(node.id);
        nodes.push({ ...node, level });
      }

      if (node.children && expandedNodes.has(node.id)) {
        node.children.forEach(child => traverse(child, level + 1, true));
      }
    };

    traverse(treeData);
    return { nodes, visibleNodes };
  }, [treeData, expandedNodes, searchTerm]);

  const visibleNodes = flattenedNodes.visibleNodes || new Set();
  const keyboardNodes = flattenedNodes.nodes;

  const handleToggle = useCallback((nodeId) => {
    setExpandedNodes(prev => {
      const newSet = new Set(prev);
      if (newSet.has(nodeId)) {
        newSet.delete(nodeId);
      } else {
        newSet.add(nodeId);
      }
      return newSet;
    });
  }, []);

  const handleSelect = useCallback((nodeId) => {
    setSelectedNode(nodeId);
  }, []);

  const handleLoadChildren = useCallback((nodeId, children) => {
    setTreeData(prevData => {
      const updateNode = (node) => {
        if (node.id === nodeId) {
          return { ...node, children, isLazy: false };
        }
        if (node.children) {
          return { ...node, children: node.children.map(updateNode) };
        }
        return node;
      };
      return updateNode(prevData);
    });
  }, []);

  const handleExpandAll = useCallback(() => {
    const allNodeIds = new Set();

    const collectIds = (node) => {
      allNodeIds.add(node.id);
      if (node.children) {
        node.children.forEach(collectIds);
      }
    };

    collectIds(treeData);
    setExpandedNodes(allNodeIds);
  }, [treeData]);

  const handleCollapseAll = useCallback(() => {
    setExpandedNodes(new Set(['root']));
  }, []);

  const handleSearch = useCallback((e) => {
    setSearchTerm(e.target.value);
  }, []);

  // Keyboard navigation
  const handleKeyDown = useCallback((e) => {
    if (!selectedNode) return;

    const currentIndex = keyboardNodes.findIndex(node => node.id === selectedNode);
    if (currentIndex === -1) return;

    let newIndex = currentIndex;

    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        newIndex = Math.min(currentIndex + 1, keyboardNodes.length - 1);
        break;
      case 'ArrowUp':
        e.preventDefault();
        newIndex = Math.max(currentIndex - 1, 0);
        break;
      case 'ArrowRight':
        e.preventDefault();
        if (keyboardNodes[currentIndex].type === 'folder' && !expandedNodes.has(selectedNode)) {
          handleToggle(selectedNode);
        }
        break;
      case 'ArrowLeft':
        e.preventDefault();
        if (expandedNodes.has(selectedNode)) {
          handleToggle(selectedNode);
        }
        break;
      default:
        return;
    }

    if (newIndex !== currentIndex) {
      setSelectedNode(keyboardNodes[newIndex].id);
    }
  }, [selectedNode, keyboardNodes, expandedNodes, handleToggle]);

  // Focus management
  useEffect(() => {
    if (selectedNode && treeRef.current) {
      const selectedElement = treeRef.current.querySelector(`[data-node-id="${selectedNode}"]`);
      if (selectedElement) {
        selectedElement.focus();
      }
    }
  }, [selectedNode]);

  return (
    <div className="tree-view-container">
      <div className="tree-controls">
        <input
          type="text"
          placeholder="Search files and folders..."
          value={searchTerm}
          onChange={handleSearch}
          className="search-input"
        />
        <div className="control-buttons">
          <button onClick={handleExpandAll} className="control-button">
            Expand All
          </button>
          <button onClick={handleCollapseAll} className="control-button">
            Collapse All
          </button>
        </div>
      </div>

      <div
        className="tree-view"
        ref={treeRef}
        onKeyDown={handleKeyDown}
        tabIndex={0}
        role="tree"
        aria-label="File tree"
      >
        <TreeNode
          node={treeData}
          level={0}
          expandedNodes={expandedNodes}
          selectedNode={selectedNode}
          searchTerm={searchTerm}
          visibleNodes={visibleNodes}
          onToggle={handleToggle}
          onSelect={handleSelect}
          onLoadChildren={handleLoadChildren}
        />
      </div>
    </div>
  );
};

export default TreeView;