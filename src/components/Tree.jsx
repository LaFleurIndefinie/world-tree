import React, { useMemo } from 'react';
import leafImage from '../assets/leaf.png';
import treelogImage from '../assets/treelog.png';
import branchImage from '../assets/treebranch.png';

export default function Tree({ tears, totalGrowth }) {
  // Logarithmic height
  const getTrunkHeight = (growth) => {
    if (growth < 10) return 30;
    const logHeight = Math.log(growth) / Math.log(1.5);
    return Math.min(200, 30 + logHeight * 10);
  };

  const trunkHeight = getTrunkHeight(totalGrowth);

  // Trunk segments (each segment has branches)
  const trunkSegments = Math.max(1, Math.floor(trunkHeight / 25));

  // Trunk width
  const trunkWidth = Math.min(28, 10 + Math.log(totalGrowth + 1) * 3);

  // Generate branches - 2 on each side per segment
  const branchPositions = useMemo(() => {
    const branches = [];
    const seed = totalGrowth;

    for (let seg = 0; seg < trunkSegments; seg++) {
      // Position along trunk
      const yPos = (seg + 0.5) * 25;

      // Left branches (2 per segment)
      for (let b = 0; b < 2; b++) {
        const lengthOffset = 25 + ((seed + seg * 31 + b * 17) % 25);
        const rotation = -35 - b * 15 - ((seed + seg * 13) % 10);
        const size = 18 + ((seed + b) % 8);

        branches.push({
          xPos: 0,
          yPos,
          side: -1,
          branchIndex: b,
          lengthOffset,
          rotation,
          size
        });
      }

      // Right branches (2 per segment)
      for (let b = 0; b < 2; b++) {
        const lengthOffset = 25 + ((seed + seg * 37 + b * 19) % 25);
        const rotation = 35 + b * 15 + ((seed + seg * 13) % 10);
        const size = 18 + ((seed + b) % 8);

        branches.push({
          xPos: 0,
          yPos,
          side: 1,
          branchIndex: b,
          lengthOffset,
          rotation,
          size
        });
      }
    }

    return branches;
  }, [trunkSegments, totalGrowth]);

  // Generate leaves pointing upward from trunk and branches
  const leafPositions = useMemo(() => {
    const positions = [];
    const seed = totalGrowth;

    // Leaves on trunk - pointing upward
    const trunkLeafCount = Math.min(25, Math.floor(totalGrowth / 12));

    for (let i = 0; i < trunkLeafCount; i++) {
      // Position along trunk
      const yBase = 10 + ((seed + i * 13) % Math.max(1, trunkHeight - 30));
      // Spread around trunk
      const angle = ((seed + i * 17) % 360);
      const radius = trunkWidth / 2 + 8 + ((seed + i) % 6);
      const xOffset = Math.cos(angle * Math.PI / 180) * radius;
      // Length/size of leaf
      const size = 12 + ((seed + i * 7) % 15);
      // Rotation - pointing upward (base angle + upward direction)
      const rotation = angle - 90;

      positions.push({
        xOffset,
        yBase,
        size,
        rotation,
        source: 'trunk',
        index: i
      });
    }

    // Leaves on branches - pointing upward
    branchPositions.forEach((branch, i) => {
      const leafCount = 2 + ((seed + i) % 2);
      for (let j = 0; j < leafCount; j++) {
        const offsetAlong = 6 + j * 6;
        const size = 10 + ((seed + j) % 10);
        // Pointing upward from branch
        const rotation = branch.rotation - 60 - ((seed + j * 7) % 30);

        positions.push({
          branchIndex: i,
          offsetAlong,
          size,
          rotation,
          source: 'branch',
          index: trunkLeafCount + i * 2 + j
        });
      }
    });

    return positions;
  }, [trunkHeight, trunkWidth, branchPositions, totalGrowth]);

  return (
    <div className="tree-container">
      <div className="tree">
        {/* Hanging leaves (pointing up) */}
        <div className="leaves-container">
          {leafPositions.map((leaf, i) => {
            if (leaf.source === 'trunk') {
              return (
                <img
                  key={`leaf-${i}`}
                  src={leafImage}
                  alt=""
                  className="hanging-leaf"
                  style={{
                    left: `calc(50% + ${leaf.xOffset}px)`,
                    top: `${leaf.yBase}px`,
                    width: `${leaf.size}px`,
                    height: `${leaf.size}px`,
                    opacity: 0.85,
                    transform: `translate(-50%, 0) rotate(${leaf.rotation}deg)`
                  }}
                />
              );
            } else {
              const branch = branchPositions[leaf.branchIndex];
              return (
                <img
                  key={`leaf-${i}`}
                  src={leafImage}
                  alt=""
                  className="hanging-leaf"
                  style={{
                    left: `calc(50% + ${branch.side * (branch.lengthOffset - 5 + leaf.offsetAlong)}px)`,
                    top: `${branch.yPos - 2}px`,
                    width: `${leaf.size}px`,
                    height: `${leaf.size}px`,
                    opacity: 0.85,
                    transform: `translate(-50%, 0) rotate(${leaf.rotation}deg)`
                  }}
                />
              );
            }
          })}
        </div>

        {/* Branches */}
        {branchPositions.map((branch, i) => (
          <img
            key={`branch-${i}`}
            src={branchImage}
            alt=""
            className="branch"
            style={{
              position: 'absolute',
              left: branch.side === -1
                ? `calc(50% - ${trunkWidth / 2}px)`
                : `calc(50% + ${trunkWidth / 2}px - 5px)`,
              top: `${branch.yPos}px`,
              width: `${branch.size}px`,
              height: 'auto',
              transform: `translateY(-50%) scaleX(${branch.side}) rotate(${branch.rotation}deg)`,
              opacity: 0.9,
              zIndex: 0
            }}
          />
        ))}

        {/* Trunk */}
        <div
          className="trunk"
          style={{
            height: `${trunkHeight}px`,
            width: `${trunkWidth}px`,
            backgroundImage: `url(${treelogImage})`,
            backgroundSize: `${trunkWidth}px auto`,
            backgroundRepeat: 'repeat-y',
            backgroundPosition: 'center top'
          }}
        />

        {/* Ground */}
        <div className="ground"></div>

        {/* Glow */}
        {totalGrowth >= 200 && <div className="tree-glow" />}
      </div>
    </div>
  );
}
