/**
 * Gallery items, captions, creators, licences, and source URLs.
 */
import { cultureTopics } from "../../js/data/culture.js";
import { newsPosts } from "../../js/data/news.js";
import { recipes } from "../../js/data/recipes.js";
import { sites } from "../../js/data/sites.js";
import mapPlaces from "../../js/data/map-places.json";
import { eras } from "./eras.js";
import { recipePhotos } from "./recipePhotos.js";
import { shahnamehPhotos } from "./shahnamehPhotos.js";
import { videos } from "./videos.js";

const images = import.meta.glob(
  ["../../img/**/*.{webp,jpg,jpeg,png,svg}", "!../../img/brand/**"],
  {
    eager: true,
    import: "default",
    query: "?url"
  }
);
const posters = import.meta.glob("../../media/*.webp", {
  eager: true,
  import: "default",
  query: "?url"
});

function imageUrl(path) {
  const file = String(path || "").replace(/^.*?img\//, "");
  return images[`../../img/${file}`] || `../img/${file}`;
}

function posterUrl(file) {
  return posters[`../../media/${file}`] || `../media/${file}`;
}

function creditWithLicence(credit, licence) {
  return licence ? `${credit} · ${licence}` : credit;
}

function collect() {
  const found = [];
  const seen = new Set();

  function add(item) {
    if (!item.src || !item.source || seen.has(item.source)) return;
    seen.add(item.source);
    found.push(item);
  }

  for (const site of sites) {
    for (const image of site.images) {
      add({
        id: `${site.id}-${image.src}`,
        group: "heritage",
        title: site.name,
        caption: image.alt,
        alt: image.alt,
        src: imageUrl(image.src),
        credit: image.credit,
        source: image.source,
        href: `map.html?site=${encodeURIComponent(site.id)}`
      });
    }
  }

  for (const place of mapPlaces) {
    for (const image of place.images || []) {
      add({
        id: `${place.id}-${image.src}`,
        group: "heritage",
        title: place.name,
        caption: image.alt,
        alt: image.alt,
        src: imageUrl(image.src),
        credit: image.credit,
        source: image.source,
        href: `map.html?site=${encodeURIComponent(place.id)}`
      });
    }
  }

  for (const era of eras) {
    for (const image of era.gallery || []) {
      add({
        id: `${era.id}-${image.image}`,
        group: "heritage",
        title: { fa: era.fa, en: era.en },
        caption: image.caption || image.alt,
        alt: image.alt,
        src: imageUrl(image.image),
        credit: image.credit,
        source: image.source,
        href: `era.html?id=${encodeURIComponent(era.id)}`
      });
    }
  }

  for (const topic of cultureTopics) {
    for (const image of topic.gallery || []) {
      add({
        id: `${topic.id}-${image.image}`,
        group: "culture",
        title: topic.title,
        caption: image.caption || image.alt,
        alt: image.alt,
        src: imageUrl(image.image),
        credit: image.credit,
        source: image.source,
        href: `${topic.id}.html`
      });
    }
  }

  for (const [id, photo] of Object.entries(recipePhotos)) {
    const recipe = recipes.find((item) => item.id === id);
    add({
      id: `recipe-${id}`,
      group: "food",
      title: recipe?.name || photo.alt,
      caption: photo.alt,
      alt: photo.alt,
      src: photo.src,
      credit: creditWithLicence(photo.credit, photo.license),
      source: photo.source,
      href: recipe ? `recipe.html?id=${encodeURIComponent(recipe.id)}` : "cuisine.html"
    });
  }

  for (const [id, photo] of Object.entries(shahnamehPhotos)) {
    add({
      id: `shahnameh-${id}`,
      group: "art",
      title: photo.title || photo.alt,
      caption: photo.alt,
      alt: photo.alt,
      src: photo.src,
      credit: creditWithLicence(photo.credit, photo.license),
      source: photo.source,
      href: "shahnameh.html"
    });
  }

  for (const video of videos) {
    add({
      id: `video-${video.id}`,
      group: "video",
      title: video.title,
      caption: video.caption,
      alt: video.title,
      src: posterUrl(video.poster),
      credit: video.credit,
      source: video.source,
      href: "downloads.html#videos",
      video: true
    });
  }

  for (const post of newsPosts) {
    add({
      id: `news-${post.id}`,
      group: "news",
      title: post.title,
      caption: post.imageAlt,
      alt: post.imageAlt,
      src: imageUrl(post.image),
      credit: post.imageCredit,
      source: post.imageSource,
      href: `news-article.html?id=${encodeURIComponent(post.id)}`
    });
  }

  return found;
}

export const galleryImages = collect();
