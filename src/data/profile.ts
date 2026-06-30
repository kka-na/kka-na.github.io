import type { Domain, Locale, Metric } from './types';

interface LocalizedProfile {
	name: string;
	position: string;
	coreMessage: string;
	supportingMessage: string;
	metaDescription: string;
	navigation: {
		home: string;
		selectedWork: string;
		publications: string;
		awards: string;
		contact: string;
	};
	hero: {
		eyebrow: string;
		primaryAction: string;
		secondaryAction: string;
		stackLabel: string;
		stackItems: string[];
	};
	proofMetrics: Metric[];
	domains: Domain[];
	contact: {
		title: string;
		intro: string;
		email: string;
		github: string;
		linkedin: string;
		youtube: string;
	};
	sectionLabels: {
		proof: string;
		domains: string;
		selectedWork: string;
		publications: string;
		awards: string;
		contact: string;
		allWork: string;
		workDetails: string;
		category: string;
		overview: string;
		myRole: string;
		problem: string;
		implementation: string;
		validation: string;
		evidence: string;
		results: string;
		links: string;
		techStack: string;
		backToWork: string;
	};
}

export const profile: Record<Locale, LocalizedProfile> = {
	en: {
		name: 'Kana Kim',
		position: 'Autonomous Driving Systems Engineer',
		coreMessage: 'I connect algorithms to vehicles.',
		supportingMessage:
			'I build autonomous driving systems that move from data, perception, planning, control, and communication to real-vehicle validation.',
		metaDescription:
			'Kana Kim is an autonomous driving systems engineer connecting algorithms, vehicle interfaces, V2X, and field validation.',
		navigation: {
			home: 'Home',
			selectedWork: 'Selected Work',
			publications: 'Publications',
			awards: 'Awards',
			contact: 'Contact',
		},
		hero: {
			eyebrow: 'Autonomous driving systems from algorithm to vehicle',
			primaryAction: 'View selected work',
			secondaryAction: 'Publications',
			stackLabel: 'Vehicle-level stack',
			stackItems: [
				'Sensor data',
				'Perception quality',
				'Behavior decision',
				'Planning',
				'Control',
				'CAN interface',
				'V2X cooperation',
				'Field validation',
			],
		},
		proofMetrics: [
			{
				value: 'Full stack',
				label: 'Vehicle-level integration',
				description: 'Connects data, perception, decision, planning, control, and communication.',
			},
			{
				value: 'Real vehicle',
				label: 'Field validation',
				description: 'Builds engineering evidence from test tracks, logs, permits, and vehicle behavior.',
			},
			{
				value: 'V2X',
				label: 'Cooperative driving',
				description: 'Links infrastructure, communication, and onboard autonomy for coordinated maneuvers.',
			},
			{
				value: 'Research',
				label: 'Evaluation depth',
				description: 'Turns experiments and metrics into defensible system-level conclusions.',
			},
		],
		domains: [
			{
				title: 'Vehicle-Level Autonomous Driving Stack',
				description: 'End-to-end architecture from sensor data to executable vehicle behavior.',
				bullets: ['System decomposition', 'Integration contracts', 'Runtime behavior checks'],
				image: '/images/domains/vehicle-level-autonomous-driving-stack.jpeg',
				imageAlt: 'Kana Kim working on vehicle-level autonomous driving integration',
			},
			{
				title: 'Planning & Control',
				description: 'Trajectory, maneuver, and control logic shaped for road and actuator constraints.',
				bullets: ['Behavior planning', 'Path tracking', 'Control validation'],
				image: '/images/domains/planning-control.jpeg',
				imageAlt: 'Planning and control engineering work',
			},
			{
				title: 'CAN / Vehicle Interface',
				description: 'Vehicle communication layer that turns autonomy commands into actuator-level signals.',
				bullets: ['CAN signal mapping', 'Command monitoring', 'Safety-state handling'],
				image: '/images/domains/can-vehicle-interface.jpeg',
				imageAlt: 'CAN and vehicle interface engineering work',
			},
			{
				title: 'V2X Cooperative Driving',
				description:
					'Vehicle-to-vehicle coordination for safer and more predictable automated maneuvers.',
				bullets: ['5G-NR V2X', 'Cooperative scenarios', 'Message-flow validation'],
				image: '/images/domains/v2x-cooperative-driving.jpeg',
				imageAlt: 'V2X cooperative driving field work',
			},
			{
				title: 'Field Validation & Research Evaluation',
				description:
					'Evidence-building workflow across real-vehicle tests, logs, metrics, and experimental analysis.',
				bullets: [
					'Field-test planning',
					'Log triage',
					'Evaluation metrics',
					'Result interpretation',
				],
				image: '/images/domains/field-validation-research-evaluation.jpeg',
				imageAlt: 'Field validation and research evaluation work',
			},
			{
				title: 'Dataset Quality & Perception Evaluation',
				description: 'Quality assurance for data and perception outputs that downstream autonomy depends on.',
				bullets: ['Annotation review', 'Scenario coverage', 'Perception error analysis'],
				image: '/images/domains/dataset-quality-perception-evaluation.jpeg',
				imageAlt: 'Dataset quality and perception evaluation work',
			},
		],
		contact: {
			title: 'Contact',
			intro:
				'Open to autonomous driving systems, V2X, vehicle integration, validation, and research engineering roles.',
			email: 'mailto:kkanakiim@gmail.com',
			github: 'https://github.com/kka-na',
			linkedin: 'https://www.linkedin.com/in/kka-na/',
			youtube: '#',
		},
		sectionLabels: {
			proof: 'Proof Metrics',
			domains: 'Engineering Domains',
			selectedWork: 'Selected Work',
			publications: 'Publications',
			awards: 'Awards & Certifications',
			contact: 'Contact',
			allWork: 'All Selected Work',
			workDetails: 'Work details',
			category: 'Category',
			overview: 'Overview',
			myRole: 'My Role',
			problem: 'Problem',
			implementation: 'Implementation',
			validation: 'Validation',
			evidence: 'Evidence',
			results: 'Results',
			links: 'Links',
			techStack: 'Tech Stack',
			backToWork: 'Back to selected work',
		},
	},
	ko: {
		name: '김가나',
		position: '자율주행 시스템 엔지니어',
		coreMessage: '알고리즘을 차량 위에서 동작하게 만듭니다.',
		supportingMessage:
			'데이터, 인지, 판단, 경로, 제어, 통신을 실차 검증까지 연결하는 자율주행 시스템을 만듭니다.',
		metaDescription:
			'김가나는 알고리즘, 차량 인터페이스, V2X, 실차 검증을 연결하는 자율주행 시스템 엔지니어입니다.',
		navigation: {
			home: '홈',
			selectedWork: '연구',
			publications: '논문',
			awards: '수상',
			contact: '연락',
		},
		hero: {
			eyebrow: '알고리즘에서 차량까지 연결하는 자율주행 시스템',
			primaryAction: '연구 보기',
			secondaryAction: '논문 보기',
			stackLabel: '차량 레벨 스택',
			stackItems: [
				'센서 데이터',
				'인지 품질',
				'행동 판단',
				'경로 계획',
				'제어',
				'CAN 인터페이스',
				'V2X 협력주행',
				'실차 검증',
			],
		},
		proofMetrics: [
			{
				value: 'Full stack',
				label: '차량 레벨 통합',
				description: '데이터, 인지, 판단, 경로, 제어, 통신을 하나의 시스템 흐름으로 연결합니다.',
			},
			{
				value: 'Real vehicle',
				label: '실차 검증',
				description: '테스트 트랙, 로그, 임시운행, 차량 거동을 기반으로 검증 근거를 만듭니다.',
			},
			{
				value: 'V2X',
				label: '협력주행',
				description: '인프라, 통신, 차량 자율주행 기능을 연결해 협력 주행 시나리오를 구현합니다.',
			},
			{
				value: 'Research',
				label: '평가 깊이',
				description: '실험과 지표를 시스템 관점의 판단 근거로 바꾸는 평가를 수행합니다.',
			},
		],
		domains: [
			{
				title: '차량 레벨 자율주행 스택',
				description: '센서 데이터에서 실제 차량 거동까지 이어지는 엔드투엔드 구조를 설계합니다.',
				bullets: ['시스템 분해', '통합 인터페이스', '런타임 거동 점검'],
				image: '/images/domains/vehicle-level-autonomous-driving-stack.jpeg',
				imageAlt: '차량 레벨 자율주행 통합 작업 중인 김가나',
			},
			{
				title: '경로 계획 및 제어',
				description: '도로 조건과 차량 제약을 고려한 주행 판단, 경로, 제어 로직을 다룹니다.',
				bullets: ['행동 계획', '경로 추종', '제어 검증'],
				image: '/images/domains/planning-control.jpeg',
				imageAlt: '경로 계획 및 제어 엔지니어링 작업',
			},
			{
				title: 'CAN / 차량 인터페이스',
				description: '자율주행 명령을 차량 액추에이터 신호로 연결하는 통신 계층을 구축합니다.',
				bullets: ['CAN 신호 매핑', '명령 모니터링', '안전 상태 처리'],
				image: '/images/domains/can-vehicle-interface.jpeg',
				imageAlt: 'CAN 및 차량 인터페이스 엔지니어링 작업',
			},
			{
				title: 'V2X 협력주행',
				description: '차량과 차량이 협력하는 더 안전하고 예측 가능한 자율주행 조작을 만듭니다.',
				bullets: ['5G-NR V2X', '협력 시나리오', '메시지 흐름 검증'],
				image: '/images/domains/v2x-cooperative-driving.jpeg',
				imageAlt: 'V2X 협력주행 현장 작업',
			},
			{
				title: '실차 검증 및 연구 평가',
				description: '실차 시험, 로그, 지표, 실험 분석을 연결해 검증 근거를 축적합니다.',
				bullets: ['실차 시험 계획', '로그 분석', '평가 지표', '결과 해석'],
				image: '/images/domains/field-validation-research-evaluation.jpeg',
				imageAlt: '실차 검증 및 연구 평가 작업',
			},
			{
				title: '데이터셋 품질 및 인지 평가',
				description: '자율주행 하위 모듈이 의존하는 데이터와 인지 출력의 품질을 평가합니다.',
				bullets: ['어노테이션 검수', '시나리오 커버리지', '인지 오류 분석'],
				image: '/images/domains/dataset-quality-perception-evaluation.jpeg',
				imageAlt: '데이터셋 품질 및 인지 평가 작업',
			},
		],
		contact: {
			title: '연락',
			intro: '자율주행 시스템, V2X, 차량 통합, 검증, 연구 엔지니어링 기회에 열려 있습니다.',
			email: 'mailto:kkanakiim@gmail.com',
			github: 'https://github.com/kka-na',
			linkedin: 'https://www.linkedin.com/in/kka-na/',
			youtube: '#',
		},
		sectionLabels: {
			proof: 'Proof Metrics',
			domains: '엔지니어링 분야',
			selectedWork: '연구',
			publications: '논문',
			awards: '수상 및 자격',
			contact: '연락',
			allWork: '전체 연구',
			workDetails: '작업 상세',
			category: '분류',
			overview: '개요',
			myRole: '역할',
			problem: '문제',
			implementation: '구현',
			validation: '검증',
			evidence: '근거',
			results: '결과',
			links: '링크',
			techStack: '기술 스택',
			backToWork: '연구 목록으로',
		},
	},
};
