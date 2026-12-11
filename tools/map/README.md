# Offline map data

The heritage map is rendered from `src/data/iranMap.json`, a small bundle of
province and neighbouring-country outlines. It is generated from Natural Earth,
which is public domain, so the site never depends on a third-party tile server.

## Rebuilding the bundle

Download the two source files into this directory:

```powershell
curl.exe -L -o tools/map/ne_10m_admin_1.geojson "https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_10m_admin_1_states_provinces.geojson"
curl.exe -L -o tools/map/ne_50m_admin_0.geojson "https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_50m_admin_0_countries.geojson"
```

Then run:

```powershell
node tools/map/build-map-data.mjs
```

The script keeps Iran's 31 provinces from the 1:10m admin-1 file, simplifies
their geometry, and adds outlines for Iran's neighbours from the 1:50m
admin-0 file. The GB files from the earlier attempt are not used; they held
HTML error pages instead of GeoJSON.

The raw downloads are ignored by Git because they are large and reproducible.
Commit the regenerated `src/data/iranMap.json` instead.
