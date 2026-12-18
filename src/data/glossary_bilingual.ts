import {
  CampusLocation,
  TimelineNode,
  StatutoryDeadline,
  GlossaryEntry,
  EndingData,
  BilingualText,
} from '../types/game';

export const GLOSSARY: GlossaryEntry[] = [
  {
    zh: '性別平等教育委員會',
    en: 'Gender Equality Education Committee',
    explanation: {
      zh: '學校依法設置之專責委員會，負責推動性別平等教育並依法處理校園性別事件之申請、調查與審議。',
      en: 'A dedicated university committee responsible for gender equality education and handling campus gender incident procedures.',
    },
  },
  {
    zh: '校安通報',
    en: 'Campus Safety Notification',
    explanation: {
      zh: '具法定通報義務之人員在知悉疑似事件時啟動的校園安全通報機制，不等同於正式提出性平調查申請。',
      en: 'An internal campus safety reporting mechanism triggered by mandated personnel; separate from a formal investigation application.',
    },
  },
  {
    zh: '申請調查',
    en: 'Application for Investigation',
    explanation: {
      zh: '由被害人或法定代理人等具適格身分者向學校提出，啟動正式性別事件調查程序之管道。',
      en: 'A formal request initiated by the person involved (or legal representative) to launch a gender equity investigation.',
    },
  },
  {
    zh: '檢舉',
    en: 'Reporting',
    explanation: {
      zh: '由非被害人之第三人或知悉者向學校舉發疑似校園性別事件之管道，適用程序與權利視身分與法規而定。',
      en: 'A report submitted by someone other than the directly affected person; applicable procedures and rights depend on role and law.',
    },
  },
  {
    zh: '保護措施',
    en: 'Protective Measures',
    explanation: {
      zh: '處理或調查期間，為維護當事人受教權、生活安全與心理安定所評估提供之彈性協調安排。',
      en: 'Flexible interim arrangements considered during proceedings to protect a student’s education rights and personal safety.',
    },
  },
  {
    zh: '證據保全',
    en: 'Evidence Preservation',
    explanation: {
      zh: '妥善保存原始對話截圖（含時間、對象與完整上下文）、備份原始檔及相關紀錄，不經竄改或外傳。',
      en: 'Preserving unaltered original records, full chat screenshots with timestamps and context, and backups without unauthorized sharing.',
    },
  },
  {
    zh: '旁觀者介入',
    en: 'Bystander Intervention',
    explanation: {
      zh: '當目睹或聽聞不當對待時，在尊重當事人意願與安全的前提下，給予陪伴、傾聽並協助連結資源。',
      en: 'Stepping in safely and respectfully when witnessing harm—listening, supporting autonomy, and connecting to resources.',
    },
  },
  {
    zh: '當事人',
    en: 'Person Involved',
    explanation: {
      zh: '事件中直接相關之個人；使用中性詞彙有助於維持客觀尊重，避免未經調查即貼上標籤。',
      en: 'Individuals directly involved in an incident; neutral terminology supports fairness and avoids premature labeling.',
    },
  },
  {
    zh: '調查訪談',
    en: 'Investigation Interview',
    explanation: {
      zh: '由調查小組成員分別與相關人員進行的客觀訪談程序，重視事實釐清、保密與受訪者權益。',
      en: 'Structured, confidential interviews conducted by the investigation committee to clarify facts fairly and respectfully.',
    },
  },
  {
    zh: '心理支持',
    en: 'Psychological Support',
    explanation: {
      zh: '由學校諮商中心等專業資源提供之持續心理關懷，不限於嚴重危機，也不會隨行政結案而中斷。',
      en: 'Ongoing professional emotional support from the counseling center—available throughout and beyond administrative procedures.',
    },
  },
];

