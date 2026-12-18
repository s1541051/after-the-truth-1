import React, { useEffect, useState } from 'react';
import { Home, Scale } from 'lucide-react';
import { CharacterId, Expression, Language } from '../types/game';
import { CHARACTERS } from '../data/characters';
import { CharacterExpressionOverlay } from './CharacterExpressionOverlay';

import spriteXiaoYu from '../assets/images/sprite_xiao_yu.png';
import spriteXiaoXun from '../assets/images/sprite_xiao_xun.png';
import spriteSafetyOfficer from '../assets/images/sprite_safety_officer.png';
import spriteGecOfficer from '../assets/images/sprite_gec_officer.png';
import spriteHousingCounselor from '../assets/images/sprite_housing_counselor.png';
import spriteCommitteeMember from '../assets/images/sprite_committee_member.png';
import spriteStudentCounselor from '../assets/images/sprite_student_counselor.png';
import spriteOtherStudent from '../assets/images/sprite_other_student.png';

const EXPR_PATCH_MODULES = import.meta.glob<string>('../assets/images/expr/*.webp', {
  eager: true,
  import: 'default',
});

interface CharacterPortraitProps {
  characterId: Exclude<CharacterId, 'narrator'>;
  expression?: Expression;
  language?: Language;
  isActive?: boolean;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const PORTRAIT_IMAGES: Record<Exclude<CharacterId, 'narrator'>, string> = {
  xiao_yu: spriteXiaoYu,
  xiao_xun: spriteXiaoXun,
  safety_officer: spriteSafetyOfficer,
  gec_officer: spriteGecOfficer,
  housing_counselor: spriteHousingCounselor,
  committee_member: spriteCommitteeMember,
  student_counselor: spriteStudentCounselor,
  other_student: spriteOtherStudent,
};

const EXPRESSION_MOOD: Record<
  Expression,
  { zh: string; en: string; imgFilter: string }
> = {
  default: {
    zh: '平靜',
    en: 'Calm',
    imgFilter: '',
  },
  happy: {
    zh: '安心・微笑',
    en: 'Relieved',
    imgFilter: 'brightness-[1.03] saturate-[1.04]',
  },
  supportive: {
    zh: '溫和・支持',
    en: 'Supportive',
    imgFilter: 'brightness-[1.02] saturate-[1.02]',
  },
  sympathetic: {
    zh: '同理・心疼',
    en: 'Sympathetic',
    imgFilter: 'brightness-[0.98] saturate-[0.95]',
  },
  worried: {
    zh: '擔憂・緊張',
    en: 'Worried',
    imgFilter: 'brightness-[0.96] saturate-[0.92]',
  },
  thinking: {
    zh: '思索中',
    en: 'Thinking',
    imgFilter: 'contrast-[1.02]',
  },
  serious: {
    zh: '專注・嚴肅',
    en: 'Serious',
    imgFilter: 'contrast-[1.05] saturate-[0.93]',
  },
  sad: {
    zh: '難過・低落',
    en: 'Sad',
    imgFilter: 'brightness-[0.94] saturate-[0.86]',
  },
  angry: {
    zh: '氣憤・不平',
    en: 'Indignant',
    imgFilter: 'contrast-[1.06] saturate-[1.04]',
  },
  surprised: {
    zh: '驚訝・錯愕',
    en: 'Surprised',
    imgFilter: 'brightness-[1.04]',
  },
  confused: {
    zh: '困惑・猶疑',
    en: 'Confused',
    imgFilter: 'contrast-[1.02] saturate-[0.94]',
  },
};

function getExpressionPatchUrl(
  characterId: Exclude<CharacterId, 'narrator'>,
  expression: Expression
): string | null {
  if (expression === 'default') return null;
  const key = `../assets/images/expr/${characterId}_${expression}.webp`;
  return EXPR_PATCH_MODULES[key] ?? null;
}

export const CharacterPortrait: React.FC<CharacterPortraitProps> = ({
  characterId,
  expression = 'default',
  language = 'zh',
  isActive = true,
  size = 'lg',
  className = '',
}) => {
  const [imgError, setImgError] = useState(false);
  const profile = CHARACTERS[characterId];
  const imageSrc = PORTRAIT_IMAGES[characterId];
  const patchSrc = getExpressionPatchUrl(characterId, expression);
  const mood = EXPRESSION_MOOD[expression] ?? EXPRESSION_MOOD.default;

  useEffect(() => {
    setImgError(false);
  }, [imageSrc]);

  // Preload all expression patches for the rendered character so mid-dialogue changes swap instantaneously
  useEffect(() => {
    const prefix = `../assets/images/expr/${characterId}_`;
    Object.entries(EXPR_PATCH_MODULES).forEach(([key, url]) => {
      if (key.startsWith(prefix)) {
        const preloader = new Image();
        preloader.src = url;
      }
    });
  }, [characterId]);

  const sizeClass =
    size === 'sm'
      ? 'h-[88px] w-auto aspect-[896/1200]'
      : size === 'md'
        ? 'h-[216px] w-auto aspect-[896/1200]'
        : 'h-[220px] sm:h-[315px] lg:h-[368px] w-auto aspect-[896/1200]';

  // Keep opacity-100 at all times so backgrounds never bleed through inactive/listening characters
  const activeStyles = isActive
    ? 'opacity-100 scale-100 brightness-100 drop-shadow-[0_12px_24px_rgba(15,23,42,0.45)]'
    : 'opacity-100 scale-[0.98] brightness-[0.88] drop-shadow-[0_6px_14px_rgba(15,23,42,0.28)]';

  const showImage = Boolean(imageSrc) && !imgError;

  return (
    <div
      className={`relative select-none transition-[transform,filter] duration-300 ease-out origin-bottom opacity-100 ${sizeClass} ${activeStyles} ${className}`}
    >
      {showImage ? (
        <div
          className={`relative w-full h-full opacity-100 transition-[filter] duration-300 ${mood.imgFilter}`}
        >
          <img
            src={imageSrc}
            alt={language === 'zh' ? profile.name.zh : profile.name.en}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-contain object-bottom opacity-100"
          />
          {patchSrc && (
            <img
              src={patchSrc}
              alt=""
              aria-hidden="true"
              draggable={false}
              className="absolute left-[32.366%] top-[13.75%] w-[32.366%] h-[23.333%] object-fill pointer-events-none select-none opacity-100"
            />
          )}
          <CharacterExpressionOverlay
            characterId={characterId}
            expression={expression}
          />
        </div>
      ) : (
        <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center space-y-2 rounded-2xl bg-[#FAF7F0] border border-[#1B263B]/15 opacity-100">
          <div
            className="w-14 h-14 rounded-2xl flex items-center justify-center border border-[#1B263B]/15 bg-white shadow-xs"
            style={{ color: profile.accentColor }}
          >
            {characterId === 'housing_counselor' ? (
              <Home className="w-7 h-7" />
            ) : (
              <Scale className="w-7 h-7" />
            )}
          </div>
          <div className="text-sm font-bold text-[#1B263B]">
            {language === 'zh' ? profile.name.zh : profile.name.en}
          </div>
        </div>
      )}
    </div>
  );
};
