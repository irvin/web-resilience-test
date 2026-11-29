'use strict';

function cfRayPop(headers) {
  if (!headers || typeof headers !== 'object') return null;
  const value = Object.entries(headers).find(([name]) => name.toLowerCase() === 'cf-ray')?.[1];
  if (typeof value !== 'string') return null;
  return value.trim().match(/^[a-f0-9]+-([a-z]{3})$/i)?.[1].toUpperCase() || null;
}

// A valid, explicit cf-ray location ends the location cascade in either direction.
function cfRayLocation(headers) {
  const pop = cfRayPop(headers);
  if (!pop) return null;
  return { pop, is_local: pop === 'TPE', detection_method: 'header', header_source: 'cf-ray' };
}

function websiteCategory(data) {
  const foreign = (data.test_results?.foreign?.cloud || 0) + (data.test_results?.foreign?.direct || 0);
  if (foreign) return 'foreign-dependent';
  return data.test_results?.domestic?.cloud ? 'cloud-dependent' : 'locally-contained';
}

// Offline correction overlay: preserve raw records and the original evidence.
function correctSavedLocations(data, locate, rule) {
  const changes = [];
  const domainDetails = (data.domainDetails || []).map((detail, index) => {
    const location = locate(detail.cloud_provider);
    if (!location || !/^(domestic|foreign)\/(cloud|direct)$/.test(detail.category || '')) return detail;
    const category = `${location.is_local ? 'domestic' : 'foreign'}/${detail.category.split('/')[1]}`;
    const previous = detail.cloud_provider;
    if (category === detail.category && previous.detection_method === 'header'
      && previous.is_local === location.is_local && previous.header_source === location.header_source
      && previous.pop === location.pop) return detail;
    const cloudProvider = { ...previous, ...location };
    delete cloudProvider.country;
    // These were bypassed under the corrected rule, not evidence for this decision.
    delete cloudProvider.rtt;
    delete cloudProvider.rtt_error;
    delete cloudProvider.laces;
    if (location.is_local) cloudProvider.country = 'tw';
    changes.push({ index, hostname: detail.ipinfo?.domain || '', pop: location.pop, headerSource: location.header_source,
      previousCategory: detail.category, category, previousMethod: previous.detection_method || '',
      categoryChanged: category !== detail.category });
    return { ...detail, category, cloud_provider: cloudProvider,
      location_correction: { rule, previous_category: detail.category,
        previous_cloud_provider: previous } };
  });
  if (!changes.length) return { data, changes };
  const summary = { domestic: { cloud: 0, direct: 0 }, foreign: { cloud: 0, direct: 0 } };
  for (const detail of domainDetails) {
    if (!/^(domestic|foreign)\/(cloud|direct)$/.test(detail.category || '')) continue;
    const [region, kind] = detail.category.split('/');
    summary[region][kind]++;
  }
  return { data: { ...data, domainDetails, test_results: summary }, changes };
}

module.exports = { cfRayPop, cfRayLocation, correctSavedLocations, websiteCategory };
