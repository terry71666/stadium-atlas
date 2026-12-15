[![Stadium Atlas. The red players’ tunnel at Anfield and the blue tunnel at the Etihad, side by side. Modelled with 6.3 Astra.](web/cover.jpg)](https://terry71666.github.io/stadium-atlas/web/)

# Stadium Atlas · Anfield & the Etihad

**What does the pitch look like just before you walk out?** At Anfield, the red walls frame a narrow strip of green. At the Etihad, the light runs along the glass and the clock above you reads 93:20.

[**Compare the two tunnels →**](https://terry71666.github.io/stadium-atlas/web/#tunnel) &nbsp; · &nbsp; [**Explore Anfield**](https://terry71666.github.io/stadium-atlas/web/anfield/#kop) &nbsp; · &nbsp; [**Visit the Etihad**](https://terry71666.github.io/stadium-atlas/web/etihad/#stadium?lang=en) &nbsp; · &nbsp; [**Download the models**](https://github.com/terry71666/stadium-atlas/releases/tag/v1.0.0)

I used **6.3 Astra** to model two football grounds in Python, from the rake of the stands to the metal plates on the sculptures outside the Etihad. This collection brings together both interactive WebGL tours, the editable geometry and the scripts that built them. Every view below is a render of the models.

## Choose your route

| Liverpool · Anfield | Manchester City · Etihad Stadium |
| --- | --- |
| [![Anfield, looking towards the Kop under the floodlights](web/anfield-view.jpg)](https://terry71666.github.io/stadium-atlas/web/anfield/#kop) | [![The Etihad seating bowl, seen from a corner under the floodlights](web/etihad-view.jpg)](https://terry71666.github.io/stadium-atlas/web/etihad/#floodlights?lang=en) |
| **60 seconds · 33 views** | **90 seconds · 54 views** |
| Start at the [Shankly Gates](https://terry71666.github.io/stadium-atlas/web/anfield/#shankly), look around the [home dressing room](https://terry71666.github.io/stadium-atlas/web/anfield/#room) and head down the [players’ tunnel](https://terry71666.github.io/stadium-atlas/web/anfield/#tunnel). Finish with the [view from the Kop](https://terry71666.github.io/stadium-atlas/web/anfield/#kop-view). | Look closely at [Agüero in steel](https://terry71666.github.io/stadium-atlas/web/etihad/#aguero?lang=en), visit the [Treble display](https://terry71666.github.io/stadium-atlas/web/etihad/#treble?lang=en) and stop at the [Tunnel Club](https://terry71666.github.io/stadium-atlas/web/etihad/#tunnel-club?lang=en). Walk out to the [centre spot](https://terry71666.github.io/stadium-atlas/web/etihad/#centre?lang=en). |

Drag to look around, pinch or scroll to zoom, and switch between **English and 中文**. Try [gallery mode](https://terry71666.github.io/stadium-atlas/web/?lite=1) on a lower-powered phone. The 87 camera views work without downloading either full-resolution model.

## Take the models home

| Download | ZIP size | Inside |
| --- | ---: | --- |
| [Anfield GLB](https://github.com/terry71666/stadium-atlas/releases/download/v1.0.0/anfield-glb.zip) | 45.0 MB | 22 meshes · 2,532,073 triangles · 33 cameras |
| [Etihad GLB](https://github.com/terry71666/stadium-atlas/releases/download/v1.0.0/etihad-glb.zip) | 127.5 MB | 21 meshes · 8,262,910 triangles · 54 cameras |
| [Etihad foundry inputs](https://github.com/terry71666/stadium-atlas/releases/download/v1.0.0/etihad-foundry.zip) | 96.2 MB | Full-resolution steel and bronze geometry, base mesh, rig and morph targets for rebuilding the Etihad |
| [Tours and source code](https://github.com/terry71666/stadium-atlas/archive/refs/heads/main.zip) | Both sites | Static web assets, Python builders, GLSL shaders and camera data |

**For Blender users**, unzip a GLB, import it as glTF 2.0 and switch to Material Preview. Select a named camera to frame your first shot. Materials, vertex colours, textures and cameras travel with each model.

**For developers**, try changing a row of seats in [Anfield's stand builder](studio/anfield/build.py#L408-L411) or follow the [Etihad roof profile](studio/etihad/stadium.py#L153). The web editions keep repeated seats as instances and load compact geometry packs. The GLBs expand the geometry for editing.

## Run both tours locally

Download and unzip the [source](https://github.com/terry71666/stadium-atlas/archive/refs/heads/main.zip), then run this inside the project folder with Python 3.11 or newer.

```sh
python atlas.py
```

Open [127.0.0.1:8000](http://127.0.0.1:8000/). Both tours run locally with the Python standard library. To rebuild the models, see the [modelling sources](studio/) and the [step-by-step modelling guide](MODELLING.md).

## About this edition

These are independent fan reconstructions. Architecture, sculpture details and shirt selections reflect the modelled edition. The [original Anfield tour](https://anfield-3d.deed.page/) and [original Etihad tour](https://etihad-3d.deed.page/#stadium?lang=en) are also available. The GitHub edition opens in English and uses a synthetic stadium soundscape at Anfield. The Manchester soundtrack is *Eastlands at Dusk*.

**Study it, modify it and share non-commercial projects with credit.** The [reuse terms](LICENSE.md) explain attribution and third-party exclusions. Club marks, likenesses and underlying artwork remain with their respective rights holders. Neither club sponsors this project.

If you build a new stand, create a render or adapt the viewer for another ground, [show your work or suggest a stadium](https://github.com/terry71666/stadium-atlas/issues). A screenshot and the camera name make a great starting point.
