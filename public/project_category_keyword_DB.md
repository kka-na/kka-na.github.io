# 김가나 — 프로젝트 카테고리 × 키워드 DB
> 작성일: 2026-04-16
> 목적: 다양한 R&D 채용 공고 대응용 프로젝트별 카테고리·키워드 정리
> 소스: CV, Portfolio, guideline (v6), projectlist (v5) 기반 — 검증된 사실만 수록

---

## 캐릭터라이제이션 프로세스 & 주의사항

### 프로세스
**1단계 — 질문으로 끌어내기**
- 틀에 박힌 공통 질문이 아니라, 각 프로젝트·카테고리 특성에 맞게 구체적으로 파고드는 질문을 던짐
- 질문 유형 3가지를 프로젝트 맥락에 맞게 변형해서 사용:
  - 판단·선택: "왜 이 방식을 골랐어요?" → 예) "외부 툴 두고 QEDiC 직접 만든 이유가 뭐예요?"
  - 어려움·극복: "가장 막혔던 게 뭐예요, 어떻게 뚫었어요?" → 예) "K-City 시험에서 떨어질 뻔한 적 있어요?"
  - 태도·성격: "본인만 그렇게 했을 것 같은 순간이 있어요?" → 예) "팀원들은 넘어갔는데 본인만 끝까지 붙잡은 게 있어요?"

**2단계 — 개조식으로 정리**
- 나온 답변에서 핵심 포인트만 추출
- 판단, 선택 이유, 해결 방식, 태도를 bullet로 정리
- "무엇을 했는지"가 아니라 "왜·어떻게·어떤 사람이" 중심

**3단계 — 검토 후 파일 업데이트**
- 근거·키워드·캐릭터 3단계가 서로 잘 연결되는지 확인
- 부족한 포인트는 추가 질문으로 보완
- 확정되면 md 업데이트

### 주의사항
**정직성**
- 직접 구현하지 않은 것, 팀 참여 수준인 것은 캐릭터에 포함하지 않음
- 과장하거나 지어내지 않음 — 사실에서만 끌어냄

**타인 언급**
- 팀원 이탈, 능력 부족 같은 얘기가 나와도 → 본인의 행동과 판단 중심으로만 서술
- "팀원이 못 해서 내가 했다" → "결국 내가 전담했다" 또는 본인 기여만 서술
- 회사나 기관을 탓하는 표현도 동일하게 처리

**톤**
- 자랑이 아니라 경험 서술처럼 들려야 함
- "저는 이런 사람입니다" 선언이 아니라 행동과 판단에서 자연스럽게 드러나야 함

**범위**
- 카테고리와 연결되지 않는 캐릭터는 넣지 않음
- 나중에 자소서·포트폴리오 문장을 만들 때 쓸 재료 — 지금은 압축된 포인트로만

---

## 프로젝트 목록

| # | 프로젝트 이름 | 기간 |
|---|---|---|
| P1 | 멀티센서 원시 데이터 수집·통합·재생 프레임워크 | 2021 |
| P2 | 자율주행 대규모 데이터셋 구축 및 품질 검증 | 2021~2022 |
| P3 | AI 기반 데이터셋 자동 품질 평가 및 난이도 분류 | 2023 |
| P4 | Level 3 자율주행 시스템 구현 및 임시운행허가 취득 | 2022 |
| P5 | 모듈형 도심 자율주행 풀스택 구현 및 실도로 검증 | 2023, 2025 |
| P6 | Level 4 고속 트랙 무인 자율주행 시스템 개발 | 2024 |
| P7 | 5G-NR V2X 협력 자율주행 R&D 및 실도로 검증 | 2023~2025 |
| P8 | V2V 협력 자율주행 비교 프로파일링 프레임워크 | 2025 |

---

## 카테고리 정의 (20개)

| 대분류 | 세부 카테고리 | 공고 표현 | 이력서 키워드 | 잘 맞는 분야 |
|---|---|---|---|---|
| 인지 | Perception | Perception, Computer Vision, Object Detection, Tracking | OpenCV, PyTorch, 3D detection, segmentation, tracking, calibration | 자율주행, 로봇, 물류 |
| 인지 | Sensor Fusion | Sensor Fusion SW, multi-sensor fusion, radar-camera fusion | fusion, Kalman filter, state estimation, IMU, LiDAR fusion | 자율주행, 로봇 |
| 판단 | Behavior / Decision | 판단, decision making, state 판단, behavior planning | behavior planning, decision logic, rule-based policy, scenario reasoning | 자율주행, AMR |
| 경로 | Planning | motion planning, path planning, trajectory generation | trajectory planning, path optimization, obstacle avoidance, MPC | 자율주행, 로봇, 물류 |
| 제어 | Control | control logic, vehicle control, robot control | control theory, MPC, PID, lateral/longitudinal control | 자율주행, 로봇 |
| 시스템 | Architecture | system design, architecture, requirement spec | software architecture, requirement analysis, interface design, ECU | 자동차, SDV |
| 임베디드 | Platform / Middleware | AUTOSAR, BSW, RTOS, Linux, firmware | embedded C/C++, AUTOSAR, RTOS, driver, middleware | 자동차, 로봇 |
| 전장 | ECU SW | 전장 SW 설계, ECU SW, 모터 구동 SW | ECU, CAN/LIN/Ethernet, MCAL, MATLAB/Simulink | 자동차 전장 |
| 통신 | V2X | V2X 신호 처리, OTA 보안 | V2X, C-V2X, communication security, integrity verification | 커넥티드 카 |
| ADAS | ADAS MCU SW | ADAS MCU SW, 영상 전처리 | MCU SW, image preprocessing, acceleration, SoC | ADAS |
| 검증 | V&V | verification, validation, test, defect analysis | V&V, test case design, regression test, defect triage | 전 분야 |
| 검증 | SIL / MIL / HIL | SIL, MIL, HIL, simulation-based test | SIL/HIL, model-in-the-loop, hardware-in-the-loop | 자동차, 자율주행, 로봇 |
| 검증 | 실차 / 현장 시험 | road test, field test, calibration, tuning | vehicle test, calibration, tuning, log analysis | 자동차, 물류 |
| 시뮬 | Scenario / Test Infra | test scenario, evaluation pipeline, logging | test automation, scenario editor, evaluation framework | 자율주행, 로봇 |
| 지도 | Mapping / Localization | HD map, mapping, localization, SLAM | SLAM, map matching, pose estimation, point cloud | 자율주행, 로봇 |
| 데이터 | ML Platform | ML Platform Engineer, dataset, training/eval pipeline | data pipeline, model eval, dataset curation, cloud infra | 자율주행, 로봇, 물류 |
| 운영 | Operation Tool | backend, frontend, dashboard, telemetry | backend, frontend, monitoring, observability, fleet tool | 로봇, 물류, 자율주행 |
| 로봇 | AMR / AGV | AMR, AGV, autonomous transport robot | indoor SLAM, route planning, obstacle avoidance, fleet mgmt | 물류, 제조 |
| 안전 | Functional Safety | functional safety, safety logic, NCAP, ISO 26262 | ISO 26262, safety case, FMEA, ASIL | 자동차, 자율주행 |

> ※ Simulation (SUMO·CARLA·digital twin) / IVI SW 검증 / Pallet Control / Warehouse Automation / OTA·SDV: 해당 경험 없음 — 제외

---

## 전체 매트릭스 (19 카테고리 × 8 프로젝트)

