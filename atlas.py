"""Run the tours, check a release or rebuild a stadium with Python 3.11+."""

import argparse
import functools
import gzip
import hashlib
import http.server
import json
from pathlib import Path
import shutil
import subprocess
import sys
import zipfile

ROOT = Path(__file__).resolve().parent
WEB = ROOT / "web"
STUDIO = ROOT / "studio"
FILES = {
    "old-trafford-glb.zip": "ac6de7ce20aea343205c7d9f17e73f782570862ac810574d93c6e89092448378",
    "old-trafford-studio.zip": "f591b5867850994b95897590c07dd92650f5653dd9227f63f0e7a359d46c9184",
    "old-trafford.glb": "1230da6e39fd5421801b71426e830837b70d4391a2b38ad6f54322ffc69bf368",
    "stamford-bridge-glb.zip": "19ca30268268f3e26e997f72d2d32e0bcb07f85dcbe258b3b2c1842d3d52947f",
    "stamford-bridge-studio.zip": "a200895ce86e1f432a5d9bca27586698ede247a8f20d12eac0deefba580d8931",
    "stamford-bridge.glb": "1a4efa7374353aacb8ec4d26714aad18a986efe3d659678d9c70bd538a2d6f4a",
    "anfield-glb.zip": "406b0d8590067382398c453b4c4528835073bbd8558c093b9d26d010bee21e64",
    "etihad-glb.zip": "5301dc2bfd7c98d889ad1c1eaad62fe5f9978ae3b7f240fc217fee0b7947e51a",
    "etihad-foundry.zip": "16b3610a2989ceda0359ae61b7790ecb7059ce7c14e7e73341e76ebbbe89fc49",
    "anfield.glb": "fbdcd2638fe5340f8e514d0094a8f4424effc57445dd659d6284e30969a4aaed",
    "etihad.glb": "0825fcba759fa1206dd0c0a0936667be6821fb210451e87263b49eefbcbf7d8b",
}


def verify(path, expected_name=None):
    name = expected_name or path.name
    if name not in FILES:
        raise ValueError("Unknown release file. Expected one of " + ", ".join(FILES))
    with path.open("rb") as src:
        digest = hashlib.file_digest(src, "sha256").hexdigest()
    if digest != FILES[name]:
        raise ValueError(f"{path.name} differs from the published SHA-256 digest.")
    print("Verified", path.name, digest)


def install_foundry(archive):
    """Install only the published sculpture inputs, never overwrite local edits."""
    verify(archive, "etihad-foundry.zip")
    base = (STUDIO / "etihad" / "cast2").resolve()
    with zipfile.ZipFile(archive) as source:
        todo = []
        for entry in source.infolist():
            if not entry.filename.startswith(("cast2/stock/", "cast2/work/")):
                continue
            path = (base.parent / entry.filename).resolve()
            if not path.is_relative_to(base) or path.suffix not in {
                ".obj", ".target", ".npy", ".mhskel", ".mhw"
            }:
                raise ValueError("Unexpected archive member " + entry.filename)
            if path.exists():
                with source.open(entry) as src, path.open("rb") as dst:
                    if hashlib.file_digest(src, "sha256").digest() != hashlib.file_digest(dst, "sha256").digest():
                        raise ValueError(f"Preserving your modified file {path}. Back it up before installing.")
            else:
                todo.append((entry, path))
        for entry, path in todo:
            path.parent.mkdir(exist_ok=True, parents=True)
            with source.open(entry) as src, path.open("xb") as dst:
                shutil.copyfileobj(src, dst)
        print(f"Installed {len(todo)} new inputs. The Etihad exporter is ready.")


