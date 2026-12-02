import fs from 'node:fs'

const SOURCE =
  'https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_110m_land.geojson'
const STEP = 3
const MIN_LAT = -58
const MAX_LAT = 84

function inRing(point, ring) {
  const [x, y] = point
  let inside = false

  for (let i = 0, j = ring.length - 1; i < ring.length; j = i, i += 1) {
    const [xi, yi] = ring[i]
    const [xj, yj] = ring[j]
    const intersects =
      yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi

    if (intersects) inside = !inside
  }

  return inside
}

function inPolygon(point, polygon) {
  if (!inRing(point, polygon[0])) return false

  for (let i = 1; i < polygon.length; i += 1) {
    if (inRing(point, polygon[i])) return false
  }

  return true
}

function bboxOf(polygon) {
  let minX = Infinity
  let minY = Infinity
  let maxX = -Infinity
  let maxY = -Infinity

  for (const ring of polygon) {
    for (const [x, y] of ring) {
      if (x < minX) minX = x
      if (y < minY) minY = y
      if (x > maxX) maxX = x
      if (y > maxY) maxY = y
    }
  }

  return { minX, minY, maxX, maxY }
}

const response = await fetch(SOURCE)
if (!response.ok) throw new Error(`Fetch failed: ${response.status}`)
const geo = await response.json()

const polygons = []
for (const feature of geo.features) {
  const geometry = feature.geometry
  if (!geometry) continue

  if (geometry.type === 'Polygon') {
    polygons.push({
      polygon: geometry.coordinates,
      bbox: bboxOf(geometry.coordinates),
    })
  } else if (geometry.type === 'MultiPolygon') {
    for (const polygon of geometry.coordinates) {
      polygons.push({ polygon, bbox: bboxOf(polygon) })
    }
  }
}

const isLand = (lon, lat) => {
  for (const { polygon, bbox } of polygons) {
    if (
      lon < bbox.minX ||
      lon > bbox.maxX ||
      lat < bbox.minY ||
      lat > bbox.maxY
    ) {
      continue
    }

    if (inPolygon([lon, lat], polygon)) return true
  }

  return false
}

const dots = []
for (let lat = MAX_LAT - STEP / 2; lat > MIN_LAT; lat -= STEP) {
  for (let lon = -180 + STEP / 2; lon < 180; lon += STEP) {
    if (isLand(lon, lat)) {
      dots.push([
        Number((lon + 180).toFixed(2)),
        Number((90 - lat).toFixed(2)),
      ])
    }
  }
}

const lines = [
  '// Generated from Natural Earth 110m land data. Do not edit by hand.',
  '// Regenerate with scripts/generate-world-map.mjs.',
  '',
  'export const WORLD_MAP_DOTS: Array<[number, number]> = [',
  ...dots.map(([x, y]) => `  [${x}, ${y}],`),
  ']',
  '',
]

fs.writeFileSync('src/components/worldMapDots.ts', lines.join('\n'))
console.log(`Wrote ${dots.length} dots`)
