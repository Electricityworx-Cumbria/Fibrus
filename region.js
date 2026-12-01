/* Which region this site plans for. The Northern Ireland and Cumbria sites share every other file;
   only this one (and firebase-config.js) differs. */
const REGION = {
  id: 'cumbria',
  name: 'Cumbria',
  short: 'GB',
  ls: 'cu.',                                // keeps Cumbria's saved data apart from the NI site on the same web address
  bounds: { lat0: 53.95, lat1: 55.25, lon0: -3.75, lon1: -2.05 },
  mid: [54.664, -2.752],                    // Penrith: where a run starts if someone's home isn't set
  // England and Wales bank holidays (gov.uk)
  bh: ['2026-01-01', '2026-04-03', '2026-04-06', '2026-05-04', '2026-05-25', '2026-08-31', '2026-12-25', '2026-12-28',
    '2027-01-01', '2027-03-26', '2027-03-29', '2027-05-03', '2027-05-31', '2027-08-30', '2027-12-27', '2027-12-28'],
  // No zone rules to start with: any crew can take any zone colour. Change them under Rules.
  zones: { Green: 'Either', White: 'Either', Grey: 'Either' },
  // Towns for the maps: name, latitude, longitude, size (1 = biggest)
  towns: [
    ['Carlisle', 54.892, -2.932, 1], ['Barrow-in-Furness', 54.111, -3.227, 1], ['Kendal', 54.328, -2.746, 1], ['Workington', 54.643, -3.544, 1], ['Whitehaven', 54.549, -3.587, 1], ['Penrith', 54.664, -2.752, 1],
    ['Keswick', 54.600, -3.134, 2], ['Cockermouth', 54.663, -3.362, 2], ['Maryport', 54.713, -3.495, 2], ['Ulverston', 54.195, -3.092, 2], ['Windermere', 54.380, -2.906, 2], ['Wigton', 54.825, -3.162, 2],
    ['Egremont', 54.481, -3.528, 2], ['Millom', 54.210, -3.271, 2], ['Appleby', 54.578, -2.488, 2], ['Brampton', 54.941, -2.734, 2], ['Ambleside', 54.431, -2.963, 2], ['Dalton-in-Furness', 54.155, -3.183, 2], ['Lancaster', 54.047, -2.801, 2],
    ['Kirkby Stephen', 54.472, -2.349, 3], ['Alston', 54.810, -2.439, 3], ['Sedbergh', 54.323, -2.528, 3], ['Kirkby Lonsdale', 54.202, -2.603, 3], ['Grange-over-Sands', 54.192, -2.913, 3], ['Silloth', 54.869, -3.385, 3],
    ['Longtown', 55.007, -2.969, 3], ['Aspatria', 54.765, -3.330, 3], ['Seascale', 54.396, -3.484, 3], ['Shap', 54.530, -2.680, 3], ['Coniston', 54.369, -3.075, 3], ['Milnthorpe', 54.227, -2.773, 3],
    ['Dalston', 54.844, -2.988, 3], ['Annan', 54.988, -3.262, 3], ['Gretna', 55.000, -3.065, 3], ['Bowness-on-Windermere', 54.364, -2.920, 3], ['Hawkshead', 54.375, -2.998, 3], ['Broughton-in-Furness', 54.278, -3.212, 3],
    ['St Bees', 54.493, -3.593, 3], ['Cleator Moor', 54.521, -3.515, 3], ['Harrington', 54.614, -3.566, 3], ['Staveley', 54.375, -2.817, 3], ['Arnside', 54.200, -2.833, 3], ['Cartmel', 54.201, -2.953, 3],
    ['Lazonby', 54.751, -2.700, 3], ['Tebay', 54.430, -2.590, 3], ['Caldbeck', 54.749, -3.051, 3], ['Bootle', 54.291, -3.393, 3], ['Ravenglass', 54.355, -3.408, 3], ['Gosforth', 54.418, -3.433, 3]
  ],
  // Water the roads go round (simplified outlines, drawn slightly inside the shore)
  water: [
    [[54.965, -3.08], [54.955, -3.20], [54.925, -3.30], [54.885, -3.38], [54.845, -3.45], [54.79, -3.52], [54.73, -3.58], [54.70, -3.75], [54.85, -3.78], [54.94, -3.62], [54.965, -3.45], [54.975, -3.30], [54.978, -3.15]], // Solway Firth
    [[54.165, -2.86], [54.17, -2.93], [54.155, -2.98], [54.17, -3.01], [54.19, -3.03], [54.18, -3.05], [54.13, -3.07], [54.07, -3.12], [54.01, -3.08], [54.02, -2.95], [54.06, -2.90], [54.11, -2.86]], // Morecambe Bay
    [[54.27, -3.215], [54.24, -3.21], [54.20, -3.215], [54.16, -3.24], [54.16, -3.26], [54.20, -3.245], [54.24, -3.235], [54.265, -3.225]], // Duddon estuary
    [[54.425, -2.962], [54.40, -2.945], [54.37, -2.930], [54.34, -2.935], [54.30, -2.945], [54.275, -2.952], [54.275, -2.958], [54.30, -2.953], [54.34, -2.945], [54.37, -2.940], [54.40, -2.955], [54.425, -2.970]], // Windermere
    [[54.605, -2.825], [54.59, -2.845], [54.575, -2.87], [54.56, -2.905], [54.545, -2.935], [54.548, -2.942], [54.565, -2.91], [54.58, -2.877], [54.595, -2.85], [54.61, -2.83]] // Ullswater
  ],
  ttro: true,                               // build work can need a TTRO (temporary traffic regulation order)
  // the Install forecast workbook
  rota: /^gb\b(?!\s*forecast)/i,            // the GB sheets for each month ("GB Nov", "GB Dec"...)
  fcSheet: /gb\s*forecast/i, fcRow: /^installs forecast/i,
  ovFibrus: /^gb volumes/i, ovPlan: /delivery plan gb/i
};
