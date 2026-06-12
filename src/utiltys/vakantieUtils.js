/**
 * Haal vakantiedata op voor een specifieke regio.
 */
export function getVakantieForRegio(vakantie, regio) {
  if (!vakantie) return null;

  const regioNorm = regio.toLowerCase();

  const regioLijst =
    vakantie.regions ||
    vakantie.region ||
    vakantie.regios ||
    [];

  if (!Array.isArray(regioLijst)) return null;

  let gevonden = regioLijst.find((r) => {
    const naam = (
      r.region ||
      r.regio ||
      r.name ||
      r.title ||
      ''
    ).toLowerCase();

    return naam === regioNorm || naam.includes(regioNorm);
  });

  if (!gevonden && regioLijst.length > 0) {
    gevonden = regioLijst[0];
  }

  return {
    start:
      gevonden.startdate ||
      gevonden.startDate ||
      gevonden.start ||
      gevonden.dates?.[0]?.startdate ||
      gevonden.dates?.[0]?.start ||
      '',

    end:
      gevonden.enddate ||
      gevonden.endDate ||
      gevonden.end ||
      gevonden.dates?.[0]?.enddate ||
      gevonden.dates?.[0]?.end ||
      '',
  };
}

export function getVakantieType(type) {
  const types = {
    zomervakantie: 'Zomervakantie',
    kerstvakantie: 'Kerstvakantie',
    herfstvakantie: 'Herfstvakantie',
    voorjaarsvakantie: 'Voorjaarsvakantie',
    meivakantie: 'Meivakantie',
    paasvakantie: 'Paasvakantie',
    pinkstervakantie: 'Pinkstervakantie',
  };

  return types[type?.toLowerCase()] || type || 'Vakantie';
}

export const VAKANTIE_KLEUREN = {
  zomervakantie: '#F59E0B',
  kerstvakantie: '#3B82F6',
  herfstvakantie: '#D97706',
  voorjaarsvakantie: '#10B981',
  meivakantie: '#8B5CF6',
  paasvakantie: '#EC4899',
  pinkstervakantie: '#EF4444',
};