export const CAMPUS_LOCATIONS: CampusLocation[] = [
  {
    id: 'dormitory_room',
    name: { zh: '學生宿舍區', en: 'Student Dormitory Zone' },
    unitTag: { zh: '生活起居空間', en: 'Residential Halls' },
    purpose: {
      zh: '察覺同伴異狀、建立信任與進行初步同理傾聽的起點。',
      en: 'Where Xiao Yu notices Xiao Xun’s distress and offers calm, empathetic listening.',
    },
    duties: [
      { zh: '提供安全私密的同伴對話空間', en: 'Private space for supportive peer conversation' },
      { zh: '連結宿舍生促會幹部、樓長與夜間輔導員', en: 'Connects residents with dorm leaders and night counselors' },
    ],
    relatedSceneIds: ['scene_1_1'],
    mapCoords: { x: 73, y: 74 },
    locationNote: {
      zh: '已確認位置：進德校區東南部宿舍區，包含第三宿舍（審問樓／女舍）、第五宿舍（定靜樓／男女混舍）、第六宿舍（慎思樓／女舍）、第七宿舍（明辨樓／新生女舍）、第八宿舍（篤行樓／新生男舍）。',
      en: 'Verified location: SE Jinde Campus Dorm Zone — Dorm 3 (Shenwen), Dorm 5 (Dingjing), Dorm 6 (Shensi), Dorm 7 (Mingbian), Dorm 8 (Duxing).',
    },
  },
  {
    id: 'campus_safety',
    name: { zh: '校安中心（白沙大樓東側 1F）', en: 'Campus Safety Center (Baisha East 1F)' },
    unitTag: { zh: '24小時安全窗口', en: 'Safety Notification Hub' },
    purpose: {
      zh: '協助啟動校園安全通報機制、記錄客觀事實並轉介校內權責單位。',
      en: 'Activates campus safety reporting, logs objective facts, and refers to appropriate offices.',
    },
    duties: [
      { zh: '受理校安事件通報並依規進行分流', en: 'Processes campus safety notifications and routing' },
      { zh: '提供 24 小時緊急校園安全聯繫與值勤支援', en: 'Provides 24-hour emergency campus safety assistance' },
    ],
    relatedSceneIds: ['scene_1_2'],
    mapCoords: { x: 52, y: 34 },
    locationNote: {
      zh: '已確認位置：白沙大樓東側 1 樓（學務處學生安全組內）。24 小時校安專線：0933-415409｜值勤室：04-7232154。',
      en: 'Verified location: Baisha Building East Wing 1F (Student Safety Division, Student Affairs). 24h Hotline: 0933-415409.',
    },
  },
  {
    id: 'gec_office',
    name: { zh: '性平會辦公室（白沙大樓 2F）', en: 'GEC Office (Baisha 2F)' },
    unitTag: { zh: '專責制度窗口', en: 'Gender Equality Committee' },
    purpose: {
      zh: '說明「申請調查」與「檢舉」之程序差異、資格與法定權益。',
      en: 'Explains differences between Investigation Application and Reporting, eligibility, and rights.',
    },
    duties: [
      { zh: '提供性平程序與權益諮詢', en: 'Provides procedural and rights consultation' },
      { zh: '受理案件並協助送交性平會審查', en: 'Receives cases for formal GEC review' },
    ],
    relatedSceneIds: ['scene_2_1'],
    mapCoords: { x: 46, y: 28 },
    locationNote: {
      zh: '已確認位置：白沙大樓 2 樓（副校長室斜對面）。專線：04-7211070 或 04-7232105 分機 1040｜信箱：gender@gm.ncue.edu.tw。',
      en: 'Verified location: Baisha Building 2F (diagonally across from the Vice President’s Office). Tel: 04-7211070 / ext. 1040.',
    },
  },
  {
    id: 'consultation_room',
    name: { zh: '性平會諮詢空間（白沙大樓 2F 窗口）', en: 'GEC Consultation Space (Baisha 2F)' },
    unitTag: { zh: '私密諮詢空間', en: 'Private Consultation' },
    purpose: {
      zh: '指導如何完整保全對話截圖、原始檔案與事件脈絡紀錄。',
      en: 'Guides proper evidence preservation including complete chat screenshots, backups, and context logs.',
    },
    duties: [
      { zh: '提供隱私且不被打擾的資料整理指引', en: 'Offers private guidance on organizing supporting records' },
      { zh: '提醒保密原則與資料安全注意事項', en: 'Reinforces confidentiality and non-disclosure practices' },
    ],
    relatedSceneIds: ['scene_2_2'],
    mapCoords: { x: 52, y: 28 },
    locationNote: {
      zh: '窗口已確認：請洽白沙大樓 2 樓性別平等教育委員會辦公室預約或聯繫安排保密諮詢空間。',
      en: 'Verified contact point: Arranged confidentially through the GEC Office on Baisha Building 2F.',
    },
  },
  {
    id: 'student_affairs',
    name: { zh: '學務處（白沙大樓東側 1F）', en: 'Student Affairs Office (Baisha East 1F)' },
    unitTag: { zh: '學生權益協調', en: 'Student Affairs' },
    purpose: {
      zh: '協調跨單位學生學習權、課堂分組與校園接觸安全安排。',
      en: 'Coordinates cross-unit academic arrangements, class adjustments, and campus safety measures.',
    },
    duties: [
      { zh: '協同評估課業彈性與請假安排', en: 'Coordinates academic and attendance flexibility' },
      { zh: '跨單位連結宿舍輔導與諮商資源', en: 'Connects housing and counseling support services' },
    ],
    relatedSceneIds: ['scene_3_1'],
    mapCoords: { x: 46, y: 34 },
    locationNote: {
      zh: '已確認位置：白沙大樓東側 1 樓（整合學生安全組／校安中心與住宿服務組等學生支持單位）。',
      en: 'Verified location: Baisha Building East Wing 1F (houses Student Safety & Housing Services).',
    },
  },
  {
    id: 'housing_office',
    name: { zh: '住宿服務組／宿舍輔導員', en: 'Housing Services / Dorm Counselor' },
    unitTag: { zh: '住宿生活協調', en: 'Residential Support' },
    purpose: {
      zh: '依據當事人實際需求，共同評估床位彈性調整與住宿安全措施。',
      en: 'Assesses dorm relocation options and daily residential safety based on the student’s actual needs.',
    },
    duties: [
      { zh: '評估住宿空間與樓層調整可行性', en: 'Evaluates room or floor relocation feasibility' },
      { zh: '提供夜間宿舍輔導員（20:00–08:00）及現場協助', en: 'Provides night dorm counselor support (20:00–08:00) and residential care' },
    ],
    relatedSceneIds: ['scene_3_1'],
    mapCoords: { x: 87, y: 71 },
    locationNote: {
      zh: '已確認位置：行政窗口為「白沙大樓東側 1 樓」學務處住宿服務組（分機 5731–5735）；夜間宿舍輔導員與現場值勤則設於宿舍區各棟。',
      en: 'Verified location: Admin office at Baisha East 1F Housing Services (ext. 5731–5735); night dorm counselors operate in the Dorm Zone.',
    },
  },
  {
    id: 'interview_room',
    name: { zh: '調查訪談空間（保密排定）', en: 'Investigation Interview Room (Confidential)' },
    unitTag: { zh: '公平訪談空間', en: 'Interview Space' },
    purpose: {
      zh: '進行客觀調查訪談，實踐陪伴者分寸，並引導事件相關同學反思影響與責任。',
      en: 'Hosts impartial interviews, models proper companion conduct, and fosters impact reflection.',
    },
    duties: [
      { zh: '提供獨立保密的陳述環境', en: 'Provides a private, confidential interview setting' },
      { zh: '確保當事人與關係人皆獲公平對待', en: 'Ensures fair, non-judgmental questioning for all parties' },
    ],
    relatedSceneIds: ['scene_3_2'],
    mapCoords: { x: 49, y: 38 },
    locationNote: {
      zh: '保密實務說明：調查訪談不設單一公開固定教室，由白沙大樓 2 樓性平會依保密與迴避原則個案排定獨立空間，實際地點以書面訪談通知書為準。',
      en: 'Confidential practice: No single public room is fixed; GEC (Baisha 2F) assigns a private room per case on official interview notices.',
    },
  },
  {
    id: 'counseling_center',
    name: { zh: '學生諮商中心（綜合中心 2F）', en: 'Counseling Center (Complex Bldg 2F)' },
    unitTag: { zh: '心理關懷資源', en: 'Counseling & Care' },
    purpose: {
      zh: '提供長期、溫和的心理陪伴，協助學生重建安全感與日常步調。',
      en: 'Offers gentle, ongoing psychological care to help students rebuild safety and daily rhythm.',
    },
    duties: [
      { zh: '提供個別諮商與情緒支持', en: 'Provides individual counseling and emotional care' },
      { zh: '持續追蹤與轉介適當支持團體', en: 'Supports ongoing recovery beyond administrative closure' },
    ],
    relatedSceneIds: ['scene_4_1', 'scene_4_2'],
    mapCoords: { x: 76, y: 8 },
    locationNote: {
      zh: '已確認位置：進德校區東北角「綜合中心」2 樓（學生心理輔導與諮商中心；3 樓為社區心理諮商及潛能發展中心）。',
      en: 'Verified location: 2F of the Comprehensive Center (NE corner of Jinde Campus; 3F houses Community Counseling).',
    },
  },
];

