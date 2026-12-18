[![Stadium Atlas 2.0. Four modelled players’ tunnels, from Anfield to Old Trafford.](web/cover.jpg)](https://terry71666.github.io/stadium-atlas/web/#tunnel)

# Stadium Atlas 2.0 · Four grounds, one walkout

**Which tunnel would you recognise without a badge?** At Stamford Bridge, the last few steps climb into the light. At Old Trafford, a long red corridor opens onto the pitch. Pick a ground, take the walk, then switch to the same view at another stadium.

[**Compare the four tunnels →**](https://terry71666.github.io/stadium-atlas/web/#tunnel) · [中文导览](https://terry71666.github.io/stadium-atlas/web/?lang=zh#tunnel) · [Lightweight gallery](https://terry71666.github.io/stadium-atlas/web/?lite=1) · [Download the models](#download-the-models)

I used **6.3 Astra** to build four football grounds in Python. You can explore **226 views** in a browser, import the scenes into Blender or change the code that shapes a stand. Every image in these tours comes from the models.

## Choose a ground

| Chelsea · Stamford Bridge | Manchester United · Old Trafford |
| --- | --- |
| [![Stamford Bridge from the stands](web/stamford-bridge-view.jpg)](https://terry71666.github.io/stadium-atlas/web/stamford-bridge/#stands) | [![The stands at Old Trafford](web/old-trafford-view.jpg)](https://terry71666.github.io/stadium-atlas/web/old-trafford/#stands) |
| **[90 seconds · 69 views](https://terry71666.github.io/stadium-atlas/web/stamford-bridge/#aerial)** | **[90 seconds · 70 views](https://terry71666.github.io/stadium-atlas/web/old-trafford/#aerial)** |
| Look around the [home dressing room](https://terry71666.github.io/stadium-atlas/web/stamford-bridge/#room), climb the [tunnel steps](https://terry71666.github.io/stadium-atlas/web/stamford-bridge/#tunnel) and [lift the roof](https://terry71666.github.io/stadium-atlas/web/stamford-bridge/#bowl). | Start at the [East Stand](https://terry71666.github.io/stadium-atlas/web/old-trafford/#outside), visit the [press room](https://terry71666.github.io/stadium-atlas/web/old-trafford/#press) and [walk out](https://terry71666.github.io/stadium-atlas/web/old-trafford/#tunnel) towards the Stretford End. |
| **Liverpool · Anfield** | **Manchester City · Etihad Stadium** |
| [![Looking towards the Kop](web/anfield-view.jpg)](https://terry71666.github.io/stadium-atlas/web/anfield/#kop) | [![The Etihad under floodlights](web/etihad-view.jpg)](https://terry71666.github.io/stadium-atlas/web/etihad/#floodlights?lang=en) |
| **[60 seconds · 33 views](https://terry71666.github.io/stadium-atlas/web/anfield/#kop)** | **[90 seconds · 54 views](https://terry71666.github.io/stadium-atlas/web/etihad/#stadium?lang=en)** |
| Walk through the [Shankly Gates](https://terry71666.github.io/stadium-atlas/web/anfield/#shankly), head down the [tunnel](https://terry71666.github.io/stadium-atlas/web/anfield/#tunnel) and take a [seat on the Kop](https://terry71666.github.io/stadium-atlas/web/anfield/#kop-view). | Inspect [Agüero in steel](https://terry71666.github.io/stadium-atlas/web/etihad/#aguero?lang=en), stop at the [Tunnel Club](https://terry71666.github.io/stadium-atlas/web/etihad/#tunnel-club?lang=en) and stand on the [centre spot](https://terry71666.github.io/stadium-atlas/web/etihad/#centre?lang=en). |

**Compare a viewpoint** · [Tunnels](https://terry71666.github.io/stadium-atlas/web/#tunnel) · [Stands](https://terry71666.github.io/stadium-atlas/web/#stands) · [Dressing rooms](https://terry71666.github.io/stadium-atlas/web/#room) · [Outside](https://terry71666.github.io/stadium-atlas/web/#outside) · [Aerial](https://terry71666.github.io/stadium-atlas/web/#aerial)

Choose English or 中文. Drag to look around in 3D, pinch or scroll to zoom, or play the guided route. On a slower device, choose gallery mode to explore the rendered views. The tours run without downloading full-resolution GLBs.

## Download the models

| Ground | Editable glTF scene | Modelling project |
| --- | --- | --- |
| Stamford Bridge | [GLB · 69 cameras](https://github.com/terry71666/stadium-atlas/releases/download/v2.0.0/stamford-bridge-glb.zip) | [Python studio · 45.9 MB](https://github.com/terry71666/stadium-atlas/releases/download/v2.0.0/stamford-bridge-studio.zip) |
| Old Trafford | [GLB · 48 cameras](https://github.com/terry71666/stadium-atlas/releases/download/v2.0.0/old-trafford-glb.zip) | [Python studio · 40.9 MB](https://github.com/terry71666/stadium-atlas/releases/download/v2.0.0/old-trafford-studio.zip) |
| Anfield | [GLB · 33 cameras](https://github.com/terry71666/stadium-atlas/releases/download/v1.0.0/anfield-glb.zip) | [Python studio](studio/anfield/) |
| Etihad Stadium | [GLB · 54 cameras](https://github.com/terry71666/stadium-atlas/releases/download/v1.0.0/etihad-glb.zip) | [Python studio](studio/etihad/) + [sculpture inputs](https://github.com/terry71666/stadium-atlas/releases/download/v1.0.0/etihad-foundry.zip) |

**For Blender**, unzip a GLB and import it as glTF 2.0. Switch to Material Preview and select a named camera. Old Trafford adds 12 detail views and 10 seat views in the browser, bringing the web total to 70.

**For developers**, download the studio ZIP for either new ground. Each has its own build instructions, inputs, shaders and web exporter. The original Anfield and Etihad builders live here in the repository. Their [1.0 files](https://github.com/terry71666/stadium-atlas/releases/tag/v1.0.0) remain available. See the [modelling guide](MODELLING.md) for a first edit and [version 2.0](https://github.com/terry71666/stadium-atlas/releases/tag/v2.0.0) for checksums.

## Run all four tours locally

Unzip the [source archive](https://github.com/terry71666/stadium-atlas/archive/refs/heads/main.zip), open the project folder and run these commands with Python 3.11 or newer. The viewer needs only the standard library.

```sh
python atlas.py check
python atlas.py
```

Open [127.0.0.1:8000](http://127.0.0.1:8000/). To host a copy, serve the contents of `web/` together. The standalone [Anfield](https://anfield-3d.deed.page/) and [Etihad](https://etihad-3d.deed.page/#stadium?lang=en) tours are also available.

## Share your work

These are independent fan reconstructions. Shirt selections and architecture reflect the modelled editions. The clubs have no affiliation with this project.

**Study, modify and share non-commercial adaptations with credit.** See the [reuse terms](LICENSE.md) for attribution and third-party exclusions. Club marks, likenesses, sculpture designs and other third-party artwork remain with their rights holders.

If you build a stand or try a new camera angle, [share a render or suggest the next ground](https://github.com/terry71666/stadium-atlas/issues). Include the camera name so others can find the same view.
