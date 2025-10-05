# Mars Tile Sources Reference

This document lists publicly available Mars tile sources you can use with MarsLens.

## 🌐 Public Mars Tile Servers

### 1. OpenPlanetary Mars Basemap

**Provider**: OpenPlanetary  
**Coverage**: Global Mars  
**Resolution**: ~232m/pixel  
**Format**: PNG tiles

```
https://cartocdn-gusc.global.ssl.fastly.net/opmbuilder/api/v1/map/named/opm-mars-basemap-v0-2/all/{z}/{x}/{y}.png
```

**Attribution**: NASA/USGS via OpenPlanetary

---

### 2. NASA Trek - Mars Viking MDIM

**Provider**: NASA Solar System Trek  
**Coverage**: Global Mars  
**Data**: Viking Orbiter imagery  
**Format**: JPG tiles

```
https://trek.nasa.gov/tiles/Mars/EQ/Mars_Viking_MDIM21_ClrMosaic_global_232m/1.0.0//default/default028mm/{z}/{y}/{x}.jpg
```

**Note**: Uses TMS tile ordering (Y-axis inverted)  
**Attribution**: NASA/USGS

---

### 3. Mars THEMIS Day IR

**Provider**: NASA/ASU  
**Coverage**: Global Mars  
**Data**: Thermal Emission Imaging System  
**Format**: PNG tiles

```
https://astrowebmaps.wr.usgs.gov/webmapatlas/Layers/Mars_THEMIS_DayIR_100m/{z}/{x}/{y}.png
```

**Attribution**: NASA/JPL/ASU

---

### 4. Mars CTX Mosaic (High Resolution)

**Provider**: USGS Astrogeology  
**Coverage**: Partial (high-interest regions)  
**Resolution**: ~6m/pixel  
**Format**: PNG tiles

```
https://astrowebmaps.wr.usgs.gov/webmapatlas/Layers/Mars_CTX_mosaic_global_6m/{z}/{x}/{y}.png
```

**Note**: Not all regions available at high zoom  
**Attribution**: NASA/JPL/MSSS

---

### 5. Mars MOLA Elevation (Colorized)

**Provider**: USGS  
**Coverage**: Global Mars  
**Data**: Mars Orbiter Laser Altimeter  
**Format**: PNG tiles

```
https://astrowebmaps.wr.usgs.gov/webmapatlas/Layers/Mars_MOLA_blend_200m/{z}/{x}/{y}.png
```

**Attribution**: NASA/GSFC/MOLA Team

---

## 🎨 Overlay Layers

### Mars MOLA Hillshade

```
https://astrowebmaps.wr.usgs.gov/webmapatlas/Layers/Mars_MOLA_hillshade_200m/{z}/{x}/{y}.png
```

**Use**: Terrain visualization overlay  
**Recommended Opacity**: 0.5-0.7

---

### Mars Nomenclature (Labels)

```
https://planetarynames.wr.usgs.gov/tiles/mars/{z}/{x}/{y}.png
```

**Use**: Feature name labels  
**Recommended Opacity**: 1.0

---

## 📋 How to Add Tile Sources in MarsLens

1. Click **Config** button in the explorer
2. Select **Base Layer** or **Overlay Layer**
3. Enter:
   - **Name**: e.g., "Mars Viking MDIM"
   - **URL**: Paste tile URL from above
   - **Attribution**: Copy from above
4. Click **Add Layer**
5. Switch to your new layer in **Layer Control**

## 🔧 Tile URL Format

Standard tile URLs use these placeholders:
- `{z}` - Zoom level (0-12 typically)
- `{x}` - Tile column
- `{y}` - Tile row

**TMS Format** (Y-axis inverted):
- Some servers use TMS ordering
- Check "TMS" option when adding if tiles appear scrambled

## 🌍 Alternative Sources

### Mars in Google Earth Engine

Google Earth Engine provides Mars datasets but requires authentication:
- https://earthengine.google.com/

### ESA Mars Express

ESA provides HRSC imagery:
- https://www.cosmos.esa.int/web/psa/mars-express

### JMARS (Java Mission-planning and Analysis for Remote Sensing)

Desktop application with extensive Mars data:
- https://jmars.mars.asu.edu/

## ⚠️ Important Notes

### Zoom Levels

- **Low zoom (1-4)**: Global view, low detail
- **Medium zoom (5-8)**: Regional view, moderate detail
- **High zoom (9-12)**: Local view, high detail (if available)

### Data Availability

- Not all tile sources provide data at all zoom levels
- High-resolution tiles may only cover specific regions
- Some tiles may return 404 for ocean/empty areas

### Performance

- Tile loading speed depends on:
  - Your internet connection
  - Server response time
  - Tile cache status
- Use lower zoom levels for faster loading

### Attribution

Always provide proper attribution when using these tile sources:
- Display attribution in your application
- Follow NASA/USGS image use policies
- Credit specific missions (Viking, MRO, etc.)

## 🔗 Useful Resources

- **USGS Astrogeology**: https://astrogeology.usgs.gov/
- **NASA PDS Imaging**: https://pds-imaging.jpl.nasa.gov/
- **OpenPlanetary**: https://www.openplanetary.org/
- **NASA Trek**: https://trek.nasa.gov/

## 📝 Custom Tile Servers

If you have your own Mars imagery:

1. **Generate tiles** using GDAL:
   ```bash
   gdal2tiles.py -p mercator mars_image.tif output_tiles/
   ```

2. **Host tiles** on a web server

3. **Add to MarsLens** using your server URL:
   ```
   http://your-server.com/tiles/{z}/{x}/{y}.png
   ```

## 🆘 Troubleshooting

### Tiles not loading
- Check URL format (correct placeholders)
- Verify server is accessible
- Check browser console for CORS errors
- Try different zoom levels

### Tiles appear scrambled
- Toggle TMS option
- Verify coordinate system

### Slow loading
- Use lower resolution base layer
- Reduce number of active overlays
- Check internet connection

---

**Happy Exploring! 🚀🔴**

*Last updated: 2025-01-04*