export const TIMELINE_NODES: TimelineNode[] = [
  {
    id: 'node_1',
    order: 1,
    title: { zh: '宿舍察覺事件', en: 'Dormitory Awareness' },
    purpose: {
      zh: '看見室友情緒異常，建立安全且不批判的對話起點。',
      en: 'Notice distress and open a safe, non-judgmental conversation.',
    },
    roles: { zh: '小宇、小薰', en: 'Xiao Yu, Xiao Xun' },
    playerTasks: {
      zh: '選擇同理傾聽，避免擅自公開或替當事人做決定。',
      en: 'Choose empathetic listening without disclosing info or taking over decisions.',
    },
    rights: {
      zh: '保有隱私權與是否尋求協助的自主決定權。',
      en: 'Right to privacy and autonomy over whether and how to seek help.',
    },
    notes: {
      zh: '陪伴不是替對方解決問題，而是讓對方知道自己不孤單。',
      en: 'Support means standing beside someone, not deciding for them.',
    },
    relatedSceneId: 'scene_1_1',
  },
  {
    id: 'node_2',
    order: 2,
    title: { zh: '校安通報', en: 'Campus Safety Notification' },
    purpose: {
      zh: '由具通報責任人員啟動校園安全通報，確保學校及時知悉並啟動關懷。',
      en: 'Activate campus safety mechanisms via mandated personnel and log objective facts.',
    },
    roles: { zh: '小宇、小薰、校安專員', en: 'Xiao Yu, Xiao Xun, Campus Safety Officer' },
    playerTasks: {
      zh: '練習填寫客觀、中立且可核對的事實陳述。',
      en: 'Practice writing objective, verifiable statements without speculation.',
    },
    rights: {
      zh: '通報資料應受保密，且校安通報不等於強制提出性平申請調查。',
      en: 'Reports are confidential and do not automatically force a formal investigation.',
    },
    notes: {
      zh: '法定通報時限主要規範具通報義務之學校人員，並非所有學生皆有相同法定義務。',
      en: 'Statutory deadlines apply primarily to legally mandated school staff, not all students.',
    },
    relatedSceneId: 'scene_1_2',
  },
  {
    id: 'node_3',
    order: 3,
    title: { zh: '性平會諮詢', en: 'GEC Consultation' },
    purpose: {
      zh: '了解性平會之正式機制、不同管道差異及當事人可掌握的選擇權。',
      en: 'Learn GEC mechanisms, procedural options, and available protections.',
    },
    roles: { zh: '小宇、小薰、性平會承辦人', en: 'Xiao Yu, Xiao Xun, GEC Officer' },
    playerTasks: {
      zh: '比較申請調查與檢舉之差異，協助小薰評估需求。',
      en: 'Compare Investigation Application and Reporting to support informed choice.',
    },
    rights: {
      zh: '當事人有權充分了解程序資訊後，再自行決定是否申請調查。',
      en: 'Right to full procedural clarity before choosing whether to apply.',
    },
    notes: {
      zh: '不同身分提出之程序與後續參與權利各有規定，不可一概而論。',
      en: 'Procedural rights vary by filer role and applicable regulations.',
    },
    relatedSceneId: 'scene_2_1',
  },
  {
    id: 'node_4',
    order: 4,
    title: { zh: '申請調查／檢舉', en: 'Application / Reporting' },
    purpose: {
      zh: '依當事人意願或法定檢舉程序，決定案件正式進入審查之方式。',
      en: 'Determine formal case initiation path aligned with eligibility and intent.',
    },
    roles: { zh: '小薰、性平會承辦人', en: 'Xiao Xun, GEC Officer' },
    playerTasks: {
      zh: '確認提出身分、書面審查要件及對應權利。',
      en: 'Review applicant role, intake criteria, and corresponding procedural rights.',
    },
    rights: {
      zh: '無論選擇諮詢或正式申請，皆應獲得尊重且不得因此受不利對待。',
      en: 'Protected against retaliation regardless of whether one files formally.',
    },
    notes: {
      zh: '是否提出正式申請調查並非衡量當事人是否勇敢的標準。',
      en: 'Filing formally is never a measure of personal courage or morality.',
    },
    relatedSceneId: 'scene_2_1',
  },
  {
    id: 'node_5',
    order: 5,
    title: { zh: '證據保全', en: 'Evidence Preservation' },
    purpose: {
      zh: '完整保存群組對話與事件紀錄，避免重要脈絡在緊張或刪除中遺失。',
      en: 'Preserve complete chat context, timestamps, and records without alteration.',
    },
    roles: { zh: '小宇、小薰、性平會承辦人', en: 'Xiao Yu, Xiao Xun, GEC Officer' },
    playerTasks: {
      zh: '完成證據保全檢查演練，辨識正確與錯誤保存方式。',
      en: 'Complete evidence preservation lab identifying proper vs improper practices.',
    },
    rights: {
      zh: '保有完整原始資料以供客觀釐清事實的權利。',
      en: 'Right to submit complete, authentic context during review.',
    },
    notes: {
      zh: '切勿自行修圖剪輯對話，也不可將私人截圖散布至網路或群組。',
      en: 'Never alter screenshots or share private messages publicly.',
    },
    relatedSceneId: 'scene_2_2',
  },
  {
    id: 'node_6',
    order: 6,
    title: { zh: '保護措施', en: 'Protective Measures' },
    purpose: {
      zh: '在調查期間協調宿舍、課業與接觸空間安排，減少日常焦慮與二次壓力。',
      en: 'Coordinate interim housing, academic, and safety adjustments to protect daily learning.',
    },
    roles: { zh: '小宇、小薰、宿舍輔導員', en: 'Xiao Yu, Xiao Xun, Housing Counselor' },
    playerTasks: {
      zh: '依當事人實際意願勾選評估項目，亦可尊重當事人暫不申請特定項目。',
      en: 'Select desired interim measures for assessment, respecting optional deferral.',
    },
    rights: {
      zh: '受教權、居住安全與表達實際需求的權利。',
      en: 'Right to continued education, living safety, and expressing practical needs.',
    },
    notes: {
      zh: '保護措施須經學校評估協調，並非所有申請自動核准，也不應把負擔全推給當事人。',
      en: 'Measures are assessed case-by-case rather than auto-approved or forced on the student.',
    },
    relatedSceneId: 'scene_3_1',
  },
  {
    id: 'node_7',
    order: 7,
    title: { zh: '調查訪談', en: 'Investigation Interview' },
    purpose: {
      zh: '由調查委員客觀釐清事實，並讓相關同學面對言行影響與保密原則。',
      en: 'Conduct impartial fact-finding interviews and reflect on behavioral impact.',
    },
    roles: {
      zh: '小宇、小薰、調查委員、事件相關同學',
      en: 'Xiao Yu, Xiao Xun, Committee Member, Other Student Involved',
    },
    playerTasks: {
      zh: '遵守陪伴者分寸，安靜給予支持而不代答或評論。',
      en: 'Practice supportive companion conduct without speaking over the interviewee.',
    },
    rights: {
      zh: '受訪時依自身步調陳述、要求休息及受到程序保密保護的權利。',
      en: 'Right to speak at one’s own pace, take breaks, and receive confidentiality.',
    },
    notes: {
      zh: '在調查完成與正式認定前，不得先行認定任何一方已構成違規或有責任。',
      en: 'No formal finding of responsibility may be declared before the investigation concludes.',
    },
    relatedSceneId: 'scene_3_2',
  },
  {
    id: 'node_8',
    order: 8,
    title: { zh: '心理支持', en: 'Psychological Support' },
    purpose: {
      zh: '提供長期且溫和的心理關懷，協助當事人恢復生活安全感。',
      en: 'Provide ongoing counseling support to restore emotional safety and rhythm.',
    },
    roles: { zh: '小宇、小薰、心理師', en: 'Xiao Yu, Xiao Xun, Student Counselor' },
    playerTasks: {
      zh: '陪同進行諮商中心對話與開放式需求探索。',
      en: 'Participate in counseling dialogue and open-ended support reflection.',
    },
    rights: {
      zh: '隨時使用校內諮商與支持資源，不須等到嚴重危機才求助。',
      en: 'Right to seek counseling anytime—support is not reserved only for crises.',
    },
    notes: {
      zh: '心理支持是可持續的陪伴資源，不因行政流程完成而停止。',
      en: 'Emotional care continues independently of administrative timelines.',
    },
    relatedSceneId: 'scene_4_1',
  },
  {
    id: 'node_9',
    order: 9,
    title: { zh: '流程回顧', en: 'Process Review' },
    purpose: {
      zh: '統整三維學習成果、角色成長與個人反思，鞏固陪伴者核心理念。',
      en: 'Review three-dimensional progress, character growth, and personal reflections.',
    },
    roles: { zh: '全體主要角色', en: 'All Main Characters' },
    playerTasks: {
      zh: '檢視總結控制台、結局回饋並完成反思提問（可選填）。',
      en: 'Review final dashboard, unlocked knowledge cards, and optional reflection prompts.',
    },
    rights: {
      zh: '學習結果僅為教育模擬參考，不代表對真實事件的法律判斷。',
      en: 'Educational scores reflect learning progress only, never legal judgments.',
    },
    notes: {
      zh: '真正的幫助，不是替別人決定，而是讓對方知道自己並不孤單。',
      en: 'True help is never deciding for someone—it is making sure they are not alone.',
    },
    relatedSceneId: 'scene_4_2',
  },
];

