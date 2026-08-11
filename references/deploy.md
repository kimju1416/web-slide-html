# GitHub Pages 배포 (사용자가 원할 때만)

단일 HTML 슬라이드 덱을 무료로 웹에 올려 링크로 공유하는 절차. **사용자가 배포를 명시적으로 원할 때만** 진행한다. 먼저 결과물을 보여주고 확인을 받는다.

## 전제

- 결과 파일 이름은 `index.html`로 한다(Pages 기본 진입점).
- `gh`(GitHub CLI)가 로그인돼 있어야 한다. 이 환경의 호출법·계정은 사용자 메모리(deploy-tooling-setup)를 따른다. 일반적으로:
  - `gh` 풀패스: `"/c/Program Files/GitHub CLI/gh.exe"` (Bash 도구의 PATH에 없어서 풀패스 필요)
  - node/npm 계열이 필요하면(로컬 미리보기 서버 등) 명령 앞에 `export PATH="/c/Program Files/nodejs:$HOME/AppData/Roaming/npm:$PATH"`

## 새 저장소로 배포

1. 폴더를 git 저장소로 만들고 커밋:
   ```bash
   DIR="<슬라이드 폴더 절대경로>"
   git -C "$DIR" init -b main
   git -C "$DIR" add -A
   git -C "$DIR" -c user.name="<이름>" -c user.email="<이메일>" commit -m "슬라이드 덱"
   ```

2. GitHub 공개 저장소 생성 + 푸시:
   ```bash
   GH="/c/Program Files/GitHub CLI/gh.exe"
   "$GH" repo create <user>/<repo> --public --source="$DIR" --push --description="..."
   ```

3. Pages 활성화 (main 브랜치 루트):
   ```bash
   echo '{"source":{"branch":"main","path":"/"}}' | "$GH" api --method POST repos/<user>/<repo>/pages -H "Accept: application/vnd.github+json" --input -
   ```

4. 빌드 완료 대기 후 확인:
   ```bash
   "$GH" api repos/<user>/<repo>/pages/builds/latest --jq '.status'   # "built" 가 되면 완료
   ```

최종 주소: `https://<user>.github.io/<repo>/`

## 수정 후 재배포 (기존 저장소가 있을 때)

**새 배포를 또 만들지 않는다.** 커밋 후 push만 하면 Pages가 같은 URL로 자동 재빌드된다.

```bash
git -C "$DIR" add -A && git -C "$DIR" commit -m "수정 내용" && git -C "$DIR" push
```

## 배포 확인 — "커밋했다" ≠ "배포됐다"

Push만으로 끝내지 말고, 반드시 **라이브 응답을 직접 받아서** 실제로 새 내용이 서빙되는지 확인한다. 캐시 때문에 옛 버전이 잡힐 수 있으니 쿼리스트링으로 캐시를 우회한다:

```bash
curl -s "https://<user>.github.io/<repo>/?nocache=$(date +%s)" -o /tmp/live.html -w "http=%{http_code}\n"
grep -o "방금 넣은 문구" /tmp/live.html   # 실제로 라이브에 있는지 확인
```

## 알려진 이슈 — Pages 빌드가 멈출 때

GitHub Pages의 "legacy" 빌드가 가끔 `building` 상태에서 에러 없이 몇 분씩 멈춘다. 폴링해도 `built`로 안 넘어가면, 빌드를 수동으로 다시 요청한다 — 대개 곧바로 풀린다:

```bash
"$GH" api --method POST repos/<user>/<repo>/pages/builds
```

이후 다시 폴링:
```bash
for i in $(seq 1 9); do
  st=$("$GH" api repos/<user>/<repo>/pages/builds/latest --jq '.status' 2>/dev/null)
  echo "[$i] $st"
  if [ "$st" = "built" ]; then echo BUILT; break; fi
  sleep 13
done
```

이 지연은 사용자가 만든 코드나 이 스킬의 문제가 아니라 GitHub Pages 인프라 쪽 대기열 문제다 — 원인을 코드에서 찾으려 하지 말고 빌드 재요청으로 넘어간다.

## 폰(모바일)에서 확인할 때 안내할 문구

배포 직후 사용자가 폰으로 확인한다면, 브라우저 캐시 때문에 옛 버전이 보일 수 있다. 주소 끝에 아무 값이나 붙여서 열어보라고 안내한다:
```
https://<user>.github.io/<repo>/?v=2
```
