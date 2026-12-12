# Ultra Arcade Builder

**Build your controller in 3D.** Try a new layout, match the buttons to your artwork, then pull the layers apart to see the PCB underneath.

[**Abrir em português**](https://ultra-arcade.github.io/arcade-builder/) · [**Launch in English**](https://ultra-arcade.github.io/arcade-builder/?lang=en) · [Ultra Arcade Store](https://shop.ultraarcadebh.com.br/)

## Find your layout

Pick a controller below to open it in the editor.

| [FLAT](https://ultra-arcade.github.io/arcade-builder/builder.html?model=flat&lang=en) | [FLAT XL](https://ultra-arcade.github.io/arcade-builder/builder.html?model=flat-xl&lang=en) | [FLAT WXL](https://ultra-arcade.github.io/arcade-builder/builder.html?model=flat-wxl&lang=en) |
| :---: | :---: | :---: |
| [![FLAT controller](assets/previews/flat.jpg)](https://ultra-arcade.github.io/arcade-builder/builder.html?model=flat&lang=en) | [![FLAT-XL controller](assets/previews/flat-xl.jpg)](https://ultra-arcade.github.io/arcade-builder/builder.html?model=flat-xl&lang=en) | [![FLAT-WXL controller](assets/previews/flat-wxl.jpg)](https://ultra-arcade.github.io/arcade-builder/builder.html?model=flat-wxl&lang=en) |
| Compact · 218 × 127 mm | More palm space | Cross-shaped directions |

| [FLAT WXL MX](https://ultra-arcade.github.io/arcade-builder/builder.html?model=flat-wxl-mx&lang=en) | [FLAT XL14](https://ultra-arcade.github.io/arcade-builder/builder.html?model=flat-xl14&lang=en) | [FLAT WMX](https://ultra-arcade.github.io/arcade-builder/builder.html?model=flat-wmx&lang=en) |
| :---: | :---: | :---: |
| [![FLAT-WXL-MX controller](assets/previews/flat-wxl-mx.jpg)](https://ultra-arcade.github.io/arcade-builder/builder.html?model=flat-wxl-mx&lang=en) | [![FLAT-XL14 controller](assets/previews/flat-xl14.jpg)](https://ultra-arcade.github.io/arcade-builder/builder.html?model=flat-xl14&lang=en) | [![FLAT-WMX controller](assets/previews/flat-wmx.jpg)](https://ultra-arcade.github.io/arcade-builder/builder.html?model=flat-wmx&lang=en) |
| Low-profile WASD | 14 main buttons | Cherry MX and XDA caps |

| [FLAT PLAT](https://ultra-arcade.github.io/arcade-builder/builder.html?model=flat-plat&lang=en) | [FLAT PLAT ALT](https://ultra-arcade.github.io/arcade-builder/builder.html?model=flat-plat-alt&lang=en) | [FLAT SPLIT](https://ultra-arcade.github.io/arcade-builder/builder.html?model=flat-split&lang=en) |
| :---: | :---: | :---: |
| [![FLAT-PLAT controller](assets/previews/flat-plat.jpg)](https://ultra-arcade.github.io/arcade-builder/builder.html?model=flat-plat&lang=en) | [![FLAT-PLAT-ALT controller](assets/previews/flat-plat-alt.jpg)](https://ultra-arcade.github.io/arcade-builder/builder.html?model=flat-plat-alt&lang=en) | [![FLAT-SPLIT controller](assets/previews/flat-split.jpg)](https://ultra-arcade.github.io/arcade-builder/builder.html?model=flat-split&lang=en) |
| 20 buttons | 21 buttons | Leverless + Vewlix |

> **Trying the Split?** Click a button on either half to edit that module. Give the two sides different finishes or carry one design across the pair.

## From preview to order

1. **Make it yours.** Choose the acrylic, add artwork and color individual buttons. Rotate the controller to check the back and ports.
2. **Share the build.** Copy a link to your settings. Your uploaded images stay in your browser and are excluded from the link.
3. **Save your build sheet.** In **Revisão → Baixar ficha (PNG)**, download both views and your selections. Send the PNG with your order and include the original files for custom artwork.

---

<details>
<summary><strong>Developer guide · WebGL, model files and measurements</strong></summary>

## Run locally

From the repository root, start a static server:

```sh
python -m http.server 8000
```

Open [the homepage](http://127.0.0.1:8000) and choose a model, or open [the configurator](http://127.0.0.1:8000/builder.html) directly. The app uses WebGL and has no build step. Its runtime assets and Three.js dependencies are included in the repository. Artwork stays in the browser.

## Add a model

1. Add the enclosure GLB and layout JSON under `assets/`. Add the populated PCB GLB there, or reference a shared board if the model uses one.
2. Use the existing [FLAT XL layout](assets/enclosure_flat_xl_layout.json) as a reference. Dimensions and hole diameters are in millimeters, while part positions and the optional `pcb_offset_m` are in meters. The scene uses Y up, with negative Z toward the rear.
3. Add a unique model ID, display name, product URL, and asset paths to [the model catalog](assets/controllers.json). Built-in artwork is optional and its paths are relative to `assets/artworks/`.
4. Check the physical fit in top, underside, and exploded views. Verify all button positions and crop guides, then export a build sheet. A different layer stack, button type, or hardware arrangement may need renderer changes before it can be listed.

### Model notes

The renderer defaults to five layers.

The PLAT preview uses six 3 mm plates and the supplied dual-port PCB. Both upper DXF profiles omit the five auxiliary openings. The preview adds 3.7 mm holes at the actuator centers.

The PLAT ALT has 21 Choc V2 switches grouped by position and a simplified [WisdPi Tiny RP2040](https://wiki.wisdpi.com/iot/wisdpi-tiny-rp2040) aligned with the USB-C opening. The USB view shows the connector up close.

The FLAT WMX uses seven 3 mm layers, a dedicated PCB, full-height Cherry MX switches and twelve uniform blank XDA caps. Its 21 mm stack and 9.1 mm keycap height are preview assumptions.

The FLAT and FLAT XL have separate enclosures and layouts and share the same PCB asset.

The FLAT WXL has its own layout and populated PCB, aligned using the six shared mounting holes.

The FLAT WXL MX has its own WASD PCB and a mix of round caps and square XVX-style 1u caps. Its layout records the square cap profile, individual switch height, and the DXF opening for the artwork editor. The corrected WXL MX DXF aligns all 11 fasteners on both lower plates.

The FLAT XL14 uses its own 300 × 210 mm enclosure and populated PCB, with twelve 24 mm caps, two 30 mm caps, and four auxiliary buttons. Set `rgbButtons: false` for a model whose product page does not offer RGB buttons.

## Split builds

Each split entry in `assets/controllers.json` references exactly two IDs from [the module catalog](assets/modules.json), left first. Register each module once with its side, name, layout, enclosure and PCB. Use local coordinates centered on its own enclosure. Another pair can reuse either ID. The 22 mm gap is for the preview.

Choose the editing module or click one of its buttons. Materials, artwork, switch choice and controls belong to that module. Quantity and console options apply to the pair. Each module defaults to Choc V2 Red. One build sheet covers the pair. Shared links store settings by module ID. Uploaded artwork stays local.

</details>

## Legacy

The previous Construct 2 project and its original instructions are under [legacy/](legacy/README.md).

The repository retains its GPL-3.0 [license](LICENSE). The vendored Three.js code has its own [MIT license](vendor/three/LICENSE).
