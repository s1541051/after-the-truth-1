import React, { useId } from 'react';
import { CharacterId, Expression } from '../types/game';

interface CharacterExpressionOverlayProps {
  characterId: Exclude<CharacterId, 'narrator'>;
  expression: Expression;
}

interface CharacterCueSpec {
  leftBrow: { x1: number; x2: number; y: number };
  rightBrow: { x1: number; x2: number; y: number };
  leftEye: { x: number; y: number };
  rightEye: { x: number; y: number };
  flipHorizontalCue?: boolean;
}

const CUE_SPECS: Record<Exclude<CharacterId, 'narrator'>, CharacterCueSpec> = {
  committee_member: {
    leftBrow: { x1: 374, x2: 426, y: 205 },
    rightBrow: { x1: 456, x2: 510, y: 205 },
    leftEye: { x: 405, y: 225 },
    rightEye: { x: 482, y: 225 },
  },
  gec_officer: {
    leftBrow: { x1: 370, x2: 422, y: 240 },
    rightBrow: { x1: 464, x2: 516, y: 240 },
    leftEye: { x: 395, y: 268 },
    rightEye: { x: 493, y: 268 },
  },
  housing_counselor: {
    leftBrow: { x1: 376, x2: 414, y: 233 },
    rightBrow: { x1: 454, x2: 498, y: 232 },
    leftEye: { x: 394, y: 256 },
    rightEye: { x: 476, y: 256 },
  },
  other_student: {
    leftBrow: { x1: 336, x2: 372, y: 222 },
    rightBrow: { x1: 400, x2: 446, y: 220 },
    leftEye: { x: 356, y: 246 },
    rightEye: { x: 424, y: 246 },
    flipHorizontalCue: true,
  },
  safety_officer: {
    leftBrow: { x1: 366, x2: 416, y: 232 },
    rightBrow: { x1: 462, x2: 512, y: 230 },
    leftEye: { x: 392, y: 260 },
    rightEye: { x: 488, y: 260 },
  },
  student_counselor: {
    leftBrow: { x1: 354, x2: 410, y: 250 },
    rightBrow: { x1: 460, x2: 518, y: 248 },
    leftEye: { x: 385, y: 283 },
    rightEye: { x: 491, y: 282 },
  },
  xiao_xun: {
    leftBrow: { x1: 362, x2: 418, y: 247 },
    rightBrow: { x1: 476, x2: 532, y: 247 },
    leftEye: { x: 391, y: 282 },
    rightEye: { x: 507, y: 282 },
  },
  xiao_yu: {
    leftBrow: { x1: 364, x2: 424, y: 266 },
    rightBrow: { x1: 470, x2: 526, y: 266 },
    leftEye: { x: 391, y: 296 },
    rightEye: { x: 500, y: 296 },
  },
};

export const CharacterExpressionOverlay: React.FC<CharacterExpressionOverlayProps> = ({
  characterId,
  expression,
}) => {
  const uid = useId().replace(/:/g, '');
  const spec = CUE_SPECS[characterId];
  const { leftBrow, rightBrow, leftEye, rightEye } = spec;

  const browCenterY = (leftBrow.y + rightBrow.y) / 2;
  const browBridgeX = (leftBrow.x2 + rightBrow.x1) / 2;

  const blushLeftCx = leftEye.x - 8;
  const blushLeftCy = leftEye.y + 46;
  const blushRightCx = rightEye.x + 8;
  const blushRightCy = rightEye.y + 46;

  const showBlush =
    expression === 'happy' || expression === 'supportive' || expression === 'sympathetic';
  const blushOpacity = expression === 'happy' ? 0.3 : expression === 'supportive' ? 0.18 : 0.14;

  const sweatX = spec.flipHorizontalCue ? rightEye.x + 36 : rightEye.x + 48;
  const sweatY = rightEye.y - 16;

  return (
    <svg
      viewBox="0 0 896 1200"
      preserveAspectRatio="xMidYMax meet"
      className="absolute inset-0 w-full h-full pointer-events-none select-none opacity-100"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={`blush-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#F28B82" stopOpacity={blushOpacity} />
          <stop offset="100%" stopColor="#F28B82" stopOpacity="0" />
        </radialGradient>
      </defs>

      {showBlush && (
        <g>
          <ellipse cx={blushLeftCx} cy={blushLeftCy} rx={24} ry={12} fill={`url(#blush-${uid})`} />
          <ellipse cx={blushRightCx} cy={blushRightCy} rx={24} ry={12} fill={`url(#blush-${uid})`} />
        </g>
      )}

      {(expression === 'angry' || expression === 'serious') && (
        <g
          stroke="#7C4E41"
          strokeWidth={1.6}
          strokeLinecap="round"
          opacity={expression === 'angry' ? 0.68 : 0.36}
        >
          <path d={`M ${browBridgeX - 5} ${browCenterY + 3} L ${browBridgeX - 3} ${browCenterY + 12}`} />
          <path d={`M ${browBridgeX + 5} ${browCenterY + 3} L ${browBridgeX + 3} ${browCenterY + 12}`} />
        </g>
      )}

      {expression === 'sad' && (
        <g>
          <ellipse cx={leftEye.x - 4} cy={leftEye.y + 13} rx={6} ry={2.1} fill="#E0F2FE" opacity={0.85} />
          <ellipse cx={rightEye.x + 4} cy={rightEye.y + 13} rx={6} ry={2.1} fill="#E0F2FE" opacity={0.85} />
          <circle cx={leftEye.x - 10} cy={leftEye.y + 17} r={1.8} fill="#BAE6FD" opacity={0.88} />
          <circle cx={rightEye.x + 10} cy={rightEye.y + 17} r={1.8} fill="#BAE6FD" opacity={0.88} />
        </g>
      )}

      {expression === 'surprised' && (
        <g fill="#FFFFFF" opacity={0.9}>
          <circle cx={leftEye.x + 5} cy={leftEye.y - 4} r={2.8} />
          <circle cx={rightEye.x + 5} cy={rightEye.y - 4} r={2.8} />
        </g>
      )}

      {(expression === 'worried' || expression === 'confused') && (
        <g transform={`translate(${sweatX}, ${sweatY})`}>
          <path
            d="M 0 0 C 3.5 6, 6 11, 6 14 A 6 6 0 1 1 -6 14 C -6 11, -3.5 6, 0 0 Z"
            fill="#E0F2FE"
            stroke="#60A5FA"
            strokeWidth={1.5}
            opacity={0.92}
          />
          <circle cx={-1.8} cy={13} r={1.6} fill="#FFFFFF" opacity={0.9} />
        </g>
      )}
    </svg>
  );
};
