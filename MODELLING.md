# From a seat row to a stadium

Stadium Atlas is a fan-made modelling project built with **6.3 Astra**. The editable design lives in Python. The scripts describe dimensions, cross-sections, curves, seating blocks, surface finishes and camera positions. Running them produces geometry for a full-resolution glTF scene and a separate, lighter WebGL tour. Each ground has its own builder. The Anfield and Etihad builders are in this repository. The Stamford Bridge and Old Trafford builders ship with their inputs in the [2.0 release](https://github.com/terry71666/stadium-atlas/releases/tag/v2.0.0).

## Pick your starting point

| You want to… | Start here |
| --- | --- |
| Show the tour in class | Run `python atlas.py` and open [the local comparison](http://127.0.0.1:8000/). The site is self-contained. |
| Make a still render | Import a [release GLB](README.md#download-the-models) and select one of its named cameras. |
| Change a seat row or customise the roof | Edit the relevant Python builder below, then rebuild the GLB. |
| Adapt the interactive experience | Work in [the Anfield runtime source](studio/anfield/tour.js), [the Etihad runtime](web/etihad/tour.js) or either new studio archive. |
| Study the metal sculptures | Start with [the plate layout](studio/etihad/cast2/scutes.py) and [the foundry inputs](https://github.com/terry71666/stadium-atlas/releases/download/v1.0.0/etihad-foundry.zip). |

## Run the tours

Use Python 3.11 or newer. All commands below start in the top-level project folder. On Windows, `py` can replace `python`. On macOS or Linux you may need `python3`.

```sh
python atlas.py check
python atlas.py
```

Open **http://127.0.0.1:8000/**. Use `python atlas.py serve --port 8080` if port 8000 is busy. Only the `web/` folder is served, on this computer. A browser needs HTTP to fetch the binary geometry. To host your own copy, publish the contents of `web/` together on a static server. Serve `.gz` files as unmodified binary files without setting `Content-Encoding: gzip`. The Etihad loader verifies each pack's SHA-256 digest before it separates the compressed streams.

The comparison page opens in English. Select **中文** to change language. Choose a location and then a stadium. Drag to look around, use a wheel or pinch to zoom, or select **Play**. On a low-power device use **gallery mode**. Gallery mode uses the original renders for every camera position.

| Example | Local URL |
| --- | --- |
| Walk through the Anfield tunnel | [Anfield / tunnel](http://127.0.0.1:8000/anfield/#tunnel) |
| Compare shirt prints | [Anfield / room](http://127.0.0.1:8000/anfield/#room) · [Etihad / room](http://127.0.0.1:8000/etihad/#dressing-room) |
| Start at a sculpture in Chinese | [Etihad / Agüero](http://127.0.0.1:8000/etihad/#aguero?lang=zh) |
| Compare the new tunnels | [Stamford Bridge](http://127.0.0.1:8000/stamford-bridge/#tunnel) · [Old Trafford](http://127.0.0.1:8000/old-trafford/#tunnel) |
| Skip the 3D download | [Lightweight gallery](http://127.0.0.1:8000/?lite=1) |

## Open a model in Blender

1. Unzip the chosen GLB package. In Blender choose **File → Import → glTF 2.0** and select the `.glb`.
2. Use **Material Preview** to inspect the badges, pitch and shirt textures. The GLB has embedded textures, vertex colours and material assignments. Scene lighting, browser shaders, guided playback and audio belong to the web experience.
3. Select a camera in the Outliner, then use **View → Cameras → Set Active Object as Camera**. Use a portrait frame such as 1080 × 1920 to match the original camera aspect ratio.
4. The Etihad file is dense. Hiding the two metal sculpture meshes while editing helps with navigation. Save your changes to a separate `.blend` file.

## Rebuild Stamford Bridge or Old Trafford

Choose the **studio** ZIP for your ground from [Release 2.0](https://github.com/terry71666/stadium-atlas/releases/tag/v2.0.0). Keep the directory structure when extracting. Each archive includes the Python builders, shaders, texture inputs, camera data, the web exporter and a README. The GLB packages are smaller scene downloads for direct editing. GitHub’s automatic source archive contains all four public tours and the two original builders.

Start in the extracted studio package beside its README. The documented build uses Windows x64 and Python 3.13. Rendering requires a native OpenGL 3.3 driver.

~~~powershell
cd studio
python -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
~~~

For **Stamford Bridge**, run the two commands below. The 69 cameras cover the tour, shirt close-ups, architectural details and seat views.

~~~powershell
.\.venv\Scripts\python.exe build.py --use-atlas
.\.venv\Scripts\python.exe export_mesh.py
~~~

For **Old Trafford**, run this command. The GLB carries 24 tour cameras and 24 shirt close-ups. The web viewer adds 12 detail views and 10 seat views.

~~~powershell
.\.venv\Scripts\python.exe make_tour.py model
~~~

The interiors are staged below the pitch. Use their named cameras to find them. The studio README explains how to generate the standalone tour, then use `export_site.py` to split it into static files. Keep the gallery packs, geometry, audio, textures and HTML together. The two web tours fetch the orientation they need. Serve `.bin` files as binary data.

## Rebuild Anfield or the Etihad

A Python virtual environment keeps the modelling libraries local. Choose one activation command for your platform.

```sh
python -m venv .venv
# PowerShell
.venv\Scripts\Activate.ps1
# macOS or Linux
source .venv/bin/activate
```

```sh
python -m pip install -r requirements.txt
python atlas.py build anfield
```

The result is `studio/anfield/anfield.glb`. For Manchester, download [etihad-foundry.zip](https://github.com/terry71666/stadium-atlas/releases/download/v1.0.0/etihad-foundry.zip). Keep the ZIP intact for the installer. Substitute its actual path if you saved it elsewhere.

```sh
python atlas.py foundry etihad-foundry.zip
python atlas.py build etihad
```

The installer checks the archive digest, extracts the four full-resolution metalwork buffers and the MakeHuman inputs under `studio/etihad/cast2/`, and preserves local modifications. The Etihad result is `studio/etihad/build/etihad.glb`. The normal GLB workflow can use the finished sculpture geometry without a C compiler.

### First edit

Open [Anfield's stand definitions](studio/anfield/build.py#L408-L411). Find the line that starts with `stand('kop'`. Its tier tuple is `(56, .60, 68, .73, .37, 56, 11)`. Try changing the **68** row count to **60** in a working copy. Rebuild, then look at the top of the stand from the Anfield Road camera. This is a visual experiment. The roof and concourse geometry may need adjusting when you change the stand profile.

```sh
python atlas.py build anfield --web
```

The `--web` switch also updates the existing 3D geometry packs in your local site. Reload the tour to see your change. Gallery stills, previews, captions, camera paths and baked room lighting are separate assets. They stay as shipped unless you edit or regenerate them.

## How the models work

### Anfield

- [build.py](studio/anfield/build.py) constructs the pitch, corner ball, four stands and plaza. Each stand uses a local coordinate frame and one or more tier profiles. [benches.py](studio/anfield/benches.py) and [padding.py](studio/anfield/padding.py) describe the dugouts.
- [gates.py](studio/anfield/gates.py), [metalwork.py](studio/anfield/metalwork.py) and [facade.py](studio/anfield/facade.py) turn silhouettes and lettering into raised surfaces. [locker.py](studio/anfield/locker.py) builds the dressing room.
- [atlas.json](studio/anfield/atlas.json) maps 59 named regions in the 6144 × 6144 material atlas. Edit the flattened texture to change lettering. Changing a name in [roster.py](studio/anfield/roster.py) alone leaves the painted shirt unchanged.
- [gltf.py](studio/anfield/gltf.py) writes named meshes and 33 perspective cameras. [pack.py](studio/anfield/pack.py) represents repeated seats with a single mesh and a list of positions and colours, then compresses the five geometry groups independently.
- [camera.py](studio/anfield/camera.py) supplies authored viewpoints. [route.json](studio/anfield/route.json), [spots.json](studio/anfield/spots.json) and [places.js](studio/anfield/places.js) supply the browser tour and its labels.

After changing the Anfield browser code or its shaders, rebuild its bundle with Node.js and npm. The original prebuilt site works without Node.js.

```sh
cd studio/anfield
npm ci
npm run build
```

### Etihad Stadium

- [craft.py](studio/etihad/craft.py) holds the geometric primitives. [stadium.py](studio/etihad/stadium.py) builds the seating bowl and roof. [outside.py](studio/etihad/outside.py) draws the helical ramps, cable masts, facade and approaches.
- [rooms.py](studio/etihad/rooms.py) builds the changing room, press room and glass-sided tunnel. [museum.py](studio/etihad/museum.py) models the gallery and trophy displays. [art.py](studio/etihad/art.py) holds this edition's shirt list. Shirt graphics are baked into the atlas.
- [route.py](studio/etihad/route.py) sets 26 narrative stops. [extra.py](studio/etihad/extra.py) adds ten detail cameras. The remaining 18 cameras frame shirts.
- [export_mesh.py](studio/etihad/export_mesh.py) expands instances into editable geometry and assigns material groups. [pack.py](studio/etihad/pack.py) preserves the web version's compact seat instances, baked probes and reduced sculpture geometry. [places.js](web/etihad/places.js) contains the browser camera data, labels, pack offsets and shaders.

For a texture change, run the appropriate builder first, then use `python studio/anfield/pack.py --texture --install` or `python studio/etihad/pack.py --texture --install`. Without `--install` each packer writes into its own `web-build/` directory. Back up any custom browser assets before replacing them.

### Recast the six figures

The optional fabrication workflow was tested on Windows with Python 3.13. It uses native Embree and Zig binaries supplied by their Python packages. The C drivers currently expect Windows DLLs. The released GLBs, the tours and the standard Etihad rebuild do not require this optional toolchain.

After the foundry installation and a standard Etihad build, run the following in the modelling environment. Keep a working copy. The court and lighting stages rewrite generated sculpture files.

```sh
python -m pip install embreex==4.4.0.post1 ziglang==0.13.0 fast-simplification==0.2.0
python studio/etihad/cast2/surface.py
python studio/etihad/cast2/foundry.py 2,0,1,3,4,5 224
python studio/etihad/cast2/scutes.py
python studio/etihad/cast2/court.py
python studio/etihad/cast2/lighter.py
python studio/etihad/export_mesh.py
python studio/etihad/pack.py --texture --install
```

The three steel studies consist of 28,025, 30,812 and 35,315 digital plates. Each plate has an orientation, a thickness and a slightly different surface response. The west group uses a continuous bronze surface with a wear mask. Those counts describe these digital models only.

## Reproduction notes

The Anfield and Etihad builds used Python 3.13, NumPy 2.2.6, SciPy 1.17.1, Pillow 11.1.0, OpenCV headless 5.1.0.95 and mapbox-earcut 2.1.0. Different image encoders can compress the same pixels differently. Font availability can also change the outlines of raised letters. The bundled Anton typeface is a fallback.

Run `python atlas.py check anfield-glb.zip etihad-glb.zip etihad-foundry.zip` to check the original downloads in the current directory. For the new release, use `python atlas.py check stamford-bridge-glb.zip stamford-bridge-studio.zip old-trafford-glb.zip old-trafford-studio.zip`. The checker compares both editions against fixed SHA-256 digests. A locally modified export will have its own hash.

The models are independent visual reconstructions. They are unsuitable for surveying, construction or venue navigation. Please read the [reuse terms](LICENSE.md) before sharing a derivative.