export const STATUTORY_TIMELINES: StatutoryDeadline[] = [
  {
    id: 'dl_24h',
    period: { zh: '24 小時內（企劃參考）', en: 'Within 24 Hours (Reference)' },
    title: { zh: '校安事件通報', en: 'Campus Safety Notification' },
    appliesTo: {
      zh: '適用對象：依《性別平等教育法》負有通報責任之學校校長、教師、職員或工友等人員，並非一般同學皆負相同法定通報義務。',
      en: 'Applies to legally mandated school personnel (principals, faculty, staff) upon learning of a suspected incident—not all students share this statutory duty.',
    },
    clarification: {
      zh: '法規期限待核實，請以現行《性別平等教育法》、相關子法及學校正式公告為準。',
      en: 'Statutory deadline subject to verification; please refer to current laws and official university announcements.',
    },
  },
  {
    id: 'dl_20d',
    period: { zh: '20 日內（企劃參考）', en: 'Within 20 Days (Reference)' },
    title: { zh: '性平會收件審查與受理通知', en: 'GEC Intake Review & Written Notice' },
    appliesTo: {
      zh: '適用情境：學校收受申請調查或檢舉後，由性平會或權責單位進行形式審查並以書面通知是否受理。',
      en: 'Applies after receipt of an application or report for intake review and written notice of acceptance.',
    },
    clarification: {
      zh: '法規期限待核實，請以現行《性別平等教育法》及校園性別事件防治準則最新條文為準。',
      en: 'Statutory deadline subject to verification; please refer to current regulations and guidelines.',
    },
  },
  {
    id: 'dl_2m',
    period: { zh: '2 個月內（得延長 1 個月，參考）', en: 'Within 2 Months (+1 Month Ext., Reference)' },
    title: { zh: '調查小組完成調查報告', en: 'Investigation Report Completion' },
    appliesTo: {
      zh: '適用情境：受理案件後組成調查小組進行訪談與事實認定；案情複雜必要時得依法延長處理期間。',
      en: 'Applies to investigation committee fact-finding and report completion, extendable under statutory conditions.',
    },
    clarification: {
      zh: '法規期限待核實，實際作業期程依個案複雜度、現行法規及學校公告為準。',
      en: 'Statutory deadline subject to verification; actual duration depends on case complexity and current rules.',
    },
  },
  {
    id: 'dl_30d',
    period: { zh: '30 日內（企劃參考）', en: 'Within 30 Days (Reference)' },
    title: { zh: '不服處理結果提出申復救濟', en: 'Appeal / Reconsideration Request' },
    appliesTo: {
      zh: '適用情境：申請人、檢舉人或行為人於收受處理結果通知後，如對結果有異議之救濟途徑（視法定資格與要件而定）。',
      en: 'Applies after receiving written disposition notice if an eligible party seeks formal reconsideration.',
    },
    clarification: {
      zh: '法規期限待核實，申復資格、起算日及程序請以現行法規與學校正式通知書記載為準。',
      en: 'Statutory deadline subject to verification; eligibility and filing rules follow current law and formal notices.',
    },
  },
];

