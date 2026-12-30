/**
 * Koi artwork, sampled dot-for-dot from the footer design reference.
 *
 * Each character is one dot on the reference's square lattice (space = empty)
 * and maps to a colour in KOI_PALETTE. All coordinates are in lattice cells.
 */

export const KOI_PALETTE = {
  c: "#f9e1c0", // cream
  p: "#f4cda2", // peach
  y: "#eeb25d", // golden yellow
  o: "#e79846", // orange
  r: "#dc6340", // burnt orange
  R: "#d94d45", // coral red
  m: "#ad3036", // maroon
  l: "#f3ec65", // lemon
  g: "#d1d2d4", // pale grey
} as const;

export type KoiColor = keyof typeof KOI_PALETTE;

/** Lattice pitch in the 1316x692 reference, in px. */
export const REFERENCE_PITCH = 8.285;

/** Dot radius relative to the lattice pitch. */
export const DOT_RADIUS = 0.51;

export interface KoiArtwork {
  rows: readonly string[];
  /** Midline of the drawn pose, nose to tail. */
  spine: readonly (readonly [number, number])[];
  /** Range along the spine (cells from the nose) that carries pectoral fins. */
  fins: readonly [number, number];
}

/** Cream koi with red and orange patches. */
export const KOHAKU: KoiArtwork = {
  rows: [
    "   cyycpp",
    "  yRRyRRRRR",
    " RRRrroRRrRRc",
    " rrrrroRorrRRR",
    " RRRrroRorrroor",
    "  RRrrRRyoorrrppp",
    "  yRRRRyppoooppryyp",
    "  cooRypppccprrrryyccccc",
    "   oorccpccprrrryoyyycccp",
    "   coccpccpyyorryyrcccpccp",
    "    ccccccyyyoorryrppppc",
    "     pyycyrryyoorryppppc",
    "      cyyRyrrrroorcccppcr",
    "      oyrRRRrrryyrRopcprr",
    "      ooyRRRRrryoyyRRrrooR",
    "     opyoyRRRrrcyrryRRryRoR",
    "    oppyyrRyyyrcyyyyroroyyRR",
    "   cooppoooRRyccyRRrroorryyRR",
    "   cppogggprRcccrRRRrrrrrryyyo",
    "   pggggpp  rpccRRRRRRRrroroyyo",
    "   ccgppp   rrccrRyyccRorrrroocoo",
    "    ccc      rrpRRcccyoRRorcooccoo",
    "               RRRRccyyoRRRpopoooRRR",
    "                  RRccyyRRRpccrroopRc",
    "                   RRccpccccRrrproopppp            c",
    "                     RccccccRRrRcRpoRRppc       cccp",
    "                        ccccpRRRcRRocRyyccccccggcpcc",
    "                           cccRRccRRccRgyyyccgccccc",
    "                                 cccgcpgggyyyggppcc",
    "                                     pgpccpccggggc",
    "                                       gppppccpppcccc",
    "                                         ppccpcccppcp",
    "                                           pccppppcc",
    "                                            ppcpc",
  ],
  spine: [
    [1.82, 0.57],
    [7, 6.28],
    [12.48, 11.46],
    [18.28, 16.09],
    [24.39, 20.18],
    [30.81, 23.74],
    [37.53, 26.75],
    [44.57, 29.21],
    [51.92, 31.14],
  ],
  fins: [8, 28],
};

/** Golden koi with a burnt-orange outline. */
export const YAMABUKI: KoiArtwork = {
  rows: [
    "    ooRRRR",
    "   rrorroRRo",
    "   rooyyrror",
    "  rrooyyyrrro",
    "  rroooyoyrro",
    "   RRoyoyyyyoo",
    "   RRoyyyyylyoo",
    "    RRooyoyyyyoo",
    "    RRooyyyyyyyoy",
    "    rrooooyyyyyoo",
    "     rroooyyyyyyoo",
    "     Rorooyyyyyyyoo",
    "     RRrooolyyyyyyoo",
    "     Rmmroooyyyyyyyorr",
    "   oommmroooyyyyllyoor",
    "  ooyrmmrroorryyolrrorr",
    " yorrRmmrrooorlyyorrrrr",
    " rrrooormrrrooryyyyrrrr",
    " rroormmmrrrooroyoyyrrr",
    " rrormm   rrrooyyyoyrrrr",
    " rr       rrrrrrooylyrrr",
    "           rrrrrrryyyrrrr",
    "            rrroorlyyyrrrr",
    "              rroorlyylrrr",
    "               rrooryyylrrr",
    "                rrorryyyorr",
    "                 rroooyylrr",
    "                 rrrooyyyrr",
    "                  rrrooyyrrr",
    "                   rrroyyoorr",
    "                    rrroyyyrr",
    "                     rrooyoror",
    "                      rrroorrr",
    "                       rrroorrr",
    "                       rrrooorr",
    "                        rrroory",
    "                         rryoyr",
    "                           Royr",
    "                           RRorr",
    "                           yRooo",
    "                            Rooy",
    "                            oRoo",
    "                             Roo",
    "                             Rooo",
    "                             RRoo",
    "                            rRRoR",
    "                            rRRoo",
    "                            rrroor",
    "                            yrrrr",
    "                            yryyo",
    "                            yyyy",
    "                             yyy",
  ],
  spine: [
    [4.8, -0.52],
    [7.71, 6.16],
    [11.58, 12.21],
    [15.97, 17.93],
    [20.43, 23.6],
    [24.54, 29.49],
    [27.86, 35.91],
    [29.95, 43.12],
    [30.37, 51.41],
  ],
  fins: [8, 21],
};
