// components/TreeView.tsx
import { TreeNodeData, TreeNode } from './Tree/TreeNode';

export const TreeView: React.FC<{ data: TreeNodeData[] }> = ({ data }) => {
  return (
    <div className="p-4 bg-white dark:bg-gray-900 rounded-xl shadow-sm max-h-[75vh] overflow-auto">
      {data.map((node) => (
        <TreeNode key={node.id} node={node} />
      ))}
    </div>
  );
};