export const ENDINGS: Record<EndingData['id'], EndingData> = {
  A: {
    id: 'A',
    codeName: 'Mature Supportive Companion',
    title: {
      zh: '結局 A｜成熟的陪伴者（Mature Supportive Companion）',
      en: 'Ending A | Mature Supportive Companion',
    },
    subtitle: {
      zh: '尊重自主權、嚴守保密、掌握程序並提供穩定陪伴',
      en: 'Honoring Autonomy, Confidentiality, Procedural Clarity & Steady Companionship',
    },
    summary: {
      zh: '小宇學會如何在尊重小薰選擇的前提下提供支持，不再急著替她出頭或做決定；小薰也逐漸了解自己的權益與保護資源，在安全與被理解的步調中面對接下來的校園生活。',
      en: 'Xiao Yu learned to stand beside Xiao Xun while respecting her choices rather than rushing to take over. Xiao Xun gained clear knowledge of her rights and protective resources, stepping forward at a safe, self-paced rhythm.',
    },
    storyParagraphs: [
      {
        zh: '幾天後的午後，白沙大樓前的椰林大道灑滿溫暖陽光。小宇和小薰並肩走在校園步道上，不再像起初那晚一樣急著替彼此扛下所有焦慮，而是能平靜地討論接下來的生活安排。',
        en: 'Days later, warm afternoon sunlight stretches along Palm Avenue in front of Baisha Building. Xiao Yu and Xiao Xun walk side by side—no longer weighed down by rushed panic, able to talk calmly about their next steps.',
      },
      {
        zh: '從宿舍夜裡的傾聽、校安通報的事實紀錄、性平會的權益諮詢、證據保全到保護措施評估與訪談陪伴，你每一步都兼顧了程序準確度與當事人自主權——既不強迫對方必須立刻提出正式申請，也沒有因暫緩特定措施而讓支持打折。',
        en: 'From late-night listening in the dorm, objective safety logging, GEC channel clarity, and evidence preservation to tailored protective measures and respectful interview companionship, every step honored both procedural rigor and autonomy—never forcing formal filing or penalizing deferred adjustments.',
      },
    ],
    takeaway: {
      zh: '真正的幫助，不是替別人決定，而是讓對方知道自己並不孤單，也有權利照自己的步調為自己發聲。',
      en: 'True help is never deciding for someone—it is letting them know they are not alone and have every right to speak at their own pace.',
    },
    qualificationCriteria: {
      zh: '達成條件：程序合規性 ≥ 80、當事人權益保障 ≥ 80、流程推進進度 ≥ 60，且於關鍵決策中實踐尊重自主、保密、適當陪伴與程序理解。',
      en: 'Unlocked by achieving Procedural ≥ 80, Rights ≥ 80, Progress ≥ 60, and honoring autonomy, confidentiality, companion conduct, and procedural clarity.',
    },
    illustrationAlt: {
      zh: '夕陽下小宇與小薰並肩走在白沙大樓前椰林大道上的溫暖結局插畫',
      en: 'Warm anime illustration of Xiao Yu and Xiao Xun walking calmly side by side down the palm-lined avenue in front of Baisha Building',
    },
    colorScheme: '#23395B',
  },
  B: {
    id: 'B',
    codeName: 'Understanding the Process',
    title: {
      zh: '結局 B｜程序理解者（Understanding the Process）',
      en: 'Ending B | Understanding the Process',
    },
    subtitle: {
      zh: '完整掌握校安通報、性平會程序、證據保全與保護措施架構',
      en: 'Thorough Mastery of Safety Reports, GEC Channels, Evidence & Interim Measures',
    },
    summary: {
      zh: '你紮實完成了校安通報、性平會諮詢、證據保全及保護措施程序演練，清楚各項制度的目的與邊界，已能成為校園中最清楚可靠的資訊引導者。',
      en: 'You thoroughly completed Campus Safety Notification, GEC Consultation, Evidence Preservation, and Protective Measures—ready to guide peers clearly through campus pathways.',
    },
    storyParagraphs: [
      {
        zh: '清晨陽光穿透白沙大樓明亮的穿堂玻璃，小宇與小薰拿著整理好的校園支持地圖與流程資料，和承辦人確認每一項窗口的聯絡方式與保密規定。曾經看似遙遠複雜的行政名詞，如今都化作了清楚可行的路徑。',
        en: 'Morning light fills the bright atrium of Baisha Building as Xiao Yu and Xiao Xun review campus resource diagrams and procedural guides with staff. Once-intimidating administrative steps now stand as clear, navigable safeguards.',
      },
      {
        zh: '你準確區分了校安通報與性平申請調查的差異、守住未剪輯未外流的證據原則，也明白保護措施旨在維護受教權而非強加搬遷負擔。不論當事人選擇諮詢、暫緩或啟動程序，這些紮實的程序知識都能為大家照亮方向。',
        en: 'You clearly separated safety reporting from formal applications, preserved authentic unedited evidence, and grasped how protective measures support daily education without coercion—knowledge that lights the path no matter what option someone chooses.',
      },
    ],
    takeaway: {
      zh: '理解制度不是為了背誦條文，而是讓身邊的人在迷惘時看見清楚、不致孤立無援的出口。',
      en: 'Understanding institutional procedures is not about memorizing rules—it is about illuminating clear pathways when someone feels overwhelmed.',
    },
    qualificationCriteria: {
      zh: '達成條件：程序合規性 ≥ 80、流程推進進度 ≥ 80，且完成客觀事實描述、證據保全學習，並正確理解校園性平處理程序。',
      en: 'Unlocked by achieving Procedural ≥ 80, Progress ≥ 80, Objective Reporting, Evidence Preservation, and proper understanding of campus procedures.',
    },
    illustrationAlt: {
      zh: '明亮校園行政大廳中兩位同學與師長一起檢視清楚流程圖與手冊的結局插畫',
      en: 'Luminous anime illustration of students calmly reviewing procedural handbooks and campus pathway diagrams in the sunlit administration hall',
    },
    colorScheme: '#3A6B5C',
  },
  C: {
    id: 'C',
    codeName: 'Support and Understanding',
    title: {
      zh: '結局 C｜陪伴與理解（Support and Understanding）',
      en: 'Ending C | Support and Understanding',
    },
    subtitle: {
      zh: '以同理傾聽、尊重自主、適當陪伴與心理支持接住彼此',
      en: 'Holding Space Through Empathetic Listening, Companion Care & Psychological Support',
    },
    summary: {
      zh: '你始終把當事人的心理安全與意願擺在最前面，透過同理傾聽、訪談適當陪伴與心理諮商轉介，陪伴彼此找回日常的安定感。',
      en: 'You consistently centered emotional safety and personal autonomy—practicing empathetic listening, steady interview companionship, and ongoing counseling care.',
    },
    storyParagraphs: [
      {
        zh: '午後溫暖的陽光落在窗邊植栽與熱茶上，小薰終於卸下多日來的緊繃，笑著和小宇聊起這段日子以來的心情轉折。原本一個人藏在心裡、連回宿舍都手心冒汗的夜晚，此刻已漸漸被安心與信任取代。',
        en: 'Late-afternoon sunlight rests over indoor plants and warm cups of tea as Xiao Xun lets out a calm, genuine smile beside Xiao Yu. Nights once filled with silent dread have gradually given way to quiet trust and relief.',
      },
      {
        zh: '在每一段關鍵對話裡，你都守住了保密原則、接住了對方的情緒，也理解即使沒有立刻走入繁複的正式申請，心理支持與日常尊重依然能成為最堅實的力量。因為有人願意好好聽、不催促也不指責，改變就已經開始。',
        en: 'Across every pivotal moment, you upheld confidentiality, listened without judgment, and honored ongoing counseling care—proving that whether or not formal filings proceed right away, steady empathy is already a powerful shield.',
      },
    ],
    takeaway: {
      zh: '真誠的傾聽、尊重界線與不急著替人決定的陪伴，往往就是讓一個人重新站穩的最大力量。',
      en: 'Sincere listening, respected boundaries, and unhurried presence often become the strongest anchor helping someone stand tall again.',
    },
    qualificationCriteria: {
      zh: '達成條件：當事人權益保障 ≥ 80，且完成同理傾聽、訪談中適當陪伴與提供心理支持。',
      en: 'Unlocked by achieving Victim Rights ≥ 80 along with Empathetic Listening, Appropriate Companionship, and Psychological Support.',
    },
    illustrationAlt: {
      zh: '陽光灑落植栽交誼空間中兩位同學捧著熱茶溫柔對話微笑的結局插畫',
      en: 'Heartwarming anime illustration of Xiao Yu and Xiao Xun sharing warm tea in a sunlit lounge in mutual understanding and relief',
    },
    colorScheme: '#4A7C59',
  },
  D: {
    id: 'D',
    codeName: 'Continuing to Learn',
    title: {
      zh: '結局 D｜持續學習（Continuing to Learn）',
      en: 'Ending D | Continuing to Learn',
    },
    subtitle: {
      zh: '從錯誤選擇中傾聽回饋並實際修正兩項以上行動，找回陪伴的分寸與重量',
      en: 'Learning from Missteps, Completing Multiple Corrections & Rebuilding Supportive Boundaries',
    },
    summary: {
      zh: '小宇在陪伴過程中曾做出不適當的選擇，但願意停下來傾聽系統回饋並實際修正至少兩項錯誤行動，在反思中建立起對保密、客觀與自主權的認識。',
      en: 'Though Xiao Yu made inappropriate choices along the way, she absorbed feedback and genuinely corrected at least two missteps—building lasting awareness of confidentiality, objectivity, and autonomy.',
    },
    storyParagraphs: [
      {
        zh: '樹影斑駁的校園長椅上，小宇翻開筆記本重新整理這一路記下的提醒。回想最初差點衝動在群組公開、或在程序演練中用主觀情緒替代事實的那幾次失誤，小薰反而在一旁溫和地點了點頭，感謝她願意停下來聽見自己的聲音。',
        en: 'On a sunlit courtyard bench beneath rustling leaves, Xiao Yu reviews the notes she revised along the way. Looking back on the moments she rushed ahead or relied on impulse over careful procedure, Xiao Xun smiles gently—grateful that she paused and corrected course.',
      },
      {
        zh: '沒有人生來就熟悉每一項校園性別平等程序。真正讓這段陪伴變得可靠的，不是從不犯錯，而是在收到提醒後願意收回衝動、實際修正做法，守住當事人的基本安全與自主選擇權。',
        en: 'Nobody knows every campus procedure by instinct. What makes a companion trustworthy is not never slipping up—it is taking feedback seriously, correcting multiple missteps, and protecting the person’s safety and autonomy.',
      },
    ],
    takeaway: {
      zh: '願意停下來傾聽回饋、修正自己的陪伴方式，正是成為可靠盟友最重要的一步。',
      en: 'Pausing to absorb feedback and adjusting how we support others is a vital step toward becoming a trustworthy ally.',
    },
    qualificationCriteria: {
      zh: '達成條件：曾做出不適當選擇且依系統回饋修正至少兩項錯誤行動，並未達成前三種高分全能或專精結局條件。',
      en: 'Unlocked by making inappropriate choices, genuinely correcting at least two missteps from feedback, without meeting Ending A/B/C full thresholds.',
    },
    illustrationAlt: {
      zh: '校園樹蔭長椅上小宇看著筆記本反思學習、小薰在旁溫和陪伴的結局插畫',
      en: 'Warm anime illustration of Xiao Yu reflecting over her notebook on a courtyard bench while Xiao Xun sits beside her reassuringly',
    },
    colorScheme: '#6D597A',
  },
};

