/**
 * Generated width/height map for local images, used to reserve layout space and avoid shifts.
 */
const dimensions = {
  "architecture-dolatabad.webp": [1280, 880],
  "gayumars-court.webp": [690, 1000],
  "khaju-bridge.webp": [960, 640],
  "architecture-yazd-windcatcher.webp": [1280, 960],
  "azadi-tower.webp": [1280, 774],
  "craft-ardabil-carpet.webp": [1280, 668],
  "craft-carpet-detail.webp": [1280, 960],
  "craft-khatam.webp": [1094, 1600],
  "craft-miniature.webp": [1046, 1535],
  "craft-persian-carpet.webp": [1280, 853],
  "cuisine-fesenjan.webp": [1280, 851],
  "cuisine-ghormeh-sabzi.webp": [1280, 1280],
  "festival-haftsin.webp": [1280, 854],
  "festival-yalda.webp": [1280, 1034],
  "festival-chaharshanbeh.webp": [764, 600],
  "festival-sizdah-bedar.webp": [800, 533],
  "instrument-daf.webp": [1024, 767],
  "instrument-ney.webp": [686, 1600],
  "instrument-santur.webp": [795, 608],
  "instrument-setar.webp": [1200, 1600],
  "instrument-tombak.webp": [1223, 1600],
  "music-kamancheh.webp": [853, 1280],
  "music-tar.webp": [1280, 1280],
  "golestan-palace.webp": [960, 606],
  "jameh-mosque.webp": [1280, 803],
  "map-bam-alt.webp": [1280, 693],
  "map-bam.webp": [1280, 853],
  "map-bisotun-alt.webp": [1280, 960],
  "map-bisotun.webp": [1280, 778],
  "map-chogha-zanbil-alt.webp": [1280, 848],
  "map-chogha-zanbil.webp": [1280, 960],
  "map-ferdowsi-alt.webp": [1280, 1014],
  "map-ferdowsi.webp": [1280, 960],
  "map-golestan-alt.webp": [1280, 960],
  "map-hafez-alt.webp": [1280, 854],
  "map-hafez.webp": [1280, 467],
  "map-naqsh-e-jahan-alt.webp": [1280, 366],
  "map-pasargadae-alt.webp": [1280, 886],
  "map-pasargadae.webp": [1280, 960],
  "map-persepolis-alt.webp": [1280, 752],
  "map-takht-e-soleyman-alt.webp": [1280, 960],
  "map-takht-e-soleyman.webp": [1280, 960],
  "map-yazd-alt.webp": [1280, 1707],
  "map-yazd.webp": [1280, 1707],
  "naqsh-e-jahan.webp": [1280, 854],
  "parthian-statue.webp": [960, 1280],
  "persepolis.webp": [1280, 848],
  "poet-ferdowsi.webp": [448, 532],
  "poet-hafez.webp": [467, 549],
  "poet-rumi.webp": [624, 697],
  "poet-saadi.webp": [806, 1099],
  "taq-kasra.webp": [1280, 853]
};

export function getImageDimensions(source) {
  const filename = String(source).split(/[\\/]/).pop();
  const [width, height] = dimensions[filename] || [1200, 800];
  return { width, height };
}
