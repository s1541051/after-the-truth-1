import React, { useState } from 'react';
import { BackgroundId } from '../types/game';

export type ExtendedBackgroundId = BackgroundId | 'campus_courtyard';

interface SceneBackdropProps {
  background: ExtendedBackgroundId;
  altText: string;
  className?: string;
}

const NCUE_MAIN_GATE = '/src/assets/images/ncue_gate_anime_fixed_1796635630662.jpg';
const NCUE_PALM_AVE_BAISHA = '/src/assets/images/ncue_palm_baisha_anime_1796635486662.jpg';
const NCUE_LIBRARY_LAWN = '/src/assets/images/ncue_library_lawn_anime_1796635487526.jpg';
const NCUE_HALL_PLAZA = '/src/assets/images/ncue_hall_plaza_anime_1796635488667.jpg';

const BACKGROUND_IMAGE_MAP: Record<
  ExtendedBackgroundId,
  { src: string; tintOverlay: string; gradient: string }
> = {
  campus_courtyard: {
    src: NCUE_PALM_AVE_BAISHA,
    tintOverlay: 'bg-gradient-to-t from-[#1B263B]/65 via-[#1B263B]/10 to-transparent',
    gradient: 'from-[#23395B] via-[#5C7A67] to-[#EFE5D1]',
  },
  dormitory_room: {
    src: '/src/assets/images/ncue_dorm_anime_1796636322293.jpg',
    tintOverlay: 'bg-gradient-to-b from-[#1B263B]/15 via-transparent to-[#1B263B]/60',
    gradient: 'from-[#222B45] via-[#3B3355] to-[#7A6151]',
  },
  campus_safety: {
    src: NCUE_MAIN_GATE,
    tintOverlay: 'bg-gradient-to-b from-[#1B263B]/10 via-transparent to-[#1B263B]/55',
    gradient: 'from-[#23395B] via-[#4A6B8C] to-[#DED6C6]',
  },
  gec_office: {
    src: NCUE_PALM_AVE_BAISHA,
    tintOverlay: 'bg-gradient-to-b from-[#3A6B5C]/5 via-transparent to-[#1B263B]/55',
    gradient: 'from-[#3A6B5C] via-[#92B4A7] to-[#EDE6D8]',
  },
  consultation_room: {
    src: NCUE_LIBRARY_LAWN,
    tintOverlay: 'bg-gradient-to-b from-[#6B8F71]/5 via-transparent to-[#1B263B]/55',
    gradient: 'from-[#4B6B5F] via-[#9EB7A8] to-[#EFE9DD]',
  },
  student_affairs: {
    src: NCUE_HALL_PLAZA,
    tintOverlay: 'bg-gradient-to-b from-[#23395B]/10 via-transparent to-[#1B263B]/55',
    gradient: 'from-[#324A6D] via-[#8499B1] to-[#ECE5D8]',
  },
  housing_office: {
    src: NCUE_HALL_PLAZA,
    tintOverlay: 'bg-gradient-to-b from-[#7B6148]/5 via-transparent to-[#1B263B]/55',
    gradient: 'from-[#6D594A] via-[#A9927D] to-[#EFE8DA]',
  },
  interview_room: {
    src: NCUE_MAIN_GATE,
    tintOverlay: 'bg-gradient-to-b from-[#6D597A]/10 via-transparent to-[#1B263B]/60',
    gradient: 'from-[#4E4B66] via-[#8D89A6] to-[#E6E1DB]',
  },
  counseling_center: {
    src: NCUE_LIBRARY_LAWN,
    tintOverlay: 'bg-gradient-to-b from-[#F5E6C8]/10 via-transparent to-[#1B263B]/50',
    gradient: 'from-[#4A7C59] via-[#95B89E] to-[#F3EFE6]',
  },
};

export const SceneBackdrop: React.FC<SceneBackdropProps> = ({
  background,
  altText,
  className = '',
}) => {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const config = BACKGROUND_IMAGE_MAP[background] ?? BACKGROUND_IMAGE_MAP.dormitory_room;
  const imgFailed = failedSrc === config.src;

  return (
    <div className={`relative w-full h-full overflow-hidden bg-gradient-to-br ${config.gradient} ${className}`}>
      {!imgFailed ? (
        <img
          key={config.src}
          src={config.src}
          alt={altText}
          referrerPolicy="no-referrer"
          onError={() => setFailedSrc(config.src)}
          className="w-full h-full object-cover object-center transition-opacity duration-500"
        />
      ) : (
        <svg
          className="w-full h-full opacity-25"
          viewBox="0 0 1200 675"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <rect x="80" y="90" width="420" height="360" rx="8" fill="none" stroke="white" strokeWidth="3" />
          <line x1="290" y1="90" x2="290" y2="450" stroke="white" strokeWidth="2" />
          <line x1="80" y1="270" x2="500" y2="270" stroke="white" strokeWidth="2" />
          <rect x="640" y="340" width="460" height="220" rx="8" fill="white" fillOpacity="0.16" />
          <circle cx="960" cy="210" r="70" fill="white" fillOpacity="0.12" />
        </svg>
      )}
      <div className={`absolute inset-0 pointer-events-none ${config.tintOverlay}`} />
    </div>
  );
};
