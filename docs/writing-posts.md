# 글 쓰는 법

새 글은 `src/content/posts/<주소>.md` 파일 하나로 추가함. 파일 이름이 그대로 `/blog/posts/<주소>/` 주소가 됨. 머리말에 쓸 수 있는 항목은 `src/content/config.ts`에 정해 둔 그대로임.

| 항목 | 꼭 필요 | 기본값 | 뜻 |
|---|---|---|---|
| `title` | 예 | | 글 제목 |
| `date` | 예 | | 발행일(`2026-06-08` 꼴) |
| `summary` | 예 | | 목록과 `llms.txt`에 나가는 한두 문장 요약 |
| `tags` | 아니오 | `[]` | 태그 목록. `/tags/` 페이지에 모임 |
| `draft` | 아니오 | `false` | `true`면 빌드에서 뺌 |
| `report` | 아니오 | | 짝이 되는 HTML 발행본 경로(`public/` 기준, 예: `/reports/coin-treasury.html`) |
| `deck` | 아니오 | | PPTX를 그림으로 바꾼 슬라이드 폴더 경로 |
| `download` | 아니오 | | 원본 내려받기 파일 경로 |
| `sig` | 아니오 | `red` | 글의 대표 색. `red`, `blue`, `brown` 가운데 하나 |
| `kind` | 아니오 | `Essay` | `Report`, `Essay`, `Deck` 가운데 하나 |

`report`를 넣으면 글 페이지 아래에 발행본이 iframe으로 붙고 "전체 화면" 링크가 생김. `download`까지 있으면 "원본 다운로드" 링크도 같이 나옴. 발행본 HTML은 `sitemap.xml`과 `llms.txt`에도 같이 올라감.

## 초안

`draft: true`인 글은 홈, 태그, `llms.txt`, `sitemap.xml`, JSON-LD 어디에도 안 나감. 예시는 `src/content/posts/private-draft-example.md`에 있음. CI는 빌드한 `llms.txt`, `sitemap.xml`, 홈 화면에 이 예시 글 이름이나 "비공개 초안"이 보이면 실패시킴.

다만 커밋한 원문 파일은 저장소에 그대로 남음. 저장소가 공개면 누구나 읽을 수 있으니 아직 내놓으면 안 되는 글은 저장소 밖에 둬야 함.
