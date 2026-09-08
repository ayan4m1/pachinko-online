import { Edges } from '@react-three/drei';
import {
  CollisionEnterHandler,
  CuboidCollider,
  RigidBody
} from '@react-three/rapier';

import { PointBin } from '../types';

const binDepth = 5;
const binHeight = 10;
// matches the board outline drawn by CadModel
const edgeColor = 0x262323;
const edgeWidth = 2;

interface IProps {
  bin: PointBin;
  index: number;
  onCollision: CollisionEnterHandler;
}

export default function PointBinModel({ bin, index, onCollision }: IProps) {
  return (
    <RigidBody
      colliders={false}
      key={index}
      onCollisionEnter={onCollision}
      position={[6, -3, bin.center]}
      type="fixed"
    >
      {/*
        the auto-collider walks every child reporting isMesh, and the fat lines
        Edges renders are one - hence the explicit collider, which is the cuboid
        that would have been derived from the mesh below anyway
      */}
      <CuboidCollider args={[binDepth / 2, binHeight / 2, bin.width / 2]} />
      <mesh receiveShadow>
        <boxGeometry args={[binDepth, binHeight, bin.width]} />
        {/*
          the bins touch, so viewed head-on a neighbor's front face lands at
          exactly the depth of the edge line between them and wins the tie -
          offset the faces back so the lines come through
        */}
        <meshPhysicalMaterial
          color={bin.color}
          polygonOffset
          polygonOffsetFactor={1}
          polygonOffsetUnits={1}
        />
        <Edges color={edgeColor} lineWidth={edgeWidth} />
      </mesh>
    </RigidBody>
  );
}
