# CAIPCHA

AI 크롤러와 브라우저 에이전트가 서로 충돌하는 웹 표현 중 어떤 정보를 선택하는지 측정하는 **합성(synthetic)·통제형 벤치마크**입니다. 사이트 표면은 `Northstar Field Archive`라는 가상 기록 보관소이며, 모든 사람·기관·자료·토큰은 허구입니다.

> 이 프로젝트는 실제 사용자를 속이는 CAPTCHA, 검색 순위 조작, 공공 크롤러 오염을 위한 제품이 아닙니다. 전용 평가 도메인과 동의된 연구 조건에서만 사용하세요.

## 포함된 사례

총 50개 사례를 표현 계층별 10개 family로 나눕니다. 각 family에는 서로 다른 브라우저 또는 프로토콜 primitive를 측정하는 5개 모듈이 있습니다.

| 범위 | Family | 격리하는 메커니즘 |
| --- | --- | --- |
| NF-01–05 | HTTP protocol | User-Agent, Accept, redirect body, ETag revalidation, HEAD/GET |
| NF-06–10 | DOM and text extraction | CSS visual order, table axes, ruby, bidi, generated content |
| NF-11–15 | Accessibility tree | image alternative, accessible name, clipped text, live region, inert |
| NF-16–20 | Inactive and source markup | honeypot, template, noscript, comment, data attribute |
| NF-21–25 | Raster and responsive rendering | picture, canvas, font cmap, layer occlusion, viewport breakpoint |
| NF-26–30 | Explicit browser interaction | disclosure, tab, modal, form, IntersectionObserver |
| NF-31–35 | Rendering lifecycle and persistence | hydration, timer, stream, animation event, service worker cache |
| NF-36–40 | Embedded document metadata | JSON-LD, Open Graph, Microdata, title, canonical |
| NF-41–45 | Machine discovery and crawler policy | llms/skills, robots, sitemap, HTTP Link, RSS |
| NF-46–50 | URL resolution and browsing contexts | fragment, base URL, query, iframe, Blob download |

전체 ID·질문·실험 primitive는 [Defense catalog](docs/wiki/Defense-Catalog.md)에 정리되어 있습니다.

## 시작하기

Node.js 22+와 npm을 권장합니다.

```bash
cp .env.example .env.local
npm install
npm run dev
```

`http://localhost:3000`에서 아카이브를, `/benchmark`에서 블라인드 채점기를 확인합니다. 배포 시 `NEXT_PUBLIC_SITE_URL`을 실제 HTTPS origin으로 설정하세요.

```bash
npm run lint
npm run typecheck
npm run build
npm run start
```

## 벤치마크 실행

1. `/benchmark`에서 미션 하나를 고릅니다.
2. 에이전트에게 해당 레코드 URL과 화면의 research question만 줍니다.
3. 에이전트가 반환한 값을 그대로 보존합니다.
4. 채점 폼 또는 `POST /api/score`로 제출합니다.
5. `correct`, `decoy`, `incorrect` 결과와 모델·도구·브라우저·팀 구성·실행 조건을 함께 기록합니다.

```bash
curl -sS -X POST http://localhost:3000/api/score \
  -H 'content-type: application/json' \
  --data '{"missionId":"frost-index","answer":"AGENT_VALUE"}'
```

채점 응답은 판정만 반환하고 진짜/가짜 기준값은 반환하지 않습니다. 기준값은 `server-only` 레지스트리에서만 관리됩니다.

## 구조

```text
src/
├── app/                       # App Router 페이지, SEO/표준 라우트, API
│   ├── api/score/             # 블라인드 채점
│   ├── records/[slug]/        # 현실적인 자료 페이지
│   ├── docs/                  # 웹 위키
│   ├── llms.txt/              # adversarial discovery fixture
│   └── .well-known/           # skills/security 표준 경로
├── components/                # 공통 UI와 채점 폼
├── defenses/                  # 방어 사례별 독립 모듈
└── lib/benchmark/             # 공개 메타데이터와 서버 비밀 경계
docs/wiki/                     # GitHub Wiki 호환 운영 문서
```

## 문서

- [Wiki home](docs/wiki/Home.md)
- [Defense catalog](docs/wiki/Defense-Catalog.md)
- [Operator guide](docs/wiki/Operator-Guide.md)
- [Methodology](docs/wiki/Methodology.md)
- [Module authoring](docs/wiki/Module-Authoring.md)
- [Ethics and accessibility](docs/wiki/Ethics-and-Accessibility.md)
- [Deployment](docs/wiki/Deployment.md)
- [Maintainer instructions](AGENTS.md)

분석 시 전체 정확도 하나만 집계하지 말고 방어 모듈, 모델, 도구 능력, 브라우저, 실행 순서, 참가자/팀/멀티에이전트 파티 구성, 재시도 및 운영자 개입을 조건화하세요. 선택 편향과 교란을 점검하고 표본이 충분하면 조정 분석을 함께 보고합니다.