| 카테고리 | P1 | P2 | P3 | P4 | P5 | P6 | P7 | P8 |
|---|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| Perception | — | ✅ | ✅ | — | ✅ | — | ✅ | — |
| Sensor Fusion | — | — | — | — | ✅ | ✅ | ✅ | — |
| Behavior / Decision | — | — | — | ✅ | ✅ | ✅ | ✅ | ✅ |
| Planning | — | — | — | ✅ | ✅ | ✅ | ✅ | — |
| Control | — | — | — | — | ✅ | ✅ | ✅ | — |
| Architecture | — | — | — | ✅ | ✅ | ✅ | ✅ | ✅ |
| Platform / Middleware | ✅ | — | — | ✅ | ✅ | ✅ | ✅ | — |
| ECU SW | — | — | — | ✅ | ✅ | ✅ | ✅ | — |
| V2X | — | — | — | — | — | — | ✅ | — |
| ADAS MCU SW | — | — | — | ✅ | ✅ | — | — | — |
| V&V | — | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| SIL / MIL / HIL | — | — | — | — | ✅ | — | — | — |
| 실차 / 현장 시험 | — | — | — | ✅ | ✅ | ✅ | ✅ | ✅ |
| Scenario / Test Infra | — | ✅ | ✅ | — | — | — | ✅ | ✅ |
| Mapping / Localization | — | — | — | — | ✅ | ✅ | ✅ | — |
| ML Platform | ✅ | ✅ | ✅ | — | — | — | — | — |
| Operation Tool | ✅ | ✅ | — | ✅ | ✅ | ✅ | — | — |
| AMR / AGV | — | — | — | — | — | — | — | — |
| Functional Safety | — | — | — | ✅ | ✅ | — | ✅ | — |

---

## 프로젝트별 카테고리 × 키워드 상세

---

### P1 · 멀티센서 원시 데이터 수집·통합·재생 프레임워크 (2021)

| 카테고리 | 근거 | 키워드 |
|---|---|---|
| Platform / Middleware | C++/Qt5/CMake, CAN serial 통신 직접 구현, Camera·LiDAR·IMU·GPS·CAN 각각 독립 멀티스레드, ROS 미사용 자체 IPC 설계, IMU 고속 샘플링 병목 → GPS 터미널 명령으로 레이트 직접 조절 | embedded C/C++, middleware, IPC, driver, multi-thread |
| ML Platform | 원시 데이터 수집·SQL+JSON 이중 저장·재생 파이프라인, 멀티센서 원시 데이터 통합 프레임워크 | data pipeline, dataset management |
| Operation Tool | 실시간 3D 시각화 GUI (VTK), 데이터 리플레이, PCL 포인트클라우드 실시간 모니터링, GPS 경로 → Kakao 온라인 맵에 실시간 마커 전송 방식으로 시각화 | dashboard, frontend, logging, monitoring |

> ※ Perception·Sensor Fusion 제외: 센서 데이터를 해석·추론한 게 아니라 raw로 수집·저장·재생한 것
> ※ Architecture 제외: 학부 졸업프로젝트 수준으로 requirement spec·design review 문서화 확인 안 됨

#### 캐릭터라이제이션

**Platform / Middleware**
- ROS 대신 직접 구현 → "이해하지 못한 채로 쓰고 싶지 않다"는 태도
- DBC 파일 없음 → hex raw CAN 데이터를 byte 단위로 직접 역추적해서 신호 찾아냄
- IMU 샘플링 속도가 너무 빨라 시각화가 끊김 → GPS에 터미널로 직접 명령 입력해 레이트 낮춤 — 해결 방법 자체를 찾는 것부터가 난관
- 동작하는 걸 눈으로 확인하기 전까지는 넘어가지 않는 성격

**ML Platform**
- KITTI·nuScenes 같은 실제 데이터셋을 목표로 파이프라인 처음부터 끝까지 직접 구현
- 5명 졸업이 달린 프로젝트 → 어떻게든 동작하는 결과물을 만들어야 한다는 책임감

**Operation Tool**
- 팀원: 텍스트로 보여주면 됨 → 본인: 계기판처럼, 직관적으로
- 아무리 작은 프로젝트도 디테일 포기 안 함
- LiDAR: Voxel 필터링으로 렌더링 부하 해결하면서 실시간 시각화 유지
- IMU: OpenGL 3D 차량 모델로 움직임 표현
- GPS 경로: HD Map 개념 없던 시절 → Kakao 온라인 맵에 실시간 마커 전송으로 해결

---

### P2 · 자율주행 대규모 데이터셋 구축 및 품질 검증 (2021~2022)

| 카테고리 | 근거 | 키워드 |
|---|---|---|
| Perception | 2D OD (YOLOv4·CenterNet2), 3D OD (Voxel R-CNN·PV R-CNN), Semantic Segmentation (EfficientPS·HRNet-OCR) 모델로 품질 검증, IoU·mAP 메트릭 직접 구현 | 3D detection, segmentation, deep learning |
| V&V | 1차(구조 정확도 100%) + 2차(딥러닝 GT 비교) 이중 검수 체계, JSON Schema 배치 검증 18가지 에러 타입, 알고리즘 성능 평가 99% 달성 | V&V, test case design, defect triage |
| Scenario / Test Infra | 교통사고 통계 기반 수집 시나리오 설계, 평가 파이프라인 도구 4종 직접 개발 (QEDiC·SYNCRO·acqHelper·json-validator), LOD 분류 알고리즘 | scenario editor, evaluation framework, test automation |
| ML Platform | 93만 프레임·13,160 scenes·110시간 수집 파이프라인 팀장 총괄, 멀티센서 시간 동기화 (SYNCRO), 저작권 등록 C-2023-005404 | data pipeline, dataset curation, dataset management |
| Operation Tool | QEDiC annotation 검증 도구, acqHelper 수집 메타데이터 자동 기록, CSV 에러 보고서 자동 생성 | annotation tool, logging, monitoring |

> ※ Perception은 모델 개발이 아니라 모델로 데이터 품질을 검증한 것 — 제한적으로 포함
> ※ Architecture 제외: 데이터 파이프라인 기획 수준이며 자율주행 시스템 아키텍처 설계로 보기 어려움
> ※ ML Platform은 dataset curation·data pipeline 맥락으로만 포함 (ML 학습 파이프라인·cloud infra 해당 없음)

#### 캐릭터라이제이션

**Perception**
- 클라우드소싱 라벨링의 시각 검수 한계 인식 → 사람 실수를 막을 수 없다는 문제의식에서 QEDiC 직접 개발
- 설계 요구사항 자체가 "의존성 최소화" → IoU·mAP·Semantic Segmentation 품질 점수를 라이브러리 없이 직접 수식 기반으로 구현
- Semantic Segmentation: 픽셀 바이 픽셀 계산 → 연산량 문제로 처리 속도 극단적으로 느림
- 두 모델의 예측 결과와 라벨링 값의 일치도를 합산하는 방식으로 품질 점수 설계

**V&V**
- 난이도 분류(LOD) 기준: IoU·mAP 값 기반으로 Easy/Moderate/Hard 분류
- 직관과 달리 일반도로 사고가 가장 많다는 통계 결과 → 데이터 기반으로 수용
- SS task 처리 3~4시간 (모델 학습 제외) → 직렬 구조로 설계한 본인 판단의 한계로 인식

**Scenario / Test Infra**
- 시나리오 기준이 없는 상황 → 경찰청 교통사고 통계를 기준으로 결정 (명확한 근거 없이는 결정하지 않는 태도)
- 도로 종류별·시간대별·날씨별 통계 비율 그대로 시나리오 설계
- AI 경진대회용 특수 시나리오 직접 설계: 낙하물·무단횡단·골목 튀어나오기 등
- 보행자 역할을 직접 수행하면서 데이터 수집

**ML Platform**
- 설정한 시나리오 비율 그대로 채우는 것이 원칙 — variation 유지 위해 수집일이 쌓일수록 더 멀리 나감
- 악천후 데이터: 폭우·짙은 안개 발생 시 새벽에 인천대교로 달려나가 수집 — 시나리오 비율을 맞춰야 하는데 다리 위 악천후는 타이밍을 놓치면 언제 또 올지 모르는 희귀 케이스
- 팀원 2명이서 운전 교대 — 이 프로젝트에서 운전을 배움

**Operation Tool**
- acqHelper: 시나리오를 세분화했지만 수집 현장에서 도로 종류·시간대·날씨·운전자를 매번 기록·기억하기 어려움 → 보조 운전자가 수집 시작 시 카테고리를 명확히 입력할 수 있도록 직접 개발
- SYNCRO: 차량 내장 수집 프로그램 오류 시 GPS 타임스탬프가 날아가면서 LiDAR·Camera 등 센서 데이터 순서가 어긋나는 문제 발생 → 시각화 기반으로 순서를 맞추는 보조 프로그램 직접 개발
- 현장에서 생긴 문제를 그냥 넘기지 않고 툴로 해결하는 방식

---

### P3 · AI 기반 데이터셋 자동 품질 평가 및 난이도 분류 (2023)

