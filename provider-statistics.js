'use strict';

// Shared provider reporting groups. This does not replace the measurement
// registry or change any saved cloud/direct or location classification.
const TARGET_PROVIDER_ASNS = Object.freeze({
  AS15169: 'Google', AS396982: 'Google', AS19527: 'Google',
  AS13335: 'Cloudflare', AS209242: 'Cloudflare',
  AS16509: 'Amazon', AS14618: 'Amazon',
  AS54113: 'Fastly',
  AS16625: 'Akamai', AS20940: 'Akamai', AS32787: 'Akamai',
  AS8075: 'Microsoft',
});

const PROVIDER_RULES = [
  { provider: 'Google', patterns: [/google/i] },
  { provider: 'Cloudflare', patterns: [/cloudflare/i] },
  { provider: 'Amazon', patterns: [/amazon/i, /\baws\b/i] },
  {
    provider: 'Data Communication (CHT)',
    patterns: [/data communication business group/i],
  },
  { provider: 'Facebook', patterns: [/facebook/i, /\bmeta\b/i] },
  { provider: 'Akamai', patterns: [/akamai/i] },
  { provider: 'Fastly', patterns: [/fastly/i] },
  {
    provider: 'Taiwan Academic (TANet)',
    patterns: [/taiwan academic network/i, /\btanet\b/i],
  },
  { provider: 'Microsoft', patterns: [/microsoft/i] },
  { provider: 'Oracle', patterns: [/oracle/i] },
  { provider: 'New Century', patterns: [/new century/i] },
  { provider: 'Yahoo', patterns: [/yahoo/i] },
  { provider: 'Automattic', patterns: [/automattic/i] },
  { provider: 'Incapsula', patterns: [/incapsula/i, /\bimperva\b/i] },
  { provider: 'Zenlayer', patterns: [/zenlayer/i] },
  { provider: 'Sony', patterns: [/sony/i] },
  { provider: 'Baidu', patterns: [/baidu/i] },
  {
    provider: 'internet content provider (yahoo jp)',
    patterns: [/internet content provider/i],
  },
  { provider: 'Byteplus', patterns: [/byteplus/i] },
  { provider: 'Magnite', patterns: [/magnite/i] },
  { provider: 'AboveNet', patterns: [/abovenet/i] },
  { provider: 'Datacamp', patterns: [/datacamp/i] },
  { provider: 'SHOPEE', patterns: [/shopee/i] },
  { provider: 'Yuan-Jhen Info', patterns: [/yuan-jhen/i] },
  { provider: 'Gamania', patterns: [/gamania/i] },
  { provider: 'Tencent', patterns: [/tencent/i] },
  { provider: 'Zhejiang Taobao', patterns: [/zhejiang taobao/i] },
  { provider: 'Taiwan Fixed Network', patterns: [/taiwan fixed network/i] },
];

function extractOrgName(org) {
  if (!org || typeof org !== 'string') return '';
  const match = org.match(/^(AS\d+)\s+(.*)$/i);
  if (match) return match[2].trim();
  return org.trim();
}

function normalizeProviderName(orgName) {
  if (!orgName) return 'Unknown';
  for (const rule of PROVIDER_RULES) {
    if (rule.patterns.some((pattern) => pattern.test(orgName))) {
      return rule.provider;
    }
  }
  return orgName;
}

function providerNameFromOrg(org) {
  if (!org || typeof org !== 'string') return 'Unknown';
  const asn = org.match(/^(AS\d+)\s+/i)?.[1]?.toUpperCase();
  if (asn && TARGET_PROVIDER_ASNS[asn]) return TARGET_PROVIDER_ASNS[asn];
  return normalizeProviderName(extractOrgName(org));
}

module.exports = { TARGET_PROVIDER_ASNS, providerNameFromOrg };
