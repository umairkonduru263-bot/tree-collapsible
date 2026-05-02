import { useState, useCallback, useEffect } from 'react';
import { loadLazyChildren } from '../data/treeData';

const TreeNode = ({
  node,
  level = 0,
  expandedNodes,
  selectedNode,
  searchTerm,
  visibleNodes,
  onToggle,
  onSelect,
  onLoadChildren
}) => {
  const [isLoading, setIsLoading] = useState(false);
  const [hasLoadedChildren, setHasLoadedChildren] = useState(false);

  const isExpanded = expandedNodes.has(node.id);
  const isSelected = selectedNode === node.id;
  const isFolder = node.type === 'folder';
  const hasChildren = node.children && node.children.length > 0;
  const isLazy = node.isLazy && !hasLoadedChildren;

  // Check if this node matches the search term
  const matchesSearch = searchTerm &&
    node.name.toLowerCase().includes(searchTerm.toLowerCase());

  // Determine if this node should be visible
  const isVisible = visibleNodes && visibleNodes.has(node.id);

  const handleToggle = useCallback(async (e) => {
    e.stopPropagation();

    if (isFolder) {
      if (isLazy && !hasLoadedChildren) {
        setIsLoading(true);
        try {
          const children = await loadLazyChildren(node.id);
          onLoadChildren(node.id, children);
          setHasLoadedChildren(true);
        } catch (error) {
          console.error('Failed to load children:', error);
        } finally {
          setIsLoading(false);
        }
      }
      onToggle(node.id);
    }
  }, [isFolder, isLazy, hasLoadedChildren, node.id, onToggle, onLoadChildren]);

  const handleSelect = useCallback((e) => {
    e.stopPropagation();
    onSelect(node.id);

    // Auto-expand when selecting a folder
    if (isFolder && !isExpanded) {
      onToggle(node.id);
    }
  }, [node.id, isFolder, isExpanded, onSelect, onToggle]);

  // Auto-expand if this node matches search and has children
  useEffect(() => {
    if (matchesSearch && isFolder && !isExpanded && hasChildren) {
      onToggle(node.id);
    }
  }, [matchesSearch, isFolder, isExpanded, hasChildren, node.id, onToggle]);

  if (!isVisible) return null;

  return (
    <div className="tree-node">
      <div
        className={`tree-node-content ${isSelected ? 'selected' : ''} ${matchesSearch ? 'highlighted' : ''}`}
        style={{ paddingLeft: `${level * 20}px` }}
        onClick={handleSelect}
        tabIndex={0}
        role="treeitem"
        aria-expanded={isFolder ? isExpanded : undefined}
        aria-selected={isSelected}
        data-node-id={node.id}
      >
        {isFolder && (
          <button
            className="toggle-button"
            onClick={handleToggle}
            disabled={isLoading}
            aria-label={isExpanded ? 'Collapse' : 'Expand'}
          >
            {isLoading ? (
              <span className="loading-spinner">⟳</span>
            ) : (
              <span className="toggle-icon">
                {isExpanded ? '▼' : '▶'}
              </span>
            )}
          </button>
        )}

        <span className="node-icon">
          {isFolder ? '📁' : '📄'}
        </span>

        <span className="node-name">{node.name}</span>
      </div>

      {isFolder && isExpanded && hasChildren && (
        <div className="tree-node-children" role="group">
          {node.children.map(child => (
            <TreeNode
              key={child.id}
              node={child}
              level={level + 1}
              expandedNodes={expandedNodes}
              selectedNode={selectedNode}
              searchTerm={searchTerm}
              visibleNodes={visibleNodes}
              onToggle={onToggle}
              onSelect={onSelect}
              onLoadChildren={onLoadChildren}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default TreeNode;