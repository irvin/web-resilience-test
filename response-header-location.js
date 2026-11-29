'use strict';

const { cfRayLocation, correctSavedLocations } = require('./cf-ray-location');

function responseHeaderLocation(headers) {
  if (!headers || typeof headers !== 'object') return null;
  const values = Object.fromEntries(Object.entries(headers)
    .filter(([, value]) => typeof value === 'string')
    .map(([name, value]) => [name.toLowerCase(), value.trim()]));
  // Cloudflare may front another CDN; use its response location before upstream headers.
  const cf = cfRayLocation(values);
  if (cf) return cf;
  const cloudfront = values['x-amz-cf-pop']?.match(/^([A-Z]{3})\d+(?:-[A-Z]\d+)?$/i);
  if (cloudfront) return location(cloudfront[1], 'x-amz-cf-pop');
  // Fastly lists the shield first and the user-facing edge last.
  const edge = values['x-served-by']?.split(',').at(-1).trim();
  const fastly = edge?.match(/^cache-[a-z0-9-]+-([A-Z]{3})$/i);
  if (fastly) return location(fastly[1], 'x-served-by');
  // Opaque reference IDs (x-azure-ref / x-msedge-ref) are not geographic evidence.
  return null;
}

function location(pop, source) {
  pop = pop.toUpperCase();
  return { pop, is_local: pop === 'TPE', detection_method: 'header', header_source: source };
}

function correctSavedHeaderLocations(data) {
  return correctSavedLocations(data, responseHeaderLocation, 'response-header-terminal-v1');
}

module.exports = { responseHeaderLocation, correctSavedHeaderLocations };