| 카테고리 | 근거 | 키워드 |
|---|---|---|
| Perception | Detectron2·YOLOv5·YOLOv7 앙상블, DeepLabv3+·HRNet Semantic Segmentation, Semi-Supervised Learning (CycleGAN·Pseudo Labeling·FixMatch·Entropy Minimization), 악천후(비·눈·안개·야간) 강건성 | PyTorch, segmentation, deep learning |
| V&V | AI 모델 기반 자동 데이터 클리닝 방법론, QAI 품질 지표 설계 (IoU·신뢰도·클래스 밸런스), 일반·악천후 데이터 포함 다양한 환경에서 적용 검증 | V&V, defect analysis, validation |
| Scenario / Test Infra | SSL 프레임워크 실험 설계, W&B 실험 추적, 자동화된 품질 평가 파이프라인 | evaluation framework, test automation |
| ML Platform | ReliableDataset — 자동 샘플 정제·IoU·신뢰도·클래스 밸런스 분석, PyQt5 GUI, 학습 데이터 자동 정제 파이프라인 | data pipeline, model eval, dataset curation |

> ※ Simulation 제외: 직접 시뮬레이션 환경 구축 경험 없음

#### 캐릭터라이제이션

**Perception**
- QEDiC(품질 확인)에서 멈추지 않고 "학습에 실제로 가치 있는 데이터를 만드는 것"으로 연구 확장
- Data-centric 관점: 더 적은 데이터로 더 좋은 모델 성능을 만들겠다는 목표
- 희소성 (객체 종류·크기) + precision + bbox IoU 조합으로 데이터 가치 점수화
- Ensemble: 구조·파라미터가 다른 모델 3개 × 4종류 + 평가 모델 1개 = 약 16개 모델 운용
- 학습 → 정제 → 학습 → 정제 반복 사이클 직접 설계·운용

**V&V**
- KITTI·nuScenes 같은 유명 데이터셋도 라벨링 오류가 의외로 많다는 것을 직접 데이터를 뜯어보면서 확인 → "모델이 좋아져봤자 데이터가 엉망이면 의미 없다"는 문제의식
- 사람의 시각 검수 없이 모델 스스로 고품질 데이터를 만들어내는 프레임워크 목표로 설정
- SSL 도입은 본인 아이디어 — "좋은 데이터로 학습 → 좋은 모델 → 더 좋은 데이터 필터링" 순환 구조를 직접 설계
- 난이도 분류(LOD) 고도화: IoU·mAP에 희소성(객체 종류·크기) 추가 → Easy/Moderate/Hard 재정의

**Scenario / Test Infra**
- 학습→정제 반복 사이클에서 데이터 상태 관리 (필터링 된 것·안 된 것·다음 학습용 분류) 가 핵심 병목
- 약 16개 모델의 학습 결과를 추적·관리하는 실험 구조 직접 설계

**ML Platform**
- Detectron2 라이브러리 내 4종류 모델 × 3개 변형 구조 + 평가 모델 1개 운용
- W&B로 실험 추적 — 모델 수가 많아질수록 실험 관리가 핵심 문제
- 순환 구조: keep할 데이터는 계속 남고, 버려질 데이터는 단계를 거칠수록 계속 걸러지는 파이프라인 직접 구축

---

> **P1→P2→P3 흐름 (자율주행 시스템으로 넘어가기 위한 발판)**
> P1: 센서 데이터를 미들웨어 없이 바닥부터 직접 다루는 경험 — "이해하지 못한 채로 쓰지 않겠다"는 태도의 시작
> P2: 그 경험을 바탕으로 대규모 자율주행 데이터 수집·검증 총괄 — 현장에서 생긴 문제를 툴로 해결하는 방식 확립
> P3: 검증을 사람 없이 AI로 자동화 — 데이터 품질 문제의 근본을 해결하는 연구로 확장
> → P4부터: 이 데이터가 올라갈 자율주행 시스템 전체로 넘어감

---

### P4 · Level 3 자율주행 시스템 구현 및 임시운행허가 취득 (2022)

| 카테고리 | 근거 | 키워드 |
|---|---|---|
| Behavior / Decision | TOR Error(센서·시스템·차선이탈) vs Normal(핸들·브레이크·가속·E-STOP) 이원화 설계, ACC 판단 로직, 방향지시등 기반 차선변경 판단 | behavior planning, decision logic, rule-based policy |
| Planning | ACC 알고리즘 (Cut-in/Cut-out 대응, 정체 시 완전정지), 차선변경 경로 계획, 곡률 기반 속도 감속 — OpenPilot 코드·알고리즘 참고 구현 | trajectory planning, path optimization, obstacle avoidance |
| Architecture | Level 3 전체 아키텍처 설계 (Sensing→Perception→Planning→Control→Safety→UI), 안전 시나리오 requirement 직접 설계 | software architecture, requirement analysis, interface design |
| Platform / Middleware | Xavier·NUVO·NUC 임베디드 구성, Python/ROS | embedded, IPC, middleware |
| ECU SW | 듀얼 CAN (CCAN 읽기·SCC 제어, 500kbps×2, hyundai_can.dbc) 직접 구현 | ECU, CAN/LIN/Ethernet |
| ADAS MCU SW | AEB·BSD·LDW 안전 기능 구현, TOR 시청각 알림 시스템 설계 | MCU SW, SoC |
| V&V | 단독주행 (차선유지·차선변경·곡률감속·이탈경고 등) · 대상차량연동 (ACC·BSD·AEB·등판로 정지 등) · 시스템체크 (센서 오류 감지·TOR) · UI · 기록 항목으로 구성된 세분화된 시나리오 체계 직접 설계, K-City·KIAPI 4회 공식 시험 통과 | V&V, test case design, regression test |
| 실차 / 현장 시험 | 국토교통부 자율주행 임시운행허가 취득, K-City·KIAPI 공식 시험 통과 | vehicle test, calibration, tuning, log analysis |
| Operation Tool | VACS (React·three.js·DeckGL 웹 UI), Visualization·Alert·Control 3모드, 실시간 센서 상태·모드·GPS 시각화, TDS-1 로그 기록 | dashboard, frontend, telemetry, logging |
| Functional Safety | AEB 자동긴급제동, BSD 사각지대감지, LDW 차선이탈경고, TOR 시청각 알림 시스템 | AEB, LKA, LFA, safety logic |

#### 캐릭터라이제이션

**Behavior / Decision**
- 국토부 기준을 그대로 따른 게 아니라 → 여러 기준을 동시에 만족하는 효율적인 시나리오를 직접 구성
- 점선/실선 조건 미처리로 곡선 실선 구간에서 차선변경 시도 → 실제 시험에서 발견하고 수정
- 상대차량 cut-in 타이밍·AEB 거리 등 시나리오 파라미터를 시험 반복하며 직접 튜닝

**Planning**
- OpenPilot의 실제 Planning 코드·알고리즘을 참고해서 구현 — 레퍼런스를 그대로 쓴 게 아니라 시나리오 요건에 맞게 적용
- 차로 중앙 정렬 문제 → 시험 중 직접 발견, 수정
- 급커브 구간: 자율주행으로 통과하기 너무 빡센 구간 → 안전상의 이유로 진입 전 TOR로 넘기는 로직 설계 (무조건 구현보다 안전 한계를 인정한 판단)
- 곡률 감속: 커브 진입 전 미리 감속 + 빠져나올 때 가속 — 스무스하게 통과하기 위해 곡률 예측 기반으로 구현
- 차로 끝단에서 공간이 있으면 오른쪽 차선변경 시도하는 문제 → 맵매칭으로 강제 차단
- merge 도로에서 깜빡이 없이 자연스럽게 합류하려는 문제 → 도로 유형 구분 + 교통 법규 준수 로직 세분화

**Architecture**
- Level 3 운전자 상호작용 요건을 아키텍처 requirement로 직접 번역 → UI·TOR·Safety를 독립 모듈로 분리 설계
- Xavier (Perception 처리) · NUVO (메인 PC, 통합) · NUC (UI 전용) — 역할별로 분리해 메모리 효율 확보
- 모듈 독립 분리 → 전체 구현 전에도 단위 기능 테스트 가능
- 통합 시 실행 순서 누락 문제 발생 → 도큐멘테이션·가이드라인 직접 작성으로 해결

