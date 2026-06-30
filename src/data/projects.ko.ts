import type { Project } from './types';

const img = (slug: string, name: string) => `/images/projects/${slug}/${name}.png`;

export const projectsKo: Project[] = [
	{
		slug: 'urban-autonomous-driving-full-stack-system',
		title: '도심 자율주행 Full-Stack 시스템',
		subtitle: '송도 도심 공도 실증을 위한 모듈형 풀스택 구현',
		year: '2025',
		role: '자율주행 시스템 엔지니어 (Perception 모델 외 전 모듈 설계·구현·통합)',
		category: 'Vehicle System / Field Validation',
		summary:
			'인지·판단·경로·제어·HD맵·안전을 100여 개 모듈로 분리한 도심 자율주행 풀스택을 직접 구현하고, MORAI SIL 검증을 거쳐 송도 도심 공도 2개 구역에서 실차 검증했습니다.',
		image: img('urban-autonomous-driving-full-stack-system', 'cover'),
		imageAlt: '도심 자율주행 실차와 HD맵·궤적 시각화가 함께 보이는 대표 이미지',
		sections: [
			{
				image: img('urban-autonomous-driving-full-stack-system', 'background'),
				label: '배경',
				caption:
					'자율주행은 인지·판단·제어를 하나로 통합해야 하고, 모듈 간 데이터 교환에는 ROS 미들웨어가 필요합니다. 이를 실제 차량에 올려 통합 GUI로 실증하는 것을 목표로 했습니다.',
			},
			{
				image: img('urban-autonomous-driving-full-stack-system', 'method-1'),
				label: '방법 1',
				caption:
					'Perception — LiDAR로 Point Cloud 필터링·클러스터링·객체 추적·매칭을 수행하고, 카메라로 신호등을 검출·예측했습니다(TensorRT 가속, 정확도·박스 크기·시간당 검출 기반 필터링).',
			},
			{
				image: img('urban-autonomous-driving-full-stack-system', 'method-2'),
				label: '방법 2',
				caption:
					'판단·계획 — Pose Estimation·객체 매칭·신호등 예측 기반의 종방향 판단과, Global/Local Path·Lanelet 그래프 탐색 기반의 횡방향 경로 계획을 구현했습니다.',
			},
			{
				image: img('urban-autonomous-driving-full-stack-system', 'result-1'),
				label: '결과',
				caption:
					'송도 도심 공도에서 실차 주행을 검증했고, 통합 GUI에 인식된 경로와 신호등 상태를 띄워 판단 결과를 실시간으로 확인했습니다.',
			},
		],
		techStack: [
			'ROS Noetic',
			'Python',
			'Lanelet2 HD Map',
			'Frenet Planning',
			'Pure Pursuit',
			'Adaptive PID',
			'CAN (socketcan)',
			'MORAI SIL',
		],
		tags: ['도심 자율주행', '풀스택', 'HD맵', '실차 검증'],
		links: {
			github: 'https://github.com/inha-cvl/ADS',
			youtube: 'https://youtu.be/AoVqLD1mAGU',
			paper: '#',
			slides: '#',
		},
		featured: true,
	},
	{
		slug: 'v2x-cooperative-driving',
		title: '5G-NR V2X 협력주행',
		subtitle: '차량 2대 실도로 검증까지 3개년 총괄한 협력 자율주행',
		year: '2025',
		role: 'V2X 협력주행 시스템 총괄 (아키텍처·알고리즘·통신·실차 검증)',
		category: 'V2X Research / Vehicle System',
		summary:
			'SAE J2735 기반 V2X 메시지와 CLM(협력 차선 합류)·ETrA(긴급 궤적 정렬) 알고리즘을 직접 설계하고, Ioniq5·Avante CN7 2대로 K-City·KIAPI·영종도·송도 실도로에서 6개 협력 시나리오를 검증했습니다.',
		image: img('v2x-cooperative-driving', 'cover'),
		imageAlt: 'V2X 협력주행 실차 검증에 사용된 자율주행 차량 2대와 통신 흐름 시각화',
		sections: [
			{
				image: img('v2x-cooperative-driving', 'background'),
				label: '배경',
				caption:
					'V2X가 풀어야 할 두 한계 — 센서 사각지대로 앞 장애물을 못 보는 물리적 한계, 그리고 상대 차량의 의도를 알 수 없어 과도하게 보수적으로 주행하게 되는 정보적 한계입니다.',
			},
			{
				image: img('v2x-cooperative-driving', 'method-1'),
				label: '방법 1',
				caption:
					'Task 1 · 협력 차선 합류(CLM) — 진입 전/차선변경/합류 후 3구간 경로를 생성하고, 속도 기반 반응시간(3초 규칙)으로 합류 시작점을 정해 남은 간격이 임계값을 넘으면 합류를 수락합니다.',
			},
			{
				image: img('v2x-cooperative-driving', 'method-2'),
				label: '방법 2',
				caption:
					'Task 2 · 긴급 궤적 정렬(ETrA) — CPM과 TTC 변화로 긴급차(EmV)를 감지하고, 여유 공간에 따라 회피 방향을 정해 기준 경로를 횡방향으로 이동하며 후행차 궤적을 선두차 긴급 경로에 정렬합니다.',
			},
			{
				image: img('v2x-cooperative-driving', 'result-1'),
				label: '결과 1',
				caption:
					'CLM 결과(협력 WC vs 비협력 WOC) — TTC 위험 확률이 0%로 낮아지고(WOC 3.05%), 합류 시작 시간도 5.1초로 단축됐습니다(WOC 7.7초).',
			},
			{
				image: img('v2x-cooperative-driving', 'result-2'),
				label: '결과 2',
				caption:
					'ETrA 결과(협력 WC vs 비협력 WOC) — TTC 위험 확률이 크게 낮아지고(WOC 16.14% → WC 3.65%), 긴급 회피 거리도 58.1m로 더 길게 확보됐습니다(WOC 24.57m).',
			},
		],
		techStack: [
			'SAE J2735 V2X',
			'5G-NR / OBU',
			'CLM · ETrA',
			'Late Fusion',
			'ROS Noetic',
			'CAN 100Hz',
			'RTK-GNSS/INS',
			'Lanelet2',
		],
		tags: ['V2X', '5G-NR', '협력주행', '실차 2대 검증'],
		links: {
			github: 'https://github.com/kka-na/CCAV-T',
			youtube: 'https://youtu.be/Ao2DYl1wlCY',
			paper: '#',
			slides: '#',
		},
		featured: true,
	},
	{
		slug: 'level-4-high-speed-autonomous-driving',
		title: 'Level 4 고속 자율주행',
		subtitle: '우천 고속 트랙 2시간 무인주행 (산업부 장관상)',
		year: '2024',
		role: '경로 계획·제어·시스템 검증 (Level 4 무인 주행)',
		category: 'Competition / Vehicle Control',
		summary:
			'차로별 주행 전략과 곡률 기반 속도 제어, 50Hz Adaptive PID·Pure Pursuit 제어를 직접 구현해, KIAPI 고속 주회로 우천 환경에서 100km/h로 2시간(약 129.2km) 무인주행을 달성하고 준우승했습니다.',
		image: img('level-4-high-speed-autonomous-driving', 'cover'),
		imageAlt: '고속 주회로에서 주행 중인 Level 4 무인 자율주행 시험 차량',
		sections: [
			{
				image: img('level-4-high-speed-autonomous-driving', 'background'),
				label: '배경',
				caption:
					'최고 수준의 자율주행을 겨루는 대회로, 성공의 4대 요소는 안전(비상 대응)·실시간(최적 경로·속도)·적응성(알고리즘 범용성)·내구성(2시간 주행)입니다. 이를 모두 만족하는 고속 주행 시스템 구축을 목표로 했습니다.',
			},
			{
				image: img('level-4-high-speed-autonomous-driving', 'method-1'),
				label: '방법 1',
				caption:
					'차량·센서 구성 — LiDAR(OT-128), RTK GPS(MGI-2000), 카메라(FLIR), Main PC(NUVO), Sub PC(Jetson Orin AGX)를 Avante CN7에 통합했습니다.',
			},
			{
				image: img('level-4-high-speed-autonomous-driving', 'method-2'),
				label: '방법 2',
				caption:
					'Sensing(Camera·LiDAR·GPS·IMU) → Perception(객체 검출·클러스터링, ACC·추월용) → Decision(HD맵 기반 Frenet 경로·목표속도) → Control(목표값→CAN) → 주행으로 이어지는 파이프라인을 구성하고, 이상 감지 시 fail-safe로 전환했습니다.',
			},
			{
				image: img('level-4-high-speed-autonomous-driving', 'result-1'),
				label: '결과',
				caption:
					'2024 대학생 자율주행 대회 본선에서 추월·속도 조절·정차 차량 회피·곡선 감속을 수행하며 준우승(2위)했고, 사고 구간도 안전하게 통과했습니다.',
			},
		],
		techStack: [
			'Adaptive PID (Jerk-aware)',
			'Pure Pursuit',
			'Frenet Planning',
			'Late Fusion',
			'HD Map',
			'CAN (Avante CN7)',
			'ROS',
			'50Hz Control Loop',
		],
		tags: ['Level 4', '고속 무인주행', '경로·제어', '산업부 장관상'],
		links: {
			github: 'https://github.com/kka-na/2024-Automated-Driving-Competition',
			youtube: 'https://youtu.be/H9ob2RYgfqg',
			paper: '#',
			slides: '#',
		},
		featured: true,
	},
	{
		slug: 'level-3-temporary-operation-permit-project',
		title: 'Level 3 임시운행허가 프로젝트',
		subtitle: '국토부 임시운행허가 취득까지의 Level 3 시스템 구현',
		year: '2022',
		role: 'Level 3 시스템 설계·구현·차량 검증',
		category: 'Vehicle System / Field Validation',
		summary:
			'Sensing→Perception→Planning→Control→Safety→UI 전체 아키텍처와 듀얼 CAN 차량 제어, AEB·BSD·LDW·TOR 안전 기능을 직접 구현해, K-City·KIAPI 공식 시험 4회를 통과하고 국토교통부 자율주행 임시운행허가를 취득했습니다.',
		image: img('level-3-temporary-operation-permit-project', 'cover'),
		imageAlt: '임시운행허가 검증 차량과 운전자 제어권 전환(TOR) 알림 UI가 함께 보이는 대표 이미지',
		sections: [
			{
				image: img('level-3-temporary-operation-permit-project', 'background'),
				label: '배경',
				caption:
					'자율주행차 임시운행허가 개요 — 시험·연구 목적 운행을 위해 고장 감지·경고, 자율주행기능 해제, 운행 구역 제한, 운행 정보 저장 같은 안전 운행 요건을 충족해야 국토교통부 허가(5년)를 받을 수 있습니다.',
			},
			{
				image: img('level-3-temporary-operation-permit-project', 'method-1'),
				label: '방법 1',
				caption:
					'주행 시나리오별 판단 로직 설계 — 차선 유지, 차선 변경, 곡선 주회로, ACC(cut-in/out 대응), 비상 정지, 제한속도 인식을 각각 흐름도로 구성했습니다.',
			},
			{
				image: img('level-3-temporary-operation-permit-project', 'method-2'),
				label: '방법 2',
				caption:
					'안전·제어권 기능 — LKAS 차선 추종, 운전자 개입을 감지하는 제어권 전환(TOR), 시스템 점검과 운행 기록(로깅)을 구현했습니다.',
			},
			{
				image: img('level-3-temporary-operation-permit-project', 'result-1'),
				label: '결과',
				caption:
					'화성 자동차안전연구원·대구 KIAPI에서 4차에 걸친 공식 시험(’22.3~7)을 진행하며 지적 사항을 반복 수정해 ‘주행 시험 합격’, 임시운행허가를 취득했습니다.',
			},
		],
		techStack: [
			'Python',
			'ROS',
			'듀얼 CAN (SCC 제어)',
			'ACC · 차선변경',
			'AEB · BSD · LDW',
			'TOR 안전로직',
			'React · three.js (VACS)',
			'Xavier · NUVO · NUC',
		],
		tags: ['Level 3', '임시운행허가', '안전 기능', '공식 시험 통과'],
		links: {
			github: 'https://github.com/kka-na/aeye',
			youtube: 'https://youtube.com/playlist?list=PLUC-sYE2t2Cvm22BE_8wJgWXsxQh_k8iZ',
			paper: 'https://www.dbpia.co.kr/journal/articleDetail?nodeId=NODE11219961',
			slides: '#',
		},
		featured: true,
	},
	{
		slug: 'autonomous-driving-dataset-quality-assurance',
		title: '자율주행 데이터셋 품질 보증',
		subtitle: '사람 검수 없이 AI로 데이터 품질을 자동 평가·정제',
		year: '2023',
		role: '데이터셋 구축·품질 검증 총괄 및 자동 정제 연구',
		category: 'Data-Centric AI / Perception Evaluation',
		summary:
			'93만 프레임 규모의 자율주행 데이터셋 수집·검증을 총괄한 뒤, 모델 앙상블로 노이즈 라벨을 제거하고 데이터 분포를 화이트닝해 학습 데이터의 가치를 자동 점수화·정제하는 ReliableDataset 파이프라인을 만들었습니다.',
		image: img('autonomous-driving-dataset-quality-assurance', 'cover'),
		imageAlt: '객체 박스·품질 점수가 표시된 자율주행 데이터셋 품질 평가 화면',
		sections: [
			{
				image: img('autonomous-driving-dataset-quality-assurance', 'background'),
				label: '배경',
				caption:
					'낮은 품질의 데이터셋은 부정확·편향·과적합·불공정·신뢰불가 모델을 만들고 연산·시간·비용을 낭비합니다. 그래서 학습 전에 데이터셋 품질을 검증하는 것이 필요합니다.',
			},
			{
				image: img('autonomous-driving-dataset-quality-assurance', 'method-1'),
				label: '방법 1',
				caption:
					'Method I · 노이즈 라벨 제거 — 데이터를 나눠 학습한 모델들이 서로의 라벨을 교차 검수하고(앙상블 voting), IoU·Confidence 기반 Labeling Score가 임계값을 넘는지로 잘못된 라벨을 걸러냅니다.',
			},
			{
				image: img('autonomous-driving-dataset-quality-assurance', 'method-2'),
				label: '방법 2',
				caption:
					'Method II · 데이터 분포 화이트닝 — 클래스·박스 크기 분포 편차(Z-score)로 Diversity Score를 계산해 Labeling Score와 합친 Whitening Score로 정렬·축소하고, 정확도가 가장 좋은 감축 비율을 찾습니다.',
			},
			{
				image: img('autonomous-driving-dataset-quality-assurance', 'result-1'),
				label: '결과 1',
				caption:
					'정제 전후 비교 — 사람·차량·자전거 등 객체의 잘못된 라벨을 자동으로 교정·정리했습니다(예: ‘보행자’ → ‘자전거’ 정정).',
			},
			{
				image: img('autonomous-driving-dataset-quality-assurance', 'result-2'),
				label: '결과 2',
				caption:
					'수집 데이터(주간·야간, 버스·표지판 등)에 대한 검출·라벨 정제 결과를 정제 전후로 비교했습니다.',
			},
		],
		techStack: [
			'PyTorch',
			'Detectron2 · YOLOv5/v7',
			'앙상블 Voting',
			'Labeling · Whitening Score',
			'IoU · Confidence',
			'PyQt5',
			'W&B',
		],
		tags: ['데이터셋 품질', 'Data-centric AI', '자동 정제', '노이즈 라벨 제거'],
		links: {
			github: 'https://github.com/kka-na/ReliableDataset',
			youtube: 'https://youtu.be/zZmNyS01ufQ',
			paper: 'https://doi.org/10.3390/electronics14091882',
			slides: '#',
		},
		featured: true,
	},
	{
		slug: 'rope-dissertation-research',
		title: 'ROPE 학위논문 연구',
		subtitle: '협력 주행의 정보이득을 정량화하는 비교 프로파일링 연구',
		year: '2025',
		role: '연구 설계·평가 프레임워크 개발 (학위논문)',
		category: 'Ph.D. Research / Evaluation Framework',
		summary:
			'‘협력 주행이 왜·얼마나 좋은가’를 정량화하기 위해 입력 신뢰도(R)·인지 상태 추정 품질(O)·주행 성능(P)을 잇는 3축 프레임워크와 OST/ΔOST 지표를 설계하고, 협력/비협력(WC vs WOC)을 SIM·SIM-NPC·실차(FIELD)에서 대조 검증했습니다.',
		image: img('rope-dissertation-research', 'cover'),
		imageAlt: 'R·O·P 3축과 OST 지표가 보이는 협력주행 비교 프로파일링 프레임워크 다이어그램',
		sections: [
			{
				image: img('rope-dissertation-research', 'background'),
				label: '배경',
				caption:
					'단독 자율주행(ADS)은 센서 사각지대·가림(물리적 한계)과 상대 의도 불확실성(정보적 한계)을 가집니다. V2V 협력은 가시영역 확장·불확실성 감소의 잠재력이 있지만, 실세계 정량 근거가 부족하고 시뮬레이션에 치우쳐 있었습니다.',
			},
			{
				image: img('rope-dissertation-research', 'method-1'),
				label: '방법 1',
				caption:
					'R·O·P 3축 프레임워크 — 입력 신뢰도(R)·인지 상태 추정 품질(O)·주행 성능(P)을 잇고, ΔOST로 ‘어느 축이 병목인지’를 진단해(R 막힘→V2X, O 막힘→인지, P 막힘→판단 우선순위) 다음 개선 방향을 가립니다.',
			},
			{
				image: img('rope-dissertation-research', 'method-2'),
				label: '방법 2',
				caption:
					'OST 지표 — 각 소스가 타깃의 상대 상태를 얼마나 연속(Availability)·정확(Accuracy)·안정(Consistency)적으로 유지하는지를 [0,1]로 정량화하고, 협력(CAD)−단독(SAD)의 차이 ΔOST로 정보이득을 측정합니다.',
			},
			{
				image: img('rope-dissertation-research', 'result-1'),
				label: '결과 1',
				caption:
					'가설 검증 — R→O 연관(H1)과 ΔR→ΔO 전이(H2)를 SIM·SIM-NPC·실차(FIELD)에서 상관분석했고, 시스템별 단조성은 세 환경 모두에서 성립했습니다.',
			},
			{
				image: img('rope-dissertation-research', 'result-2'),
				label: '결과 2',
				caption:
					'주행 성능 영향 — ΔOST가 안전성·안정성·효율성에 미치는 효과크기를 분석했고, 효율성(병합·회피 성능)에서 일관된 개선을 확인했습니다.',
			},
		],
		techStack: [
			'R·O·P 3축 프레임워크',
			'OST · ΔOST 지표',
			'상태 추정 (A·Ce·CΔe)',
			'SIM · SIM-NPC · FIELD',
			'CoDrive-MLF',
			'WC vs WOC 실험',
			'실차 2대 검증',
		],
		tags: ['협력주행 평가', '정보이득 정량화', '비교 프로파일링', '학위논문'],
		links: {
			github: 'https://github.com/kka-na/ROPE',
			youtube: 'https://youtu.be/4_CaPzZ1my8',
			paper: 'https://doi.org/10.1109/OJITS.2026.3698060',
			slides: '#',
		},
		featured: true,
	},
];
