import { CharacterProfile, BilingualText } from '../types/game';

export const CHARACTERS: Record<CharacterProfile['id'], CharacterProfile> = {
  xiao_yu: {
    id: 'xiao_yu',
    number: '01',
    name: { zh: '小宇', en: 'Xiao Yu' },
    age: { zh: '20 歲', en: '20 years old' },
    identity: {
      zh: '大二學生、學生幹部、宿舍房長',
      en: 'Sophomore, Student Leader, Dormitory Room Leader',
    },
    role: {
      zh: '陪伴者、故事主要引導角色',
      en: 'Supporter & Primary Guide',
    },
    appearance: {
      zh: '短髮、中性風格，穿著簡單俐落的帽 T、襯衫與休閒長褲，隨身攜帶筆記本與手機。平時神情沉穩，遇不公平事會變得嚴肅。',
      en: 'Short hair with a neutral style, dressed cleanly in a hoodie, collared shirt, and casual trousers, carrying a notebook and phone.',
    },
    personality: {
      zh: '責任感強、主動處理問題、善於溝通、重視朋友；有時因急切而想直接替朋友做決定。',
      en: 'Responsible, proactive, communicative, loyal to friends; can become impulsive when confronting unfairness.',
    },
    innerConflict: {
      zh: '以為只要主動出面就能替朋友解決困難，卻逐漸發現急著代為決定反而可能加重當事人的壓力。',
      en: 'Believes stepping in immediately solves everything, until realizing that taking over decisions adds pressure on the person involved.',
    },
    growthArc: {
      zh: '急於幫忙 → 學習傾聽 → 尊重自主權 → 成為成熟的陪伴者。',
      en: 'Eager to fix → Learning to listen → Respecting autonomy → Becoming a mature supporter.',
    },
    speakingStyle: {
      zh: '自然、直接、有責任感；前期較急切，後期逐漸變得溫和且有耐心。',
      en: 'Natural, direct, and conscientious; urgent early on, growing calmer and more patient.',
    },
    accentColor: '#23395B',
    surfaceTint: '#EAF0F6',
    availableExpressions: ['default', 'thinking', 'serious', 'supportive', 'sympathetic', 'worried', 'angry', 'confused', 'happy', 'sad'],
  },
  xiao_xun: {
    id: 'xiao_xun',
    number: '02',
    name: { zh: '小薰', en: 'Xiao Xun' },
    age: { zh: '19 歲', en: '19 years old' },
    identity: { zh: '大一學生', en: 'First-Year University Student' },
    role: {
      zh: '事件當事人、故事情感核心',
      en: 'Person Involved & Emotional Core',
    },
    appearance: {
      zh: '中長髮，喜歡寬鬆上衣與低調柔和配色，習慣戴耳機聽音樂獨處，初期常低頭看手機顯得緊繃。',
      en: 'Medium-long hair, comfortable loose sweater in muted tones, wears headphones around the neck; initially tense and looking down.',
    },
    personality: {
      zh: '敏感細膩、觀察力強，喜歡文學、音樂與藝術，不擅長直接表達不適，擔心造成他人困擾。',
      en: 'Sensitive, observant, loves literature, music, and art; hesitant to voice discomfort out of worry of troubling others.',
    },
    innerConflict: {
      zh: '明白群組嘲笑與宿舍排擠已讓自己承受巨大壓力，卻害怕事情鬧大後遭到更多排擠或被認為過度敏感。',
      en: 'Knows the group chat mockery and dorm exclusion hurt deeply, yet fears backlash or being dismissed as oversensitive.',
    },
    growthArc: {
      zh: '不敢表達 → 建立信任 → 了解權益 → 清楚表達自身需求。',
      en: 'Hesitant to speak → Building trust → Understanding rights → Articulating needs clearly.',
    },
    speakingStyle: {
      zh: '初期簡短猶豫，常說「沒事」、「算了」；隨著信任建立，逐步清楚表達想法與需求。',
      en: 'Brief and hesitant at first ("It’s nothing", "Forget it"); gradually articulates thoughts and needs clearly.',
    },
    accentColor: '#6D597A',
    surfaceTint: '#F2EEF5',
    availableExpressions: ['default', 'sad', 'worried', 'surprised', 'confused', 'thinking', 'supportive', 'sympathetic', 'happy', 'serious'],
  },
  safety_officer: {
    id: 'safety_officer',
    number: '03',
    name: { zh: '校安專員', en: 'Campus Safety Officer' },
    age: { zh: '約 35–40 歲', en: 'Approx. 35–40 years old' },
    identity: {
      zh: '學校校安中心行政人員',
      en: 'Campus Safety Center Staff Member',
    },
    role: {
      zh: '校安通報流程引導者',
      en: 'Campus Safety Notification Guide',
    },
    appearance: {
      zh: '穿著整潔正式但不過於嚴肅，桌上擺放通報表單、資料夾與校園安全手冊。',
      en: 'Neat smart-formal attire; desk holds notification forms, binders, and campus safety handbooks.',
    },
    personality: {
      zh: '理性、細心、有耐心，熟悉校園安全通報流程，重視資訊正確性與保密原則。',
      en: 'Rational, attentive, patient; well-versed in campus safety protocols, accuracy, and confidentiality.',
    },
    innerConflict: {
      zh: '了解學生初次接觸行政通報時容易緊張，致力用清楚實例消除學生對「通報等於馬上處分或公開」的誤解。',
      en: 'Understands students feel anxious entering administrative offices and works to clarify reporting myths with simple examples.',
    },
    growthArc: {
      zh: '以穩定且尊重的專業態度協助學生理解通報的目的與界線。',
      en: 'Provides steady, clear institutional guidance so students feel safe engaging with safety procedures.',
    },
    speakingStyle: {
      zh: '清楚、正式但不生硬，擅長用具體例子說明行政規定。',
      en: 'Clear, professional yet approachable, using concrete examples to explain procedures.',
    },
    accentColor: '#2B4C7E',
    surfaceTint: '#EDF2F7',
    availableExpressions: ['default', 'serious', 'supportive', 'sympathetic', 'thinking'],
  },
  gec_officer: {
    id: 'gec_officer',
    number: '04',
    name: { zh: '性平會承辦人', en: 'GEC Officer' },
    age: { zh: '約 30–40 歲', en: 'Approx. 30–40 years old' },
    identity: {
      zh: '性別平等教育委員會行政承辦人',
      en: 'Gender Equality Education Committee Coordinator',
    },
    role: {
      zh: '性平申請與調查程序引導者',
      en: 'Investigation & Consultation Coordinator',
    },
    appearance: {
      zh: '穿著整潔專業，辦公室展示性別平等教育宣導資料與程序流程圖。',
      en: 'Clean professional blazer; office displays gender equity materials and procedural flowcharts.',
    },
    personality: {
      zh: '專業、客觀、善於溝通，尊重當事人選擇，不輕易對尚未調查的事件下結論。',
      en: 'Objective, empathetic communicator who respects choices and avoids premature conclusions.',
    },
    innerConflict: {
      zh: '希望把複雜法規轉化為學生聽得懂的語言，確保學生明白制度不只是處理事件，更是保障權益的選項。',
      en: 'Translates complex regulations into clear language so students know their rights and procedural options.',
    },
    growthArc: {
      zh: '透過提問與資訊對等，協助學生自主評估合適的處理管道。',
      en: 'Empowers students to evaluate procedural channels through structured, neutral explanation.',
    },
    speakingStyle: {
      zh: '專業、冷靜、具引導性，常透過提問釐清需求與程序差異。',
      en: 'Calm, structured, and guiding, often using clarifying questions.',
    },
    accentColor: '#3A6B5C',
    surfaceTint: '#ECF3F0',
    availableExpressions: ['default', 'supportive', 'sympathetic', 'thinking', 'serious'],
  },
  housing_counselor: {
    id: 'housing_counselor',
    number: '05',
    name: { zh: '宿舍輔導員', en: 'Housing Counselor' },
    age: { zh: '約 40 歲', en: 'Approx. 40 years old' },
    identity: {
      zh: '學生宿舍輔導人員',
      en: 'Student Dormitory Housing Counselor',
    },
    role: {
      zh: '生活安全與保護措施協調者',
      en: 'Living Safety & Interim Measures Coordinator',
    },
    appearance: {
      zh: '穿著休閒正式、親切可靠，辦公桌上有宿舍平面圖、住宿名冊與申請資料。',
      en: 'Warm smart-casual cardigan; desk holds dormitory floor plans and coordination forms.',
    },
    personality: {
      zh: '務實、細心、具同理心，重視學生住宿安全與正常作息，協調不同需求時保持冷靜。',
      en: 'Practical, caring, attentive to daily residential safety and balanced coordination.',
    },
    innerConflict: {
      zh: '知道宿舍是學生每天生活休息的空間，希望在調查期間盡可能維護學習與居住安定，同時不強迫當事人做出不願意的變動。',
      en: 'Knows the dorm is daily sanctuary and balances practical adjustments without forcing unwanted upheaval.',
    },
    growthArc: {
      zh: '先傾聽實際生活困難，再與學生共同評估可行的保護協調方案。',
      en: 'Listens to day-to-day difficulties first before co-designing feasible interim measures.',
    },
    speakingStyle: {
      zh: '親切、務實，習慣先確認學生需求再提出可行選項。',
      en: 'Warm and pragmatic, asking what feels workable before proposing options.',
    },
    accentColor: '#7B6148',
    surfaceTint: '#F5EFE8',
    availableExpressions: ['default', 'supportive', 'sympathetic', 'thinking', 'happy'],
  },
  committee_member: {
    id: 'committee_member',
    number: '06',
    name: { zh: '調查委員', en: 'Investigation Committee Member' },
    age: { zh: '約 40–50 歲', en: 'Approx. 40–50 years old' },
    identity: {
      zh: '性平事件調查委員',
      en: 'Gender Equity Investigation Committee Member',
    },
    role: {
      zh: '調查訪談主持者',
      en: 'Investigation Interview Moderator',
    },
    appearance: {
      zh: '穿著正式沉穩，隨身攜帶資料夾與筆記本，給人公正可信賴的感覺。',
      en: 'Formal suit jacket, holding a neat binder and notepad, projecting calm impartiality.',
    },
    personality: {
      zh: '客觀、公正、謹慎，重視事實與脈絡，不預設任何一方有錯，並留心受訪者情緒壓力。',
      en: 'Impartial, careful, fact-focused without presuming guilt, attentive to emotional pacing.',
    },
    innerConflict: {
      zh: '在釐清事實與避免造成二次壓力之間取得平衡，確保雙方都能在公平、保密且受尊重的環境下陳述。',
      en: 'Balances fact-finding rigor with procedural care so every participant is heard fairly without undue distress.',
    },
    growthArc: {
      zh: '維護訪談中的陪伴規範，並引導相關學生區分意圖與實際影響。',
      en: 'Upholds interview conduct and helps participants distinguish intent from real-world impact.',
    },
    speakingStyle: {
      zh: '沉穩、客觀、清楚，提問避免預設立場或誘導。',
      en: 'Composed, neutral, and precise, avoiding leading or judgmental questions.',
    },
    accentColor: '#374151',
    surfaceTint: '#EEF0F3',
    availableExpressions: ['default', 'serious', 'thinking', 'supportive', 'sympathetic'],
  },
  student_counselor: {
    id: 'student_counselor',
    number: '07',
    name: { zh: '心理師', en: 'Student Counselor' },
    age: { zh: '約 30–40 歲', en: 'Approx. 30–40 years old' },
    identity: {
      zh: '學生諮商中心心理師',
      en: 'University Counseling Center Psychologist',
    },
    role: {
      zh: '心理支持與後續陪伴者',
      en: 'Psychological Support & Ongoing Care',
    },
    appearance: {
      zh: '穿著柔和色系針織服裝，諮商室內設有溫暖沙發、綠色植栽與柔和燈光。',
      en: 'Soft pastel knitwear in a serene room with warm lighting, plants, and comfortable seating.',
    },
    personality: {
      zh: '溫柔、耐心、善於傾聽，不急著催促學生傾訴所有細節，尊重每個人的心理步調。',
      en: 'Gentle, patient listener who respects each student’s emotional pace without rushing disclosure.',
    },
    innerConflict: {
      zh: '深知行政流程結束不代表內心困擾立即消失，陪伴學生理解諮商資源隨時都可以接住自己。',
      en: 'Recognizes that finishing administrative steps does not erase emotional strain, ensuring ongoing care.',
    },
    growthArc: {
      zh: '透過開放式提問陪伴當事人重新建立安全感與生活節奏。',
      en: 'Uses open-ended reflection to help students rebuild safety and daily rhythm.',
    },
    speakingStyle: {
      zh: '溫和、支持性強，常使用開放式問題保留表達空間。',
      en: 'Warm, affirming, and open-ended, leaving comfortable space to share.',
    },
    accentColor: '#4A7C59',
    surfaceTint: '#EDF4EF',
    availableExpressions: ['default', 'supportive', 'sympathetic', 'happy', 'thinking'],
  },
  other_student: {
    id: 'other_student',
    number: '08',
    name: { zh: '事件相關同學', en: 'Other Student Involved' },
    age: { zh: '約 19–20 歲', en: 'Approx. 19–20 years old' },
    identity: {
      zh: '同系／同住宿生活圈學生',
      en: 'Fellow Student Involved in the Incident',
    },
    role: {
      zh: '事件相關人物、行為反思角色',
      en: 'Incident Participant & Behavioral Reflection Role',
    },
    appearance: {
      zh: '一般大學生日常休閒穿著，自然平實，不使用刻意對立的反派造型。',
      en: 'Everyday casual university sweatshirt and jeans, natural appearance with no villainous caricature.',
    },
    personality: {
      zh: '起初以為群組留言只是普通玩笑，面對正式程序時出現防衛反應，後期有機會逐步反思言行影響。',
      en: 'Initially views chat remarks as harmless jokes and reacts defensively, later beginning to reflect on real impact.',
    },
    innerConflict: {
      zh: '覺得自己「沒有惡意」，因此不理解為何會進入正式程序；逐步面對「無心之言仍可能造成傷害」的事實。',
      en: 'Struggles with believing "I meant no harm" while learning that intent does not erase real impact.',
    },
    growthArc: {
      zh: '缺乏意識 → 面對行為影響 → 接受教育 → 反思及承擔責任。',
      en: 'Lack of awareness → Confronting impact → Engaging in education → Reflecting & taking responsibility.',
    },
    speakingStyle: {
      zh: '前期帶有防衛感（「我只是開玩笑」），後期在引導下開始思考界線與尊重。',
      en: 'Defensive early ("I was just joking"), gradually shifting toward reflection on boundaries.',
    },
    accentColor: '#64748B',
    surfaceTint: '#F1F5F9',
    availableExpressions: ['default', 'surprised', 'angry', 'confused', 'serious', 'thinking', 'sad'],
  },
};

