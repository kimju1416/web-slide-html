"""강의 덱에 넣을 사진·영상을 가볍게 만든다 (폰·학교 와이파이에서 열리게).

  python scripts/media.py img 원본.png [원본2.jpg ...] --out img/          # 1920px 이하 jpg(점진) q82
  python scripts/media.py img 원본.png --out img/ --w 1280 --q 80          # 작은 칸에 들어갈 사진
  python scripts/media.py vid 원본.mp4 --out img/heart.mp4                 # 무음·1280px·crf 28·faststart + 포스터 jpg
  python scripts/media.py vid 원본.mp4 --out img/heart.mp4 --sec 6 --w 960 # 앞 6초만, 더 작게
  python scripts/media.py report img/                                      # 폴더 안 파일 용량 점검(사진 600KB·영상 4MB)

목표: 사진 한 장 600KB 아래(배경 사진도 400KB 안팎), 영상 한 편 4MB 아래. 넘으면 --q/--crf를 올리거나 --w를 줄인다.
원본은 건드리지 않는다. 결과 파일 이름은 원본 이름에서 확장자만 바꾼다(--out이 파일 경로면 그 이름).
"""
import argparse, glob, os, shutil, subprocess, sys

IMG_LIMIT, VID_LIMIT = 600 * 1024, 4 * 1024 * 1024


def kb(n):
    return f"{n / 1024:,.0f}KB"


def find_ffmpeg():
    p = shutil.which("ffmpeg")
    if p:
        return p
    pats = [os.path.expandvars(r"%LOCALAPPDATA%\Microsoft\WinGet\Packages\Gyan.FFmpeg*\*\bin\ffmpeg.exe"),
            r"C:\ffmpeg\bin\ffmpeg.exe"]
    for pat in pats:
        hits = glob.glob(pat)
        if hits:
            return hits[0]
    sys.exit("ffmpeg를 찾지 못함 — winget install Gyan.FFmpeg 후 다시")


def out_path(src, out, ext):
    base = os.path.splitext(os.path.basename(src))[0] + ext
    if out and os.path.splitext(out)[1]:
        os.makedirs(os.path.dirname(out) or ".", exist_ok=True)
        return out
    d = out or "img"
    os.makedirs(d, exist_ok=True)
    return os.path.join(d, base)


def do_img(a):
    from PIL import Image, ImageOps
    for src in a.files:
        im = ImageOps.exif_transpose(Image.open(src))
        if im.mode in ("RGBA", "LA", "P"):
            bg = Image.new("RGB", im.size, (0, 0, 0))
            im = im.convert("RGBA")
            bg.paste(im, mask=im.split()[-1])
            im = bg
        else:
            im = im.convert("RGB")
        if im.width > a.w:
            im = im.resize((a.w, round(im.height * a.w / im.width)), Image.LANCZOS)
        dst = out_path(src, a.out if len(a.files) == 1 else (a.out if a.out and not os.path.splitext(a.out)[1] else None), ".jpg")
        q = a.q
        while True:
            im.save(dst, "JPEG", quality=q, optimize=True, progressive=True)
            if os.path.getsize(dst) <= IMG_LIMIT or q <= 60 or a.fixed:
                break
            q -= 6
        size = os.path.getsize(dst)
        flag = "" if size <= IMG_LIMIT else "  ⚠ 600KB 넘음 — --w를 줄이기"
        print(f"{src} → {dst}  {im.width}x{im.height}  q{q}  {kb(os.path.getsize(src))} → {kb(size)}{flag}")


def do_vid(a):
    ff = find_ffmpeg()
    src = a.file
    dst = out_path(src, a.out, ".mp4")
    vf = f"scale='min({a.w},iw)':-2,fps={a.fps}"
    cmd = [ff, "-y", "-loglevel", "error", "-i", src]
    if a.start:
        cmd[4:4] = ["-ss", str(a.start)]
    if a.sec:
        cmd += ["-t", str(a.sec)]
    cmd += ["-an", "-vf", vf, "-c:v", "libx264", "-preset", "slow", "-crf", str(a.crf),
            "-pix_fmt", "yuv420p", "-movflags", "+faststart", dst]
    subprocess.run(cmd, check=True)
    poster = os.path.splitext(dst)[0] + "-poster.jpg"
    subprocess.run([ff, "-y", "-loglevel", "error", "-i", dst, "-frames:v", "1", "-q:v", "4", poster], check=True)
    size = os.path.getsize(dst)
    flag = "" if size <= VID_LIMIT else "  ⚠ 4MB 넘음 — --crf 30~32 또는 --w 960 또는 --sec로 줄이기"
    print(f"{src} → {dst}  {kb(os.path.getsize(src))} → {kb(size)}{flag}")
    print(f"포스터 → {poster}  (video에 poster=\"{poster.replace(os.sep, '/')}\")")


def do_report(a):
    bad = 0
    for root, _, files in os.walk(a.dir):
        for f in sorted(files):
            p = os.path.join(root, f)
            n = os.path.getsize(p)
            ext = os.path.splitext(f)[1].lower()
            lim = VID_LIMIT if ext in (".mp4", ".webm", ".mov") else IMG_LIMIT if ext in (".jpg", ".jpeg", ".png", ".webp", ".gif") else None
            if lim is None:
                continue
            over = n > lim
            bad += over
            print(f"{'⚠ ' if over else '  '}{p}  {kb(n)}")
    print("모두 기준 안" if not bad else f"기준 넘는 파일 {bad}개")
    sys.exit(2 if bad else 0)


def main():
    ap = argparse.ArgumentParser(description="강의 덱 사진·영상 줄이기")
    sp = ap.add_subparsers(dest="cmd", required=True)
    p = sp.add_parser("img"); p.add_argument("files", nargs="+"); p.add_argument("--out"); p.add_argument("--w", type=int, default=1920)
    p.add_argument("--q", type=int, default=82); p.add_argument("--fixed", action="store_true", help="품질을 자동으로 낮추지 않음")
    p = sp.add_parser("vid"); p.add_argument("file"); p.add_argument("--out"); p.add_argument("--w", type=int, default=1280)
    p.add_argument("--crf", type=int, default=28); p.add_argument("--fps", type=int, default=30); p.add_argument("--sec", type=float); p.add_argument("--start", type=float)
    p = sp.add_parser("report"); p.add_argument("dir")
    a = ap.parse_args()
    {"img": do_img, "vid": do_vid, "report": do_report}[a.cmd](a)


if __name__ == "__main__":
    main()