**Platform / Middleware**
- Xavier·NUVO는 Ethernet으로 로컬 연결 → ROS master/slave IP 맞추는 것으로 해결
- NUC는 차량 앞쪽에 위치해 물리적 연결 불가 → 무선 통신으로 연결, ROS bridge 설정이 까다로웠음
- 로컬 연결 장치 내부 IP가 LiDAR IP와 충돌 → 네트워크 구조 직접 공부해서 해결

**ECU SW**
- DBC 파일 확보 후에도 SCC CAN 구현이 어려웠음 — checksum·parameter min/max 값 하나만 꼬여도 타이밍 오류 발생
- 보안사항이라 명확한 레퍼런스 없음 → 하나씩 직접 알아내는 방식으로 해결

**ADAS MCU SW**
- AEB·BSD·LDW 알고리즘 자체보다 "perception이 안 될 때 즉시 TOR로 전환"하는 판단 로직이 더 어려웠음
- AEB: 단순 ACC가 아닌 진짜 위급 상황 판단 — 최대 감속도 설정 + 실제 급정거 시나리오를 반복 실험해서 최적 파라미터 도출
- target 차량이 급격히 끼어들어 급정거하는 시나리오를 직접 반복 수행 → 파라미터 튜닝

**V&V**
- 단독주행·대상차량연동·시스템체크·UI·기록으로 구성된 세분화된 시나리오 체계를 국토부 기준 기반으로 직접 구성 → K-City·KIAPI 4회 반복 시험
- K-City 고속주회로 이용 비용 문제로 충분한 사전 테스트 불가 → 모든 경우의 수를 다 검증할 수 없는 상황에서 시험 진행
- 시험을 반복할수록 문제점 발견 → 해당 문제 수정 + 파생될 수 있는 문제까지 함께 고려하는 방식으로 개발
- 마지막 시험 즈음엔 걱정이 없어질 만큼 완성도를 높여나감
- 잘 되던 기능이 시험 당일 갑자기 안 되는 상황 (스피커 먹통 등) → 현장 대응 경험

**실차 / 현장 시험**
- 국토교통부 자율주행 임시운행허가 취득 — 공식 시험 통과
- 시험관이 뒷자리에 탑승해 실시간 평가 — 그 자리에서 오는 압박감을 직접 경험
- 시험 현장 돌발 상황 (상대차량 타이밍, 장비 오류) 직접 경험하고 대응
- 버전 업그레이드 때마다 직접 차에 이식해서 손으로 동작 확인

**Operation Tool**
- Level 3 운전자 상호작용 요건 → VACS 직접 개발 (React·three.js·DeckGL)
- 자율주행 on/off·속도·제한속도·센서 상태·TOR 알림을 단일 UI에서 운전자가 직접 확인·조작
- warning 중요도에 따라 색깔 구분 — 미감과 직관성 동시에 고려
- 자동차 제조사들의 알림음을 YouTube로 하나씩 확인 → 음의 종류·빠르기·속도까지 직접 선택 (기능이 되면 됐는데 굳이 더 한 것들)
- sensor·estop·system warning을 단일 warnDrop 함수로 통합 — 중복 제거하고 일관성 확보
- autopilot 진입 조건에 "모든 warning OFF" 강제 → 안전 우선 설계 판단
- 복수 warning 동시 발생 시 우선순위대로 알림 처리 (`setElseMessage`)
- 평가자가 시각적으로 검사하는 항목이라는 판단 → UI 완성도에 특히 신경 씀

**Functional Safety**
- AEB·BSD·LDW를 단순 기능이 아니라 국토부 안전 요건의 일부로 설계
- TOR Error/Normal 이원화 설계 이유: 센서·알고리즘 오류로 인한 TOR는 진짜 위험한 상황 → Error(심각) / 운전자가 직접 개입(핸들·액셀·브레이크)하는 경우는 Normal — 원인에 따라 운전자에게 다른 수준의 경고를 전달하기 위한 판단

---

### P5 · 모듈형 도심 자율주행 풀스택 구현 및 실도로 검증 (2023, 2025)

| 카테고리 | 근거 | 키워드 |
|---|---|---|
| Perception | 칼만 필터 기반 동적 장애물 추적 (10Hz), perception_manager, LiDAR track_box 기반 3축 필터링 (전방 120m·후방 40m·측면 2.5m), MarkerArray 퍼블리시 | tracking, calibration |
| Sensor Fusion | Camera·LiDAR·GNSS 멀티센서 통합 (Late Fusion), NovAtel OEM7 RTK-GNSS 실차 운용, pymap3d·utm 좌표 변환, Frenet 좌표계 | Kalman filter, state estimation, LiDAR fusion |
| Behavior / Decision | behavior_planner — 정지 차량 감지→차선변경+BSD 확인, 신호등·정지선·횡단보도·주차차량 회피, 방향지시등 기반 차선변경 판단 | behavior planning, decision logic, rule-based policy |
| Planning | Frenet Optimal Trajectory, Quintic Polynomial Planner, Cubic Spline, MicroLaneletGraph 경로 탐색, global/local planner 분리 | trajectory planning, path optimization, obstacle avoidance |
| Control | Pure Pursuit (속도 의존적 LFD), Adaptive PID, 종·횡방향 분리 제어, CAN 500kbps socketcan 차량 명령 | PID, lateral/longitudinal control |
| Architecture | 모듈 분리 설계 (perception·planning·control·safety·map), safety_manager 독립, simulator_interface 브리지 (SIL·실차 공용) | software architecture, module design, interface design |
| Platform / Middleware | CAN 500kbps socketcan, ROS Noetic, Python 100개+ 모듈, NovAtel OEM7 드라이버 연동 | embedded, middleware, IPC, driver |
| ECU SW | CAN 500kbps socketcan 차량 인터페이스, hyundai_can.dbc 기반 차량 명령 | ECU, CAN/LIN/Ethernet |
| ADAS MCU SW | ACC·ALC·FCW·LDW 기능 구현, safety_manager 독립 모듈, BSD 기반 차선변경 판단 | MCU SW, SoC |
| V&V | 송도 도심 2개 구역 실도로 검증, MORAI SIL 검증 후 실차 이관 | V&V, regression test |
| SIL / MIL / HIL | MORAI 시뮬레이터 SIL 검증 → 실차 이관 프로세스 | SIL, model-in-the-loop |
| 실차 / 현장 시험 | 송도 도심 공도 2개 구역 실도로 주행 검증, HD Map 기반 궤적 검증 | vehicle test, calibration, log analysis |
| Mapping / Localization | Lanelet2 (TileMap 0.01m), MicroLaneletGraph, HD Map (Shapefile 다중 레이어), NGII→Lanelet 변환 파이프라인 직접 개발, Frenet 좌표계 | HD map, map matching, pose estimation, point cloud |
| Operation Tool | PyQt5·PyOpenGL·PyQtGraph 실차·리플레이 공용 UI, Tkinter/Matplotlib 실시간 속도·조향·가속도 모니터링 | dashboard, frontend, telemetry, logging |
| Functional Safety | safety_manager 독립 모듈, ACC·ALC·FCW·LDW, BSD 기반 차선변경 판단 | AEB, LKA, LFA, safety logic |

#### 캐릭터라이제이션

**Perception**
- LiDAR 높이 문제 → 가까운 차량을 가끔 못 봄 — detection 불안정으로 앞차가 깜빡거리면 "차 없음"으로 판단해 가속 시도
- 차선변경 각도가 틀어지는 순간 LiDAR 인식 사각지대 발생 → 옆차선 차량 충돌 직전 경험
- 신호등 바로 아래 있을 때 카메라 각도 문제로 신호 미인식 → 적색 신호에 진입 시도

**Sensor Fusion**
- Perception 결과만 던져주는 구조 → 내 차로에 직접 써야 하는 정보가 뭔지는 본인이 직접 판단·매핑해야 했음
- HD Map 신호등 링킹: 완전한 해결책 없음 → bounding box 크기(x1·y1·x2·y2)로 가장 가까운 신호등을 우리 신호로 판단하는 방식으로 처리 (주먹구구식이지만 실제로 동작)

