import { memo } from "react";
import { motion } from "framer-motion";
import { AutoSizer } from "react-virtualized-auto-sizer";
import { FixedSizeList as List } from "react-window";

const ProjectRow = memo(function ProjectRow({ data, index, style }) {
  const { projects, activeName, onSelect } = data;
  const project = projects[index];
  const active = project.name === activeName;

  return (
    <div style={style} className="px-1 pb-3">
      <motion.button
        layout
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.24, delay: Math.min(index * 0.01, 0.1) }}
        onClick={() => onSelect(project)}
        className={`w-full rounded-2xl border p-4 text-left transition ${
          active ? "border-accent bg-accent/10" : "border-stroke bg-card/65 hover:-translate-y-1 hover:border-accent/40"
        }`}
      >
        <p className="font-heading text-2xl text-textMain sm:text-3xl">{project.name}</p>
        <p className="mt-1 text-sm text-textSub sm:text-base">{project.summary}</p>
      </motion.button>
    </div>
  );
});

export default function VirtualizedProjectList({ projects, activeName, onSelect }) {
  const itemData = { projects, activeName, onSelect };

  return (
    <div className="h-[300px] w-full rounded-2xl border border-stroke bg-bg/20 p-2">
      <AutoSizer>
        {({ height, width }) => (
          <List
            height={height}
            width={width}
            itemCount={projects.length}
            itemSize={112}
            itemData={itemData}
          >
            {ProjectRow}
          </List>
        )}
      </AutoSizer>
    </div>
  );
}
