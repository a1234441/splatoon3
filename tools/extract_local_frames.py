"""Extract frames from a local video you have permission to analyze; no network."""
import argparse
import subprocess
from pathlib import Path
def main():
    p=argparse.ArgumentParser()
    p.add_argument("video",type=Path)
    p.add_argument("out",type=Path)
    p.add_argument("--start",type=float,default=0)
    p.add_argument("--duration",type=float)
    p.add_argument("--fps",type=float,default=1)
    a=p.parse_args()
    if not a.video.is_file() or a.start<0 or a.fps<=0 or (a.duration is not None and a.duration<=0):
        p.error("invalid video or timing")
    a.out.mkdir(parents=True,exist_ok=True)
    if any(a.out.glob("frame_*.jpg")):
        p.error("choose empty output directory")
    cmd=["ffmpeg","-nostdin","-v","error","-n","-ss",str(a.start),"-i",str(a.video)]
    if a.duration is not None: cmd+=["-t",str(a.duration)]
    cmd+=["-vf",f"fps={a.fps}","-q:v","3","-start_number","0",str(a.out/"frame_%06d.jpg")]
    subprocess.run(cmd,check=True)
    frames=sorted(a.out.glob("frame_*.jpg"))
    (a.out/"nominal_times.csv").write_text("frame,nominal_seconds\n"+"".join(f"{f.name},{a.start+i/a.fps:.6f}\n" for i,f in enumerate(frames)),encoding="utf-8")
    print(f"{len(frames)} frames. Nominal timestamps only; verify in player.")
if __name__=="__main__":
    main()