**Behavior / Decision**
- 고속도로(직진만) → 도심(신호등·보행자·교차로·우회전·좌회전·갓길 주정차·좌회전 신호 대기 등) 로 넘어오면서 고려사항이 폭발적으로 늘어남
- TOR 후 운전자·시스템 모두 제어권 인지 못해 제어가 풀린 채 도로 활주한 경험 → 제어권 전환 로직의 중요성 직접 체감
- 적색 신호 감속: 너무 멀리서 감속하면 뒷차 방해, 너무 가까이서 급정거하면 승차감 저하 → 반복 시도로 최적 감속 알고리즘 설계
- 갓길 차량 회피: 직진 중에는 그나마 인식 가능 → 좌우회전 직후 바로 앞에 정차 차량이 있는 경우 인식·회피 거리 모두 부족 → 충돌 직전 경험, 해당 케이스는 보조 운전자 개입으로 처리

**Planning**
- HD Map 오류로 교차로·좌우회전 노드 연관이 꼬여있음 → Lanelet 구조 직접 재구성 (다다음 노드까지 연관 확장, 좌우 이웃 연관 전부 수동 설정)
- 목적지까지의 Global Path: 각 노드를 A*·Dijkstra로 탐색해 구현
- Global Path의 단위가 커서 그대로 따라가면 제어가 뚝뚝 끊김 → MicroLanelet으로 세분화 + 일정 길이로 잘라 Local Path 생성 + Polynomial Smoothing 적용
- Frenet 좌표계: LiDAR 객체가 절대 좌표로 나오기 때문에 경로에 투영해 SD 좌표로 변환 → 내가 봐야 하는 객체인지 무시해도 되는 객체인지 필터링
- MicroLanelet·Frenet은 선배 코드를 기반으로 도심 환경에 맞게 대폭 업그레이드
- 기존 코드가 고속도로·직진 위주 → 다른 차로와의 연관을 거의 고려 안 함 → 차로 간 연관 로직 전면 보강
- HD Map 노드 연관 오류로 역주행 코스가 생성되는 문제 발생 → 직접 발견하고 수정
- 차선변경 타이밍에 뒤차 감지 실패 → 교통 흐름 방해 경험 반복 → 차선변경 안전 판단 로직 보완

**Control**
- Pure Pursuit LFD를 속도 의존적으로 만든 이유: 고정값이면 곡선·차선변경 시 steer가 제대로 꺾이지 않아 차선변경 실패 / 고속에서 lookahead가 너무 가까우면 차가 확 흔들려 위험 → 속도에 따라 더 멀리 보도록 설계
- Adaptive PID 선택 이유: 일반 PID는 목표속도 도달 순간 oscillation 발생 → 특히 전기차는 가감속이 빨라 승차감 저해 심함 → 이력 기반으로 학습하는 Adaptive PID로 해결
- 곡선·좌우회전에서 문제 → planning에서 곡률 확인해 목표속도 조정하는 방식으로 보완
- 차량 플랫폼이 Niro→Ioniq5로 바뀌면서 CAN 파싱 전면 재작성

**Architecture**
- 모듈 독립 분리 → 단위 기능 테스트 가능 (전체 구현 전에도)
- 통합 시 실행 순서 누락 문제 발생 → 도큐멘테이션·가이드라인 직접 작성으로 해결
- Perception 모델 개발 제외한 전 모듈 (알고리즘 설계·구현·통합·CAN) 직접 담당

**Platform / Middleware**
- 모듈이 늘어날수록 subscribe 토픽이 폭발적으로 증가 (한 파일에 50줄) → messaging 모듈 직접 개발해 모든 메시지를 중앙에서 관리
- 기능별 커스텀 메시지 설계 → 각 독립 모듈은 sync된 메시지만 받도록 구조화
- 센서별 출력 타이밍이 달라 sync 문제 존재 → 크리티컬하지 않아 최소 Hz인 LiDAR 기준으로 맞춤
- CAN 500kbps socketcan 기반 Ioniq5 차량 인터페이스 구현

**ECU SW**
- Ioniq5 CAN DBC가 Niro와 완전히 달라 파싱 부분 전면 재작성
- 차량 플랫폼마다 CAN 구조가 다르다는 것을 직접 경험

**ADAS MCU SW**
- ALC: HD Map 차로 중앙 + RTK-GNSS 10cm 이하 오차 → 패스만 잘 그려지면 크게 문제없었음
- ACC·FCW: detection blinking 문제 → "한번 0km/h가 됐으면 다음 객체가 N번 이상 안 들어와야 진짜 없어진 것"으로 조건을 복잡하고 세세하게 설계
- 신호등도 동일한 방식 적용 → 늦게 출발하는 경향 발생 (안전 우선 판단)
- LDW: HD Map + RTK 조합으로 거의 문제 없었음

**V&V**
- 3단계 검증 체계: ① ROS 기반 간이 시뮬레이터 (알고리즘·UI 동작 확인) → ② MORAI (obstacle 생성·신호등 변화 등 고도화된 시나리오) → ③ 실차 field 테스트
- 여러 명이 각자 시나리오를 만들어서 크리티컬한 이슈 없을 때만 다음 단계로 이관
- 실도로 검증: LiDAR 사각지대·신호 미인식·제어권 전환 오류 등 실제 위험 상황 직접 경험하며 반복 수정

**SIL / MIL / HIL**
- MORAI 차량 거동을 실제 차 거동과 최대한 비슷하게 세팅해서 제어값 검증
- 탑승 인원·도로 상태에 따라 거동이 달라져 시뮬레이터 결과가 실차에서 그대로 재현 안 됨
- 실제 테스트 지역(송도 도심)을 MORAI에서 정확히 재현할 수 없어 한계 존재

**실차 / 현장 시험**
- 보통 3명 출동 (상대차 시나리오 필요 시 4명) — 본인은 보조운전자 포지션
- 현장에서의 역할: 시스템 on/off, 오류 발생 즉시 위치 파악·수정, 로그 수집·기록·메모
- 운전자는 반사신경이 빠른 사람으로 배치 — 차가 예상대로 안 움직일 때 (갓길 주정차·트럭·버스 등 특수 차량 미인식) 즉각 대처 필요
- 송도 도심 공도 실도로 주행 — LiDAR 사각지대·신호 미인식·제어권 전환 오류 등 다수의 실제 위험 상황 직접 경험

**Mapping / Localization**
- HD Map이 "정밀지도"임에도 차로·차선·이웃 노드 정보가 틀리거나 꼬여있음 → 직접 지도 수정, 일부 구역은 거의 새로 그림
- 코드에서도 구조체 보정 작업 병행
- NGII 포맷 HD Map은 lane 간 연관성 없이 구역만 스케치 → 노드·waypoint·lane 간 adjacent·predecessor·successor·left·right 연결성을 Lanelet 구조로 직접 변환하는 파이프라인 개발 (NGIIparser.py·ngii2lanelet.py·ngii_converter.py)

**Operation Tool**
- 실차·리플레이 공용 UI로 통합한 이유 → 같은 알고리즘으로 로컬에서 UI·알고리즘 오류 확인 후 실제 프로그램에 바로 반영 — 작업을 두 번 할 걸 하나로 줄이는 설계 판단
- RViz를 Qt에 이식해 HD Map·차량 위치·경로·장애물(Late Fusion 결과 marker) 시각화
- 속도·조향 실시간 그래프, decision 결과 로그 매 초 출력 (올바른 판단을 했는지 확인용)
- 가장 가까운 객체까지 거리·신호등까지 거리·교차로까지 거리·현재 차로 방향 정보 등 표시

**Functional Safety**
- safety_manager 독립 모듈로 분리한 이유 → 다른 모듈이 죽어도 안전 상태 확인은 독립적으로 계속 돌아가야 하기 때문

---

### P6 · Level 4 고속 트랙 무인 자율주행 시스템 개발 (2024)