export const CHARACTER_ORDER: CharacterProfile['id'][] = [
  'xiao_yu',
  'xiao_xun',
  'safety_officer',
  'gec_officer',
  'housing_counselor',
  'committee_member',
  'student_counselor',
  'other_student',
];

export interface RelationshipItem {
  pair: BilingualText;
  description: BilingualText;
}

export const CHARACTER_RELATIONSHIPS: RelationshipItem[] = [
  {
    pair: { zh: '小宇 ↔ 小薰', en: 'Xiao Yu ↔ Xiao Xun' },
    description: {
      zh: '室友兼朋友，故事核心陪伴關係',
      en: 'Roommates and friends; core supportive companion relationship',
    },
  },
  {
    pair: { zh: '小宇 ↔ 校安專員', en: 'Xiao Yu ↔ Campus Safety Officer' },
    description: {
      zh: '學生與校園安全行政窗口',
      en: 'Student and campus safety notification staff',
    },
  },
  {
    pair: { zh: '小薰 ↔ 性平會承辦人', en: 'Xiao Xun ↔ GEC Officer' },
    description: {
      zh: '當事人與性平制度諮詢窗口',
      en: 'Person involved and institutional consultation coordinator',
    },
  },
  {
    pair: { zh: '小宇、小薰 ↔ 宿舍輔導員', en: 'Xiao Yu & Xiao Xun ↔ Housing Counselor' },
    description: {
      zh: '住宿安全協調與生活支持',
      en: 'Dormitory living coordination and practical support',
    },
  },
  {
    pair: { zh: '小薰 ↔ 調查委員', en: 'Xiao Xun ↔ Investigation Committee Member' },
    description: {
      zh: '公平、尊重與保密的調查訪談關係',
      en: 'Fair, respectful, and confidential interview relationship',
    },
  },
  {
    pair: { zh: '小薰 ↔ 心理師', en: 'Xiao Xun ↔ Student Counselor' },
    description: {
      zh: '持續性的心理支持與生活復原陪伴',
      en: 'Ongoing emotional support and recovery care',
    },
  },
  {
    pair: { zh: '小薰 ↔ 事件相關同學', en: 'Xiao Xun ↔ Other Student Involved' },
    description: {
      zh: '同一生活圈中的事件相關雙方',
      en: 'Both students involved within the same campus community',
    },
  },
  {
    pair: { zh: '事件相關同學 ↔ 調查委員', en: 'Other Student Involved ↔ Investigation Committee' },
    description: {
      zh: '釐清程序原則、行為影響與責任',
      en: 'Procedural clarification, impact awareness, and accountability',
    },
  },
];
