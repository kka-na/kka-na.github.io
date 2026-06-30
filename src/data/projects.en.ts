import type { Project } from './types';

const img = (slug: string, name: string) => `/images/projects/${slug}/${name}.png`;

export const projectsEn: Project[] = [
	{
		slug: 'urban-autonomous-driving-full-stack-system',
		title: 'Urban Autonomous Driving Full-Stack System',
		subtitle: 'Modular full-stack built for public-road driving in Songdo',
		year: '2025',
		role: 'Autonomous driving systems engineer (designed and integrated every module except the perception model)',
		category: 'Vehicle System / Field Validation',
		summary:
			'Built a modular urban autonomous driving full-stack (perception, decision, planning, control, HD map, safety) across 100+ modules, validated through MORAI SIL and then on two public-road sections in Songdo.',
		image: img('urban-autonomous-driving-full-stack-system', 'cover'),
		imageAlt: 'Urban autonomous vehicle shown with HD map and trajectory visualization',
		sections: [
			{
				image: img('urban-autonomous-driving-full-stack-system', 'background'),
				label: 'Background',
				caption:
					'Autonomy must integrate perception, decision, and control as one, and module-to-module data exchange needs ROS middleware. The goal was to run this on a real vehicle and validate it through an integrated GUI.',
			},
			{
				image: img('urban-autonomous-driving-full-stack-system', 'method-1'),
				label: 'Approach 1',
				caption:
					'Perception — LiDAR point-cloud filtering, clustering, object tracking and matching, plus camera traffic-light detection and prediction (TensorRT, filtered by accuracy, box size, and detections per unit time).',
			},
			{
				image: img('urban-autonomous-driving-full-stack-system', 'method-2'),
				label: 'Approach 2',
				caption:
					'Decision & planning — longitudinal judgment from pose estimation, object matching, and traffic-light prediction, with lateral path planning over global/local paths and a Lanelet graph search.',
			},
			{
				image: img('urban-autonomous-driving-full-stack-system', 'result-1'),
				label: 'Result',
				caption:
					'Validated real-vehicle driving on Songdo public roads, with the integrated GUI overlaying the recognized path and traffic-light state to check decisions in real time.',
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
		tags: ['Urban autonomy', 'Full stack', 'HD map', 'Field validation'],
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
		title: '5G-NR V2X Cooperative Driving',
		subtitle: 'Three-year lead, through two-vehicle public-road validation',
		year: '2025',
		role: 'V2X cooperative driving lead (architecture, algorithms, communication, field validation)',
		category: 'V2X Research / Vehicle System',
		summary:
			'Designed SAE J2735-based V2X messaging and the CLM (cooperative lane merging) and ETrA (emergency trajectory alignment) algorithms, then validated six cooperative scenarios with two vehicles (Ioniq5, Avante CN7) across K-City, KIAPI, Yeongjong, and Songdo.',
		image: img('v2x-cooperative-driving', 'cover'),
		imageAlt: 'Two autonomous vehicles and a communication-flow visualization used for V2X cooperative driving validation',
		sections: [
			{
				image: img('v2x-cooperative-driving', 'background'),
				label: 'Background',
				caption:
					'The two limits V2X must overcome — physical limits (sensor blind zones hiding front obstacles) and informational limits (uncertainty about other vehicles’ intent, forcing over-cautious driving).',
			},
			{
				image: img('v2x-cooperative-driving', 'method-1'),
				label: 'Approach 1',
				caption:
					'Task 1 · Cooperative Lane Merging (CLM) — generate a 3-segment lane-change path (before / change / after merge) and set the merge start via a speed-based 3-second rule, accepting the merge when the remaining gap exceeds threshold.',
			},
			{
				image: img('v2x-cooperative-driving', 'method-2'),
				label: 'Approach 2',
				caption:
					'Task 2 · Emergency Trajectory Alignment (ETrA) — detect the emergency vehicle via CPM and TTC change, choose the evasion side by free space, laterally shift the reference path, and align the follower’s trajectory with the leader’s emergency path.',
			},
			{
				image: img('v2x-cooperative-driving', 'result-1'),
				label: 'Result 1',
				caption:
					'CLM results (cooperative WC vs non-cooperative WOC) — TTC risk drops to 0% (WOC 3.05%) and merge start time shortens to 5.1s (WOC 7.7s).',
			},
			{
				image: img('v2x-cooperative-driving', 'result-2'),
				label: 'Result 2',
				caption:
					'ETrA results (cooperative WC vs non-cooperative WOC) — TTC risk falls sharply (WOC 16.14% → WC 3.65%) and emergency-avoidance distance grows to 58.1m (WOC 24.57m).',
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
		tags: ['V2X', '5G-NR', 'Cooperative driving', 'Two-vehicle validation'],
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
		title: 'Level 4 High-Speed Autonomous Driving',
		subtitle: 'Two-hour driverless run in the rain on a high-speed track (Minister’s Award)',
		year: '2024',
		role: 'Planning, control, and system validation (Level 4 driverless)',
		category: 'Competition / Vehicle Control',
		summary:
			'Implemented lane-specific driving strategies, curvature-based speed control, and a 50Hz Adaptive PID / Pure Pursuit controller to achieve a 2-hour driverless run at 100km/h (~129.2km) in the rain on the KIAPI high-speed circuit, finishing runner-up.',
		image: img('level-4-high-speed-autonomous-driving', 'cover'),
		imageAlt: 'Level 4 driverless test vehicle running on a high-speed circuit',
		sections: [
			{
				image: img('level-4-high-speed-autonomous-driving', 'background'),
				label: 'Background',
				caption:
					'A competition to verify the highest level of autonomy. The four success factors are safety (emergency response), real-time (optimal path & speed), adaptability (algorithm generality), and durability (2-hour driving) — the target was a high-speed system meeting all four.',
			},
			{
				image: img('level-4-high-speed-autonomous-driving', 'method-1'),
				label: 'Approach 1',
				caption:
					'Vehicle & sensor configuration — LiDAR (OT-128), RTK GPS (MGI-2000), camera (FLIR), main PC (NUVO), and sub PC (Jetson Orin AGX) integrated on an Avante CN7.',
			},
			{
				image: img('level-4-high-speed-autonomous-driving', 'method-2'),
				label: 'Approach 2',
				caption:
					'A pipeline from Sensing (Camera·LiDAR·GPS·IMU) → Perception (detection/clustering for ACC and overtaking) → Decision (HD-map Frenet path & target speed) → Control (targets → CAN) → driving, with fail-safe on detected abnormalities.',
			},
			{
				image: img('level-4-high-speed-autonomous-driving', 'result-1'),
				label: 'Result',
				caption:
					'Finished runner-up (2nd) at the 2024 University Autonomous Driving Competition, performing overtaking, speed adjustment, stopped-vehicle avoidance, and curve deceleration, and safely passing an accident zone.',
			},
		],
		techStack: [
			'Adaptive PID (jerk-aware)',
			'Pure Pursuit',
			'Frenet Planning',
			'Late Fusion',
			'HD Map',
			'CAN (Avante CN7)',
			'ROS',
			'50Hz Control Loop',
		],
		tags: ['Level 4', 'High-speed driverless', 'Planning · control', 'Minister’s Award'],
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
		title: 'Level 3 Temporary Operation Permit Project',
		subtitle: 'Level 3 system built through to a national operation permit',
		year: '2022',
		role: 'Level 3 system design, implementation, and vehicle validation',
		category: 'Vehicle System / Field Validation',
		summary:
			'Implemented the full Sensing→Perception→Planning→Control→Safety→UI architecture, dual-CAN vehicle control, and AEB·BSD·LDW·TOR safety functions, passing four official tests at K-City and KIAPI and obtaining a MOLIT autonomous-driving temporary operation permit.',
		image: img('level-3-temporary-operation-permit-project', 'cover'),
		imageAlt: 'Permit validation vehicle shown with a driver take-over (TOR) notification UI',
		sections: [
			{
				image: img('level-3-temporary-operation-permit-project', 'background'),
				label: 'Background',
				caption:
					'Overview of the autonomous-vehicle temporary operation permit — to operate for testing/research, the system must meet safety requirements (fault detection & warning, function disable, restricted operating zone, data logging) to obtain a 5-year MOLIT permit.',
			},
			{
				image: img('level-3-temporary-operation-permit-project', 'method-1'),
				label: 'Approach 1',
				caption:
					'Per-scenario decision logic — flowcharts for lane keeping, lane change, curved circuit, ACC (cut-in/out), emergency stop, and speed-limit recognition.',
			},
			{
				image: img('level-3-temporary-operation-permit-project', 'method-2'),
				label: 'Approach 2',
				caption:
					'Safety & hand-over functions — LKAS lane following, take-over (TOR) that detects driver intervention, plus system checks and operation logging.',
			},
			{
				image: img('level-3-temporary-operation-permit-project', 'result-1'),
				label: 'Result',
				caption:
					'Ran four official tests (Mar–Jul 2022) at the K-City KATRI proving ground and KIAPI (Daegu), iterating on findings to pass the driving test and obtain the temporary operation permit.',
			},
		],
		techStack: [
			'Python',
			'ROS',
			'Dual CAN (SCC control)',
			'ACC · lane change',
			'AEB · BSD · LDW',
			'TOR safety logic',
			'React · three.js (VACS)',
			'Xavier · NUVO · NUC',
		],
		tags: ['Level 3', 'Operation permit', 'Safety functions', 'Official tests passed'],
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
		title: 'Autonomous Driving Dataset Quality Assurance',
		subtitle: 'Automatically scoring and cleaning data quality without human review',
		year: '2023',
		role: 'Led dataset construction and QA, and researched automated cleaning',
		category: 'Data-Centric AI / Perception Evaluation',
		summary:
			'After leading the collection and verification of a 930K-frame autonomous driving dataset, built ReliableDataset — a pipeline that removes noisy labels via model ensembles and whitens the data distribution to automatically score and prune the value of training data.',
		image: img('autonomous-driving-dataset-quality-assurance', 'cover'),
		imageAlt: 'Dataset quality screen showing object boxes and quality scores',
		sections: [
			{
				image: img('autonomous-driving-dataset-quality-assurance', 'background'),
				label: 'Background',
				caption:
					'Low-quality datasets yield inaccurate, biased, overfit, unfair, and unreliable models while wasting compute, time, and money — so dataset quality must be checked before training.',
			},
			{
				image: img('autonomous-driving-dataset-quality-assurance', 'method-1'),
				label: 'Approach 1',
				caption:
					'Method I · Deleting noisy labels — models trained on split data cross-check each other’s labels (ensemble voting), and a Labeling Score based on IoU and confidence filters out wrong labels by threshold.',
			},
			{
				image: img('autonomous-driving-dataset-quality-assurance', 'method-2'),
				label: 'Approach 2',
				caption:
					'Method II · Whitening the data distribution — a Diversity Score from class/box-size deviation (Z-score) is combined with the Labeling Score into a Whitening Score to sort and reduce data, finding the reduction ratio with the best accuracy.',
			},
			{
				image: img('autonomous-driving-dataset-quality-assurance', 'result-1'),
				label: 'Result 1',
				caption:
					'Before/after comparison — automatically corrected and cleaned wrong object labels for cars, pedestrians, and cyclists (e.g., ‘pedestrian’ → ‘cyclist’).',
			},
			{
				image: img('autonomous-driving-dataset-quality-assurance', 'result-2'),
				label: 'Result 2',
				caption:
					'Detection and label-cleaning results on collected data (day/night, buses, signs), compared before and after.',
			},
		],
		techStack: [
			'PyTorch',
			'Detectron2 · YOLOv5/v7',
			'Ensemble voting',
			'Labeling · Whitening Score',
			'IoU · confidence',
			'PyQt5',
			'W&B',
		],
		tags: ['Dataset quality', 'Data-centric AI', 'Automated cleaning', 'Noisy-label removal'],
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
		title: 'ROPE Dissertation Research',
		subtitle: 'Comparative profiling that quantifies the information gain of cooperative driving',
		year: '2025',
		role: 'Research design and evaluation-framework development (dissertation)',
		category: 'Ph.D. Research / Evaluation Framework',
		summary:
			'To quantify why and how much cooperative driving helps, designed a 3-axis framework (R: input reliability, O: perception state-estimation quality, P: driving performance) with an OST/ΔOST metric, validated cooperative vs non-cooperative (WC vs WOC) across SIM, SIM-NPC, and real-vehicle (FIELD).',
		image: img('rope-dissertation-research', 'cover'),
		imageAlt: 'Comparative profiling framework diagram showing R·O·P axes and the OST metric',
		sections: [
			{
				image: img('rope-dissertation-research', 'background'),
				label: 'Background',
				caption:
					'Standalone ADS suffers physical limits (sensor blind zones, occlusion) and informational limits (uncertainty about others’ intent). V2V cooperation promises expanded sensing and reduced uncertainty, but real-world quantitative evidence was scarce and work leaned on simulation.',
			},
			{
				image: img('rope-dissertation-research', 'method-1'),
				label: 'Approach 1',
				caption:
					'An R·O·P 3-axis framework — linking input reliability (R), perception state-estimation quality (O), and driving performance (P) — uses ΔOST to diagnose which axis is the bottleneck (R → V2X engineering, O → perception, P → decision priority).',
			},
			{
				image: img('rope-dissertation-research', 'method-2'),
				label: 'Approach 2',
				caption:
					'The OST metric — quantifies, in [0,1], how continuously (Availability), accurately (Accuracy), and stably (Consistency) each source holds the target’s relative state, with ΔOST = cooperative (CAD) − standalone (SAD) measuring information gain.',
			},
			{
				image: img('rope-dissertation-research', 'result-1'),
				label: 'Result 1',
				caption:
					'Hypothesis testing — R→O association (H1) and ΔR→ΔO transfer (H2) analyzed by correlation across SIM, SIM-NPC, and real-vehicle (FIELD); per-system monotonicity held in all three.',
			},
			{
				image: img('rope-dissertation-research', 'result-2'),
				label: 'Result 2',
				caption:
					'Driving-outcome effects — effect sizes of ΔOST on safety, stability, and efficiency, with consistent gains confirmed in efficiency (merge/avoidance performance).',
			},
		],
		techStack: [
			'R·O·P 3-axis framework',
			'OST · ΔOST metric',
			'State estimation (A·Ce·CΔe)',
			'SIM · SIM-NPC · FIELD',
			'CoDrive-MLF',
			'WC vs WOC experiment',
			'Two-vehicle validation',
		],
		tags: ['Cooperative-driving evaluation', 'Information-gain quantification', 'Comparative profiling', 'Dissertation'],
		links: {
			github: 'https://github.com/kka-na/ROPE',
			youtube: 'https://youtu.be/4_CaPzZ1my8',
			paper: 'https://doi.org/10.1109/OJITS.2026.3698060',
			slides: '#',
		},
		featured: true,
	},
];