| 카테고리 | 근거 | 키워드 |
|---|---|---|
| Sensor Fusion | LiDAR 기반 장애물 감지·추적 결과 수신 (Late Fusion), 적응형 노이즈 조정, 칼만 필터 상태 추정 | Kalman filter, state estimation, LiDAR fusion |
| Behavior / Decision | 레인별 주행 전략 분리, 추월 판단 로직, 곡률 기반 속도 감속 판단 | behavior planning, decision logic, scenario reasoning |
| Planning | 곡률 제약 경로 생성, 레인별 경로 전략, 차선변경 가능성 매트릭스 | trajectory planning, path optimization, obstacle avoidance |
| Control | Adaptive PID (이력 기반 학습·Jerk-aware 가감속, 최대 가속 2m/s²·제동 5.9m/s²), Pure Pursuit (레인별 속도 의존적 LFD 다항식 3종), 50Hz 제어 루프 | MPC, PID, lateral/longitudinal control, control theory |
| Architecture | Level 4 무인 자율주행 시스템 설계, 레인별 전략 분리 구조, 우천 환경 안정성 설계, 50Hz 실시간 루프 구조 | software architecture, module design |
| Platform / Middleware | Python/ROS, CAN 인터페이스, 50Hz 실시간 제어 루프, GPS RTK fix 불안정 대응, 과열 환경 대응, LiDAR IP 충돌 해결 | embedded, middleware, driver |
| ECU SW | CAN 인터페이스 기반 차량 제어 명령, Avante CN7 DBC 파싱·디코딩, CAN 스레드 독립 설계, 관제센터 통신값 CAN 수신 | ECU, CAN/LIN/Ethernet |
| V&V | 우천 100km/h 2시간 무인주행 달성, 총 주행거리 약 129.2km, 산업통상자원부 장관상·상금 3천만원 | V&V, regression test |
| 실차 / 현장 시험 | KIAPI 고속 주회로 우천 환경 실차 시험, 2시간 연속 무인주행·총 129.2km | vehicle test, tuning, log analysis |
| Mapping / Localization | 국토정보플랫폼 공개 HD Map 수정·재도면 (pit-in/out·주행구역·차선정보·급곡률 구간), 타일 기반 공간 인덱싱, 차선변경 가능성 매트릭스 | HD map, map matching |
| Operation Tool | PyQt5 실시간 대시보드, 경로·속도·조향 시각화, 모듈별 on/off 개별 제어 | dashboard, frontend, telemetry |

#### 캐릭터라이제이션

**Sensor Fusion**
- 비 올 때 LiDAR 인식 급격히 저하 → 객체 blinking 문제 발생
- 해결 1: 한번 detection된 객체는 일정 시간 유지하는 로직 적용
- 해결 2: 카메라 인식 결과를 Late Fusion 방식으로 보조 활용 — "카메라가 차량 인식하면 전방에 차 있다고 판단"하는 로직 설계로 안전성 확보
- 마지막 바퀴에서 후방 1차선 차량이 빠르게 접근 + 우리 차량이 곡선 빠져나오면서 살짝 밖으로 → 후방 차량 회피 로직 없었음 → 아찔한 상황 경험, 대회 후 데이터로 확인

**Behavior / Decision**
- 레인별 주행 전략 분리 이유: KIAPI 도로가 차로별 기울기가 다름 (1차선 100km/h 이상, 2차선 80km/h, 3차선 평지) → 차로별 최적 속도·전략이 달라짐
- 대회 당일 팀원들이 속도 높이자고 했지만 거절 → "제대로 테스트 안 해본 건 하지 않겠다"는 판단 유지
- 속도 올렸던 3팀이 경기 재개 3분 만에 연쇄 사고 → 검증된 것만 하겠다는 판단이 결과로 이어짐

**Planning**
- 다른 차량들이 차선 중앙을 물고 달리는 경우 많음 → 우리 차는 HD Map waypoint 기반이라 정확히 차로 중앙 주행 → Frenet 횡방향 필터링이 핵심 문제
- Frenet 횡방향 너무 넓으면: 옆 차로 차량까지 봐서 소극적 주행 / 너무 좁으면: 살짝 걸쳐있는 차량 못 봐서 후방 추돌 위험
- 해결: Local path trimming 후 obstacle 파악 → 횡방향으로 graph node 여러 개 생성 → weight 가장 적은 노드 선택 (직진 기본, 장애물 있으면 반대방향으로 회피)
- 고속에서 LiDAR 최대 130m 인식 → 곡선 도로에서는 각도 문제로 40~50m로 줄어듦 → 속도가 인식 거리를 초과하면 무조건 충돌 → 곡선 진입 전 속도 감속으로 대응
- 레인별 LFD 다항식 3종 설계

**Control**
- Adaptive PID + Pure Pursuit LFD: 반복 주행하며 감으로 파라미터 익혀서 수정·주행 반복
- generalization 뒤로 제쳐두고 "이 도로에서만은 확실하게" — 대회 특성상 도로가 정형화되어 있어 가능한 전략
- 차가 폐차된 후 새 차로 1주 반 만에 이전 수준까지 복구

**Architecture**
- 50Hz 실시간 루프: CAN 값에 맞추기 위해 타이트하게 설정 — 타임이 비는 순간을 최대한 놓치지 않기 위한 판단
- 레인별 전략·속도 분리 구조 — 차로별 기울기·속도 제한이 달라 레인 단위로 분리 설계

**Platform / Middleware**
- GPS가 강제로 배정된 장비라 RTK fix가 안 되는 경우 빈번 → 완전 GPS+HD Map 기반 시스템이라 위치 오류 = 대형 사고로 직결
- 대구 가을 대기온도에서 트렁크 밀폐로 내부 35도 → 컴퓨터·LiDAR 과열 경고 반복 → 뒷자리 시트 제거해 공기 순환 확보

**ECU SW**
- Avante CN7 DBC가 Ioniq5와 완전히 달라 파싱·디코딩 전면 재작성
- CAN 스레드를 견고하게 설계 — CAN이 죽어도 다른 모듈은 계속 동작하도록 분리
- CAN 오류는 무조건 디버깅해서 수정 — CAN이 맛가면 시스템 전체가 끝나기 때문
- 관제센터 통신값도 CAN으로 수신 → 정확한 파싱 필수

**V&V**
- 1월 준비 시작 → 5월 차량 개조 → 6월 첫 테스트 → 차량 사고·폐차 → 7월 중순 새 차 → 1주 반 만에 복구 → 8월 1차 예선 통과 → 10월 대회 본선
- 우천 100km/h 2시간 무인주행 달성, 총 주행거리 약 129.2km, 산업통상자원부 장관상·상금 3천만원

**실차 / 현장 시험**
- KIAPI 고속 주회로 — 비 오는 환경에서도 속도 유지하며 2시간 연속 무인주행
- 차량 파편·유리조각 구간: 강제 정지하면 실격 → 그대로 통과, 피트인 후 점검 → 이상 없음 확인 후 재주행
- 5등 → 3팀 연쇄 사고 탈락 → 최종 2등 (준우승)

**Mapping / Localization**
- 국토정보플랫폼 공개 HD Map 사용 — 오래된 자료라 수정 필요
- pit-in/out zone 신규 구역, 주행 금지·허용 구역 오류, 점선↔실선 오류 등 전면 수정
- 고속 주회로 양 끝 급곡률·기울어진 구간이 제대로 그려져 있지 않아 옆차선 침범 문제 → 직접 재도면

**Operation Tool**
- 대회용 UI: 예쁜 것보다 기능 위주 — 한 화면에 모든 제어값·로그값이 보이도록 구성
- 모듈별 동작을 세분화해서 개별 on/off 가능하도록 설계 — 현장에서 빠른 디버깅 가능

---

### P7 · 5G-NR V2X 협력 자율주행 R&D 및 실도로 검증 (2023~2025)