def check_ground(slug, expected):
    """Check every compressed mesh and both orientations of the gallery."""
    folder = WEB / slug
    source = (folder / "index.html").read_text(encoding="utf-8")
    data, _ = json.JSONDecoder().raw_decode(source.split("const DATA=", 1)[1])
    count = sum(len(data[key]) for key in ("stops", "extras", "kits", "seats"))
    if count != expected or len(data["views"]) != count + 3:
        raise ValueError(f"Unexpected camera count in {slug}")
    for name in ("NOTICE.txt", "map.webp", "badge.png", "texture.webp", "score.m4a"):
        if not (folder / name).stat().st_size:
            raise ValueError(f"Empty file in {slug}: {name}")
    for route in ("tunnel", "room", "outside", "stands", "aerial"):
        preview = WEB / "atlas" / f"{slug}-{route}.webp"
        if preview.read_bytes()[8:12] != b"WEBP":
            raise ValueError(f"Missing preview data in {preview}")
    geometry = (folder / "geometry.bin").read_bytes()
    for mesh, (start, end) in data["geometry"].items():
        if not 0 <= start < end <= len(geometry) or not gzip.decompress(geometry[start:end]):
            raise ValueError(f"Invalid mesh in {slug}: {mesh}")
    for key in ("photos", "portrait"):
        if len(data[key]) != len(data["views"]):
            raise ValueError(f"Incomplete image index in {slug}: {key}")
        packs = {}
        for ref in data[key]:
            if ref == "map.webp" or not ref:
                continue
            name, start, end = ref
            if name not in packs:
                if Path(name).name != name or not name.endswith(".bin"):
                    raise ValueError(f"Unexpected local pack name: {name}")
                packs[name] = (folder / name).read_bytes()
            image = packs[name][start:end]
            size = int.from_bytes(image[4:8], "little") + 8
            if image[:4] != b"RIFF" or image[8:12] != b"WEBP" or len(image) != size:
                raise ValueError(f"Invalid frame in {slug}/{name} at {start}")
    print(f"{slug} OK | {count} selectable views | {len(data['geometry'])} geometry sections")


def check_site():
    check_ground("stamford-bridge", 69)
    check_ground("old-trafford", 70)
    for stadium, n in (("anfield", 33), ("etihad", 54)):
        folder = WEB / stadium
        for name in ["index.html", "tour.js", "tour.css", "anton.woff2"] + [
            f"views/{i}.webp" for i in range(n)
        ]:
            if not (folder / name).stat().st_size:
                raise ValueError("Empty file " + name)
        if stadium == "anfield":
            packs = {name: {} for name in ["stands", "inside", "entrance", "streets", "touchline"]}
        else:
            source = (folder / "places.js").read_text(encoding="utf-8")
            data, _ = json.JSONDecoder().raw_decode(source.split("const DATA = ", 1)[1])
            packs = data["packages"]
        for stem, meta in packs.items():
            blob = (folder / (stem + ".gz")).read_bytes()
            if "hash" in meta and hashlib.sha256(blob).hexdigest() != meta["hash"]:
                raise ValueError("Digest mismatch in " + stem)
            if not gzip.decompress(blob):
                raise ValueError("Empty geometry in " + stem)
        print(f"{stadium.title()} OK | {n} rendered views | {len(packs)} geometry packs")


def build(stadium, web):
    folder = STUDIO / stadium
    if stadium == "etihad" and not (folder / "cast2/work/steel.v.npy").is_file():
        raise ValueError("First run python atlas.py foundry PATH_TO_etihad-foundry.zip")
    for tool in ("build.py", "gltf.py" if stadium == "anfield" else "export_mesh.py"):
        subprocess.run([sys.executable, tool], cwd=folder, check=True)
    print("Exported", folder / ("anfield.glb" if stadium == "anfield" else "build/etihad.glb"))
    if web:
        subprocess.run([sys.executable, "pack.py", "--install"], cwd=folder, check=True)
        check_site()


class LocalServer(http.server.ThreadingHTTPServer):
    request_queue_size = 64


def serve(port):
    handler = functools.partial(http.server.SimpleHTTPRequestHandler, directory=str(WEB))
    with LocalServer(("127.0.0.1", port), handler) as server:
        print(f"Open http://127.0.0.1:{server.server_port}/ in your browser. Press Ctrl+C to stop.", flush=True)
        try:
            server.serve_forever()
        except KeyboardInterrupt:
            pass


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    sub = parser.add_subparsers(dest="command")
    app = sub.add_parser("serve", help="Serve only web/ on this computer")
    app.add_argument("--port", type=int, default=8000)
    check = sub.add_parser("check", help="Validate the local tours and any named release downloads")
    check.add_argument("files", nargs="*", type=Path)
    foundry = sub.add_parser("foundry", help="Verify and install the original Etihad sculpture inputs")
    foundry.add_argument("archive", type=Path)
    author = sub.add_parser("build", help="Rebuild a GLB from the modelling scripts")
    author.add_argument("stadium", choices=["anfield", "etihad"])
    author.add_argument("--web", action="store_true", help="Also replace the local website geometry packs")
    args = parser.parse_args()
    if args.command == "build":
        build(args.stadium, args.web)
    elif args.command == "foundry":
        install_foundry(args.archive)
    elif args.command == "check":
        check_site()
        for file in args.files:
            verify(file)
    else:
        serve(getattr(args, "port", 8000))


if __name__ == "__main__":
    try:
        main()
    except (ValueError, OSError, zipfile.BadZipFile, subprocess.CalledProcessError) as exc:
        sys.exit(str(exc))
