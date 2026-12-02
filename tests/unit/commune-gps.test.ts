// Le départ pré-rempli par le GPS prend le CENTRE de la commune, pas la position exacte :
// deux positions dans la même commune donnent donc la même clé de cache.
// Le géocodeur IGN (data.geopf.fr) et Photon sont simulés : le test tourne hors ligne.
import { afterEach, describe, expect, it, vi } from "vitest";
import { communeDuLieu } from "../../src/lib/geocodage";

const CENTRE_MONTPELLIER = { lon: 3.875771, lat: 43.611015 };

function reponse(corps: unknown, ok = true): Response {
  return { ok, json: async () => corps } as Response;
}

/** Faux IGN : le géocodage inverse rend Montpellier pour tout point, la recherche rend le centre de la commune. */
function ignMontpellier() {
  return vi.fn(async (url: string) => {
    if (url.startsWith("https://data.geopf.fr/geocodage/reverse")) {
      return reponse({ features: [{ properties: { city: "Montpellier", citycode: "34172", distance: 40 } }] });
    }
    if (url.startsWith("https://data.geopf.fr/geocodage/search")) {
      expect(url).toContain("type=municipality");
      expect(url).toContain("citycode=34172");
      return reponse({ features: [{ geometry: { coordinates: [CENTRE_MONTPELLIER.lon, CENTRE_MONTPELLIER.lat] } }] });
    }
    throw new Error(`appel inattendu : ${url}`);
  });
}

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("commune d'une position GPS", () => {
  it("un point en périphérie de Montpellier → Montpellier, au centre de la commune (pas les coordonnées exactes)", async () => {
    vi.stubGlobal("fetch", ignMontpellier());
    const l = await communeDuLieu(43.6045, 3.9193);
    expect(l).not.toBeNull();
    expect(l!.label).toBe("Montpellier");
    expect(l!.lat).toBeCloseTo(CENTRE_MONTPELLIER.lat, 5);
    expect(l!.lon).toBeCloseTo(CENTRE_MONTPELLIER.lon, 5);
    expect(Math.abs(l!.lon - 3.9193)).toBeGreaterThan(0.005); // ce ne sont pas les coordonnées du GPS
  });

  it("deux positions différentes dans Montpellier → la même clé de cache (arrondi au millième)", async () => {
    vi.stubGlobal("fetch", ignMontpellier());
    const a = await communeDuLieu(43.6045, 3.9193);
    const b = await communeDuLieu(43.619, 3.853);
    expect(a).not.toBeNull();
    expect(b).not.toBeNull();
    expect(`${a!.lat.toFixed(3)},${a!.lon.toFixed(3)}`).toBe(`${b!.lat.toFixed(3)},${b!.lon.toFixed(3)}`);
  });

  it("IGN injoignable → Photon ; une ville rendue par Photon sert de centre", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(async (url: string) => {
        if (url.startsWith("https://data.geopf.fr/")) throw new TypeError("réseau");
        if (url.startsWith("https://photon.komoot.io/reverse")) {
          return reponse({ features: [{ geometry: { coordinates: [2.3522, 48.8566] }, properties: { osm_key: "place", osm_value: "city", name: "Paris" } }] });
        }
        throw new Error(`appel inattendu : ${url}`);
      }),
    );
    const l = await communeDuLieu(48.86, 2.34);
    expect(l).toEqual({ lat: 48.8566, lon: 2.3522, label: "Paris" });
  });

  it("aucun géocodeur ne répond → null", async () => {
    vi.stubGlobal("fetch", vi.fn(async () => reponse(null, false)));
    expect(await communeDuLieu(43.6, 3.9)).toBeNull();
  });
});