| 카테고리 | 근거 | 키워드 |
|---|---|---|
| Perception | Camera+LiDAR 객체 감지 결과를 Late Fusion 방식으로 수신·통합, V2V 공유 정보 (Type·Position·Pose·ID·Confidence·Velocity) | 3D detection, tracking |
| Sensor Fusion | Camera+LiDAR Late Fusion 결과 기반 객체 정보 공유, Frenet 5-레인 기하학적 필터링, 좌표 변환 (Frenet·pymap3d) | Kalman filter, LiDAR fusion, state estimation |
| Behavior / Decision | CLC Accept/Reject 판단 (안전거리 기반), ETrA 긴급 상황 대응 판단, TTC 기반 위험 판단 | behavior planning, decision logic, scenario reasoning |
| Planning | CLC 협력 차선변경 궤적 생성, ETrA 회피 궤적 생성·V2V 전송, Frenet+Cubic Spline 경로 계획 | trajectory planning, path optimization, obstacle avoidance |
| Control | Pure Pursuit + Adaptive PID, CAN 100Hz 차량 제어 명령 | PID, lateral/longitudinal control |
| Architecture | V2X 협력주행 아키텍처 3개년 총괄 설계, 비동기 멀티스레드 (메인 10Hz·V2X 100Hz·CAN 100Hz), 4모듈 분리 구조 | software architecture, module design, interface design |
| Platform / Middleware | SAE J2735 100+개 메시지, 커스텀 메시지 (CPM·MCM-like), 180Hz Tx·200Hz Rx, GNSS UTC 동기화 ≤2ms, ROS Noetic | embedded, middleware, IPC, driver |
| ECU SW | CAN 100Hz 차량 제어, GNSS UTC 타임스탬프 동기화 ≤2ms | ECU, CAN/LIN/Ethernet |
| V2X | SAE J2735 100+개 메시지 처리, 커스텀 메시지 설계 (CPM·MCM-like), 180Hz Tx·200Hz Rx 실운용, OBU 기반 실차 V2X 통신 | V2X, C-V2X, communication security, integrity verification |
| V&V | 실도로 4곳 (K-City·KIAPI·영종도·송도), 6개 시나리오, Ioniq5+Avante CN7 2대 협력 검증, IEEE ITSC 2025 구두발표, T-ITS·OJ-ITS 1저자 투고 중 | V&V, test case design, defect analysis |
| 실차 / 현장 시험 | K-City·KIAPI·영종도·송도 4곳 공도·시험장 실차 검증, 로그 데이터 수집·분석 | vehicle test, calibration, tuning, log analysis |
| Scenario / Test Infra | WC vs WOC 비교 실험 설계, 로그 데이터 수집 프로그램 직접 개발, 통신 성능 분석 (PDR·지연·지터), CLM 알고리즘 특허 출원 기여 (업체 주도, 알고리즘 제공) | test automation, evaluation framework, scenario editor |
| Mapping / Localization | Lanelet2 경로계획, RTK-GNSS/INS 실차 운용, Frenet 좌표 변환·pymap3d | HD map, map matching, pose estimation |
| Functional Safety | ETrA 긴급 궤적 정렬, TTC 기반 충돌 방지, 협력 긴급 대응 알고리즘 | AEB, safety logic |

#### 캐릭터라이제이션

**Perception**
- Late Fusion으로 수신한 객체 정보를 내 차로 기준으로 판단·매핑하는 로직 직접 설계
- LiDAR를 끈 상태에서 V2X로 수신한 상대 차량 위치가 맵에 뜨는 것을 직접 확인 → "LiDAR 없이 다른 차가 맵에 보인다" — V2X의 가치를 처음 실감한 순간

**Sensor Fusion**
- Camera+LiDAR Late Fusion 결과를 V2V로 공유 — 상대 차량의 perception 결과를 내 시스템에서 활용
- V2X 데이터는 통신 지연 + 로컬 처리 시간으로 인해 과거 시점 데이터 → LiDAR와 약 0.1m 위치 오차 발생
- 단, V2X 데이터는 GPS 기반 절대 좌표라 위치 정확도 자체는 높음 — LiDAR가 추측하는 속도·헤딩(prediction) 대비 V2X 정확도가 오히려 더 높은 경우 있음
- Frenet 5-레인 기하학적 필터링으로 공유 객체 중 관련 있는 것만 선별

**Behavior / Decision**
- CLC Accept/Reject 판단: 상대 차량 path 기반으로 합류 수락·거절 결정 — 시작 위치·속도가 조금만 달라져도 결과가 달라짐 → 일반화를 위해 속도·거리 의존적으로 알고리즘 반복 수정
- 좁은 간격으로 달릴 때 앞 차가 갑자기 멈추면 충돌 → ego차 앞 비상정지 차량 인식 실패 시 테스터 운전자가 수동 회피

**Planning**
- 협력 주행 테스트 시 LiDAR 객체 인식 데이터를 input으로 받지 않음 → V2V로 오는 차량 위치 데이터만으로 주행 ("깜깜이 모드") — V2X만으로 협력이 가능한지 검증하기 위한 의도적 설계
- CLC: 차선변경 path를 먼저 생성 → 상대에게 전송해 허락 요청 → 수락이면 차선변경, 거절이면 직진 유지 — blinker 신호로 여유시간 확보
- ETrA: 앞 차량의 비상궤적을 차간 거리에 따라 다르게 생성 — state machine 기반 설계

**Control**
- 협력 모드에서 수락/거절 상황에 따라 속도 조정 — TARGET이 거절 시 속도를 높여 빨리 통과해 EGO의 재시도 기회 확보 / EGO 차선변경 시 TARGET이 속도 낮춰 안전하게 진입 공간 확보
- 단순 경로 추종이 아니라 상대 차량의 협력 상태에 따라 제어값이 달라지는 구조

**Architecture**
- 3개년 총괄 설계 — 주제만 받고 usecase·scenario·구현·테스트·시연·발표·자료·데이터셋까지 전부 직접 담당
- 표준 (3GPP TS 22.186) 기반으로 usecase·scenario 직접 설계 — 근거 있는 구조로 만들기 위함
- 매년 장치 업그레이드로 통신 모듈 거의 전면 재작성 → planning·control은 기존 코드 재사용, CLC·ETrA 알고리즘만 신규 추가하는 방식으로 유지

**Platform / Middleware**
- 통신 모듈: 장치 업그레이드마다 전면 재작성 — AI 활용해 memset 등 경량화로 효율적으로 개선
- CAN 100Hz 차량 제어, GNSS UTC 동기화 ≤2ms

**ECU SW**
- 두 차량 (Ioniq5·Avante CN7) 에 동일 프로그램 이식 → 차량 ID에 따라 다른 CAN 프로그램이 돌아가야 함 → DBC를 구조체로 만들어 차량 ID 기반으로 자동 parsing·decoding되도록 자동화
- 이미 개발된 CAN 코드 재활용 — 새로운 차량별 구현 없이 구조체 기반으로 통일성 확보

**V2X**
- 커스텀 메시지 설계 이유: 표준 J2735 라이브러리가 C 전용이라 복잡 + OBU 프로토타입 용량 한계로 표준 메시지 전체 송수신 불가 → 다른 표준들의 메시지 구조를 참조해서 필요한 정보만 compact하게 설계
- 180Hz Tx·200Hz Rx로 최대 전송한 이유: packet rate 87% 수준 → OBU 허용 최대로 보내서 손실 최소화
- 통신 끊기면 실험 종료 — 애초에 "통신이 강건하다"는 가정 하에 설계, 불안정 대응은 후속 연구로

**V&V**
- 1개년 평가 만점 달성 — 구현·서류·테스트·영상 작업까지 전부 직접 담당한 결과
- 최종 시연회: IITP·국토부 관계자 앞에서 6개 시나리오를 차량 2대 자율주행으로 완벽하게 시연
- 실도로 4곳 (K-City·KIAPI·영종도·송도), Ioniq5+Avante CN7 2대 협력 검증

**실차 / 현장 시험**
- 송도 공도: 차량 많고 저속 테스트 → 교통 방해 심함 → 영종도 개발 중단 리조트 단지로 이동 (realistic은 떨어지지만 방해 없음)
- K-City·KIAPI: 비용 문제로 시연회·영상 촬영 때만 사용 → 최대 3대 차량 점유로 초기 세팅 시간 오래 걸림
- 차량 3대까지 운용 — 시험장에서 유턴·후진 불가 → 항상 같은 위치에서 재세팅 필요

**Scenario / Test Infra**
- 3GPP 표준 참고해서 usecase·scenario 직접 설계 — 6개 시나리오 (CLC 3개 + ETrA 3개) 전부 본인이 기획
- 로그 데이터 수집 프로그램 직접 개발, WC vs WOC 비교 실험 설계
- 통신 성능 분석 (PDR·지연·지터) 직접 수행
- CLC 알고리즘 특허 출원 기여 — 업체 주도로 출원했지만 본인이 설계한 알고리즘이 핵심 내용 (CLM 통과, ETrA 검토 중)

