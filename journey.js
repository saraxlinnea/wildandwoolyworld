// Wild & Wooly World — Art Journey page: regions and geographic sort order.
// Consumes WORKS from works.js. Unlocated / non-coast pieces → "Studio & Elsewhere" at the end.

const JOURNEY_REGIONS = [
  {
    id: 'marin',
    label: 'Marin & North Bay',
    lead: 'Mount Tamalpais and the North Bay hills.',
  },
  {
    id: 'sf-gate',
    label: 'San Francisco & the Gate',
    lead: "Land's End, the Marin Headlands, and views of the Golden Gate.",
  },
  {
    id: 'north-peninsula',
    label: 'Daly City & Fort Funston',
    lead: 'Cliffs, paragliders, and dog heaven above the open Pacific.',
  },
  {
    id: 'pacifica',
    label: 'Pacifica & Mori Point',
    lead: 'Pacifica State Beach, restored bluffs, and spring superbloom.',
  },
  {
    id: 'montara',
    label: "Montara & Devil's Slide",
    lead: 'Highway 1, Montara Mountain, and foggy trails above the shore.',
  },
  {
    id: 'coastside',
    label: 'Half Moon Bay & El Granada',
    lead: "The Coastside curve — Miramar, Princeton, Maverick's, and views from the studio.",
  },
  {
    id: 'south-coast',
    label: 'Pigeon Point & Pescadero',
    lead: 'Lighthouse country, coves, redwood creeks, and the southern shore.',
  },
  {
    id: 'beyond',
    label: 'Studio & Elsewhere',
    lead: 'California hills, Swedish forest, Sierras, Maui — pieces without a mapped place.',
  },
];

function assignJourneyRegion(work) {
  if (!work.location) return 'beyond';
  const lat = work.location.lat;
  if (lat >= 37.87) return 'marin';
  if (lat >= 37.765) return 'sf-gate';
  if (lat >= 37.665) return 'north-peninsula';
  if (lat >= 37.575) return 'pacifica';
  if (lat >= 37.515) return 'montara';
  if (lat >= 37.395) return 'coastside';
  return 'south-coast';
}

function journeyWorkSlug(title) {
  return title
    .toLowerCase()
    .replace(/[''']/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

function journeyPieceLayout(dimensions) {
  if (!dimensions) return 'stack';
  const nums = dimensions.split('×').map(s => parseFloat(s.trim()));
  if (nums.length < 2 || !nums[0] || !nums[1]) return 'stack';
  return nums[0] / nums[1] > 1.25 ? 'wide' : 'stack';
}

function buildJourney(works, direction) {
  direction = direction || 'north-south';
  const northFirst = direction === 'north-south';
  const buckets = Object.fromEntries(JOURNEY_REGIONS.map(r => [r.id, []]));

  works
    .filter(w => w.image)
    .forEach(w => {
      buckets[assignJourneyRegion(w)].push(w);
    });

  for (const region of JOURNEY_REGIONS) {
    if (region.id === 'beyond') {
      buckets.beyond.sort((a, b) =>
        (a.section + a.title).localeCompare(b.section + b.title)
      );
    } else {
      buckets[region.id].sort((a, b) => {
        const dLat = northFirst
          ? b.location.lat - a.location.lat
          : a.location.lat - b.location.lat;
        return dLat !== 0 ? dLat : a.title.localeCompare(b.title);
      });
    }
  }

  let plan = JOURNEY_REGIONS
    .map(region => ({
      id: region.id,
      label: region.label,
      lead: region.lead,
      works: buckets[region.id],
    }))
    .filter(region => region.works.length > 0);

  if (!northFirst) {
    const beyond = plan.find(r => r.id === 'beyond');
    plan = plan.filter(r => r.id !== 'beyond').reverse();
    if (beyond) plan.push(beyond);
  }

  return plan;
}
