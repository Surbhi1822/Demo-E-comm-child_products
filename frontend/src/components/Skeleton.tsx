import React from "react";
import '../styles/animations.css';
const Skeleton: React.FC<{ className?: string }> = ({ className }) => (
  <div className={`skeleton ${className || ''}`} />
);
export default Skeleton;