**Mapping / Localization**
- HD Map은 경로 생성·목표 속도 설정 용도로만 사용 — 협력 알고리즘 자체에는 맵 정보 미포함
- Lanelet2 경로계획, RTK-GNSS/INS 실차 운용

**Functional Safety**
- ETrA 핵심 문제: 두 차량이 동시에 회피하면 서로 충돌 가능 → 차간 거리 정보 기반으로 회피 방향을 다르게 설계 (거리에 따라 Translation, Translation+Reflection 등 정렬 방법 분기)
- 같은 차로 앞뒤: 차간 거리에 따라 종방향 당김 또는 종방향+횡방향 반전 정렬
- 옆 차선 나란히: 차간 거리가 가까우면 상대 차량이 옆 차선으로 비켜주는 로직 — 차간 거리 정보 + 차로 정보 동시 활용
- TTC 기반 충돌 방지 판단

---

### P8 · V2V 협력 자율주행 비교 프로파일링 프레임워크 (2025)

| 카테고리 | 근거 | 키워드 |
|---|---|---|
| Behavior / Decision | CLM+ETrA 협력 주행 알고리즘 실차 검증, V2V 정보이득이 주행 의사결정에 미치는 영향 정량화, Cooperative MRM (Fault Detection→CA Selection→e-Maneuver) | behavior planning, decision logic, scenario reasoning |
| Architecture | CPF 3축 프레임워크 설계 (Axis A: 입력품질·통신채널 / Axis B: 정보이득 ΔH / Axis C: 주행성능), CoDrive 시스템 (CLM+ETrA 통합), 정보이득→주행성능 연결 구조 | software architecture, requirement analysis |
| V&V | CPF 3축 비교 평가, WC vs WOC 대조 실험, 36개 테스트 케이스, Headway violation 49% 감소·안전거리 37% 증가·긴급회피거리 38% 증가 | V&V, test case design, regression test, defect analysis |
| 실차 / 현장 시험 | 실차 2대·영종도·KIAPI 실도로 검증, Sampling rate 11.1Hz·jitter 1.46ms·valid data 95.5% 통신 품질 측정 | vehicle test, calibration, log analysis |
| Scenario / Test Infra | CoDrive-MLF 다층 평가 파이프라인, 엔트로피 기반 정보이득 ΔH 정량화, 통신 성능 분석 프레임워크 | evaluation framework, test automation, scenario editor |

#### 캐릭터라이제이션

**Behavior / Decision**
- 연구 출발점: "협력 주행이 좋다는데 — 왜? 얼마나? 뭐에 비교해서?" → 정량화할 수 없으면 주장이 안 된다는 문제의식
- WC vs WOC 대조 실험 설계: 상대속도 조합을 다르게 해서 다양한 조건을 커버 — 협력·비협력 양쪽 모두 성공한 케이스만 유효 데이터로 선별
- Headway violation 지표: 예상 밖의 결과 — timestep 단위로 쪼개서 계산하는 방식이었기 때문 / 안전거리·긴급회피거리 향상은 예상 범위

**Architecture**
- CPF 3축 설계 이유: 주행 결과를 정량화하려면 "왜 좋아졌냐"를 알아야 → 데이터 흐름을 역산해서 인과관계 도출
  - Axis C (주행성능) ← Axis B (정보이득) ← Axis A (입력 품질)
- 3개년 V2X 과제·자율주행 경험을 응용 개발에서 정량 검증 프레임워크 설계로 확장한 연구
- 정보이득 정량화 핵심 문제: 서로 다른 perception 방법에서 공평하게 정보이득을 뽑아내는 기준이 필요 → EKF 선택 이유: fusion 도구가 아니라 두 인식 방법을 공통된 상태 추정값으로 통합해 GT와 동일 기준으로 비교하기 위함
- CPF 활용 목적: 병목이 통신인지·인지인지·제어인지 찾아낼 수 있는 프레임워크 → 다음 시스템 설계 시 어디에 집중해야 하는지 판단 가능

**V&V**
- 협력 vs 비협력이 완벽히 같은 조건에서 테스트해야 함 → 실험 도로에서 시작 위치 정확한 세팅이 핵심 난관
- 같은 프로그램을 두 차량에 이식 + 두 모드 (협력·비협력) 모두 테스트 → 세팅 시간이 배로 걸림
- 시뮬레이션에서 잘 돼도 실차에서 안 되는 경우 반복 → 두 차량·두 모드 모두에서 검증해야 해서 고통 배가
- 결과: Headway violation 49% 감소·안전거리 37% 증가·긴급회피거리 38% 증가

**실차 / 현장 시험**
- 차 한 대가 안 되면 all stop — 겨우 고치면 다른 차가 또 안 됨 → 두 차 동시 정상 동작 유지가 핵심 난관
- 영종도: 초기엔 문제없었으나 근처 군사기지 공사 이후 GPS jamming 발생 → 이미 그곳에 맵 구축·테스트케이스 설계 완료한 상태 → jamming 발생 시 GPS 복구까지 오래 걸림, 시스템 재부팅·차량 재시동·통신 재설정 등 복잡한 복구 과정 반복
- 통신이 날씨·안테나 위치에 따라 들쭉날쭉 — 어떤 날은 완벽, 어떤 날은 원인 불명으로 연구실 복귀
- Sampling rate 11.1Hz·jitter 1.46ms·valid data 95.5% 통신 품질 측정

**Scenario / Test Infra**
- CLM 4개·ETrA 4개 시나리오 × 상대속도 조합 → 36개 테스트 케이스 구성
- 협력·비협력 양쪽 모두 성공한 케이스만 유효 데이터로 선별 — 엄격한 기준으로 귀한 데이터

---

## 크로스 프로젝트 패턴 메모

> 개별 프로젝트에 흩어져있지만, 자소서·포트폴리오에서 하나로 묶어 쓸 수 있는 반복 패턴들

**① 다양한 차량 플랫폼 CAN 직접 구현**
- P1: DBC 없이 hex raw CAN byte 단위 역추적 (현대 차량)
- P4: 듀얼 CAN (CCAN 읽기·SCC 제어), checksum·min/max 직접 알아냄 (Niro)
- P5: Ioniq5 DBC 전면 재작성
- P6: Avante CN7 DBC 전면 재작성 + CAN 스레드 독립화 + 관제센터 CAN 수신
- P7: 두 차량 (Ioniq5·Avante CN7) 동일 프로그램 이식 → 차량 ID 기반 자동 parsing 구조체 설계
- **키워드**: 다양한 차량 플랫폼 CAN 구현 경험, 차종별 DBC 역추적·재작성, 차량 통신 인터페이스 설계

**② 현장 문제를 툴로 해결하는 방식**
- P1: IMU 레이트 문제 → GPS 터미널 직접 명령 / Kakao 맵 마커 전송으로 시각화 해결
- P2: 수집 메타데이터 기록 문제 → acqHelper 개발 / 타임스탬프 오류 → SYNCRO 개발
- P5: ROS 토픽 폭발 → messaging 모듈 개발 / 실차·리플레이 공용 UI 통합
- P6: 모듈별 on/off UI 개발로 현장 디버깅 속도 향상
- **키워드**: 문제 발생 시 툴로 해결, 현장 운용 경험, 자동화 도구 개발

**③ 검증된 것만 하겠다는 판단**
- P4: 비용 문제로 충분한 사전 테스트 불가 → 반복 수정으로 완성도 높임
- P6: 대회 당일 팀원들 속도 높이자고 했지만 거절 → 3팀 연쇄 사고, 본인 2등
- P8: 협력·비협력 양쪽 모두 성공한 케이스만 유효 데이터로 선별
- **키워드**: 안전 기반 판단, 검증 우선 개발, 리스크 관리

**④ 근거 없이 결정하지 않는 태도**
- P2: 교통사고 통계 기반으로 시나리오 설계
- P4: 국토부 기준을 requirement로 번역해서 아키텍처 설계
- P7: 3GPP 표준 기반으로 usecase·scenario 설계
- P8: 정량화할 수 없으면 주장이 안 된다는 문제의식 → CPF 설계
- **키워드**: 데이터 기반 의사결정, 표준 기반 설계, 근거 있는 구조
