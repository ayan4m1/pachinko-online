import { Fragment } from 'react';
import { Text } from '@react-three/drei';

interface IProps {
  score: number;
  maxScore: number;
  coins: number;
  maxCoins: number;
}

export default function StaticText({
  score,
  maxScore,
  coins,
  maxCoins
}: IProps) {
  return (
    <Fragment>
      <Text
        anchorX="left"
        font="/fonts/DMMono-Regular.ttf"
        position={[0, 70, 45]}
        rotation={[0, Math.PI / 2, 0]}
        scale={5}
      >
        Score: {score}/{maxScore}
        <meshStandardMaterial color="green" />
      </Text>
      <Text
        anchorX="right"
        font="/fonts/DMMono-Regular.ttf"
        position={[0, 70, -45]}
        rotation={[0, Math.PI / 2, 0]}
        scale={5}
      >
        Coins: {coins}/{maxCoins}
        <meshStandardMaterial color="red" />
      </Text>
    </Fragment>
  );
}