export const REFLECTION_QUESTIONS: { id: string; prompt: BilingualText }[] = [
  {
    id: 'q1',
    prompt: {
      zh: '1. 當朋友遇到類似情況時，你認為最重要的第一個行動是什麼？',
      en: '1. When a friend faces a similar situation, what do you think is the most important first action?',
    },
  },
  {
    id: 'q2',
    prompt: {
      zh: '2. 為什麼陪伴當事人時，尊重自主選擇及保密原則很重要？',
      en: '2. Why are respecting personal autonomy and confidentiality so important when supporting someone?',
    },
  },
  {
    id: 'q3',
    prompt: {
      zh: '3. 玩完這款遊戲後，你對校園性平事件處理流程有什麼新的理解？',
      en: '3. After playing this game, what new understanding do you have about campus gender incident procedures?',
    },
  },
];

export const ETHICAL_DISCLAIMER: BilingualText = {
  zh: '教育模擬聲明：本遊戲中所有角色、對話、表單與情節均為虛構教學設計，旨在協助認識校園性別平等資源與陪伴原則，並不影射任何真實校內外事件，亦不作為真實案件之法律判斷或正式行政文件。若面臨真實情況，請依現行《性別平等教育法》及各校正式公告尋求協助。',
  en: 'Educational Simulation Notice: All characters, dialogues, forms, and scenarios in this game are fictional and created strictly for educational awareness. Scores and simulated forms do not constitute legal judgments or official university documents. For real situations, please consult current laws and official university announcements.',
};
