import type { Picture } from "./site";

/**
 * The site's picture library: openly licensed photographs of contemporary
 * homes and materials, from Wikimedia Commons and Unsplash. They set the atmosphere
 * and are never presented as the atelier's own projects. Credits are listed on
 * /credits (required for the CC BY and CC BY-SA pictures; given for the rest as a courtesy).
 *
 * Replace them with the atelier's own photographs as they become available.
 */
type Credited = Picture & { title: string; creator: string; license: string; page: string };

const img = (
  file: string,
  width: number,
  height: number,
  alt: string,
  credit: { title: string; creator: string; license: string; page: string },
): Credited => ({ src: `/images/${file}`, width, height, alt, ...credit });

/** A photograph from Unsplash (free to use under the Unsplash License), credited to its photographer. */
const unsplash = (creator: string, id: string) => ({
  title: `Photograph by ${creator}`,
  creator,
  license: "Unsplash License",
  page: `https://unsplash.com/photos/${id}`,
});

export const images = {
  livingLakeView: img("living-lake-view.jpg", 2200, 1468, "A modern living room with floor-to-ceiling windows opening onto trees and a lake", {"title":"Modern living room with large windows showing view of trees and lake in daylight","creator":"Shixart1985","license":"CC BY 2.0","page":"https://commons.wikimedia.org/wiki/File:Modern_living_room_with_large_windows_showing_view_of_trees_and_lake_in_daylight.jpg"}),
  livingMarbleLounge: img("living-marble-wall.jpg", 1470, 1837, "A softly lit living room with a book-matched marble wall, a low charcoal sofa and full-height curtains", unsplash("Andy Chiu", "MfbQOer86JI")),
  chairPanelledWall: img("chair-panelled-wall.jpg", 1467, 2200, "A white leather lounge chair beside a chrome side table, against panelled ivory walls", unsplash("Franco Debartolo", "R3C91BqtJ7M")),
  livingBeamedArches: img("living-beamed-arches.jpg", 1650, 2200, "A tall living room with timber beams, a fireplace and a pair of arched windows", unsplash("Collov Home Design", "H-1j_s0dhCw")),
  livingOpenTerrace: img("living-open-terrace.jpg", 2200, 1399, "A wide living room with ivory sofas and black velvet chairs, opening onto a planted terrace", unsplash("Alberto Castillo Q.", "mx4mSkK9zeo")),
  kitchenIslandOpen: img("kitchen-island-open.jpg", 2200, 1467, "An open-plan kitchen with a white stone island, flowing into a living area with a fireplace", unsplash("Zac Gudakov", "UPbYh3A5cdg")),
  loungeDarkGold: img("lounge-dark-gold.jpg", 2200, 1228, "A dark lounge with a low black sofa, globe pendants and gold-toned artworks", unsplash("Joao Vitor Torres", "7-9QPJAB6es")),
  consoleStyled: img("console-styled.jpg", 1467, 2200, "A sculpted pale-blue console styled with books, eucalyptus and woven lanterns, before a sunlit window seat", unsplash("Toa Heftiba", "m7r1BVoWTAk")),
  livingModern: img("living-modern.jpg", 2200, 1468, "A living room with a tan sofa, a low walnut table and tall windows", {"title":"Modern living room with stylish furniture and a view of the outdoors in a cozy apartment setting","creator":"Shixart1985","license":"CC BY 2.0","page":"https://commons.wikimedia.org/wiki/File:Modern_living_room_with_stylish_furniture_and_a_view_of_the_outdoors_in_a_cozy_apartment_setting.jpg"}),
  diningTeal: img("dining-teal.jpg", 1469, 2200, "A dining table laid for a meal, with teal velvet chairs and slatted wood behind", {"title":"Dining table set for an indoor meal in a contemporary styled room with wooden accents","creator":"Shixart1985","license":"CC BY 2.0","page":"https://commons.wikimedia.org/wiki/File:Dining_table_set_for_an_indoor_meal_in_a_contemporary_styled_room_with_wooden_accents.jpg"}),
  vanityMirror: img("vanity-mirror.jpg", 1469, 2200, "A floating oak vanity beneath a round mirror", {"title":"Modern wooden vanity with round mirror in minimalistic interior design","creator":"Shixart1985","license":"CC BY 2.0","page":"https://commons.wikimedia.org/wiki/File:Modern_wooden_vanity_with_round_mirror_in_minimalistic_interior_design.jpg"}),
  suiteSeaView: img("suite-sea-view.jpg", 2200, 1645, "A suite with a low sofa before a wide picture window onto the sea", {"title":"Thiranagama Sri Lanka Riff Hotel 5-star resort Suite bedroom","creator":"Xandrium","license":"CC0","page":"https://commons.wikimedia.org/wiki/File:Thiranagama_Sri_Lanka_Riff_Hotel_5-star_resort_Suite_bedroom.jpg"}),
  apartmentCorner: img("apartment-corner.jpg", 2200, 1467, "A leather lounge chair and coffee table by tall windows above the city", {"title":"Coffee table corner in a London apartment (Unsplash)","creator":"Alexander Pemberton","license":"CC0","page":"https://commons.wikimedia.org/wiki/File:Coffee_table_corner_in_a_London_apartment_(Unsplash).jpg"}),
  diningView: img("dining-view.jpg", 2200, 1467, "A dining table before a wide window high above the city", {"title":"Dining with a view (Unsplash)","creator":"Rik van der Kroon","license":"CC0","page":"https://commons.wikimedia.org/wiki/File:Dining_with_a_view_(Unsplash).jpg"}),
  sofaSideTable: img("sofa-side-table.jpg", 2200, 1467, "A curved grey sofa arm beside a slim side table with books and flowers", {"title":"Sofa Side Table Kentwood (Unsplash)","creator":"Kari Shea","license":"CC0","page":"https://commons.wikimedia.org/wiki/File:Sofa_Side_Table_Kentwood_(Unsplash).jpg"}),
  terrazzo: img("terrazzo-floor.jpg", 1888, 1445, "A close view of a terrazzo floor with marble chips", {
    title: "Terrazzo-normal",
    creator: "Roll-Stone",
    license: "Public domain",
    page: "https://commons.wikimedia.org/wiki/File:Terrazzo-normal.jpg",
  }),
  windowIronwork: img("window-ironwork.jpg", 2200, 2200, "A bedroom window opening onto a wrought-iron balcony", {
    title: "Open bedroom window in Paris",
    creator: "John Towner",
    license: "CC0",
    page: "https://commons.wikimedia.org/wiki/File:Open_bedroom_window_in_Paris.jpg",
  }),
  wardrobeLit: img("wardrobe-lit.jpg", 1469, 2200, "A built-in wooden wardrobe lit from within, with brass hangers", {"title":"Empty wooden wardrobe closeup","creator":"Shixart1985","license":"CC BY 2.0","page":"https://commons.wikimedia.org/wiki/File:Empty_wooden_wardrobe_closeup.jpg"}),
  kitchenWhite: img("kitchen-white.jpg", 2200, 1461, "A white kitchen with a stone island, black pendant lights and bar stools", {"title":"Kitchen (Unsplash)","creator":"Naomi Hébert","license":"CC0","page":"https://commons.wikimedia.org/wiki/File:Kitchen_(Unsplash).jpg"}),
  sandstone: img("sandstone.jpg", 1800, 1350, "Honey sandstone with soft banded veining", {"title":"Sandstone Texture (2650399847)","creator":"cogdogblog","license":"CC0","page":"https://commons.wikimedia.org/wiki/File:Sandstone_Texture_(2650399847).jpg"}),
  brassBrushed: img("brass-brushed.jpg", 2000, 2000, "Brushed brass with a soft horizontal grain", {"title":"Brushed brass paint (Apollo 11) interior","creator":"NASA / Smithsonian Institution","license":"CC0","page":"https://commons.wikimedia.org/wiki/File:Brushed_brass_paint_(Apollo_11)_interior.png"}),
  marbleStatuarietto: img("marble-statuarietto.jpg", 2000, 1518, "White Statuarietto marble from Carrara with fine grey veins", {"title":"Statuarietto White Marble (Apuan Marble Formation, Carrara region, Italy)","creator":"James St. John","license":"CC BY 2.0","page":"https://commons.wikimedia.org/wiki/File:Statuarietto_White_Marble_(Apuan_Marble_Formation,_Tertiary_metamorphism_of_Jurassic_limestones;_Carrara_region,_Italy)_5_(27929860728).jpg"}),
  linen: img("linen.jpg", 1334, 2000, "A close view of natural, slubbed linen", {"title":"Linen, Texture (2242358989)","creator":"Gordana Adamovic-Mladenovic","license":"CC BY 2.0","page":"https://commons.wikimedia.org/wiki/File:Linen,_Texture_(2242358989).jpg"}),
  walnutGrain: img("walnut-grain.jpg", 2000, 1333, "Oiled walnut with a rich, flowing grain", {"title":"Oberfläche Wohnzimmertisch","creator":"Martin Lorenz","license":"CC BY-SA 3.0","page":"https://commons.wikimedia.org/wiki/File:Oberfl%C3%A4che_Wohnzimmertisch.JPG"}),
  indigoQuilt: img("indigo-quilt.jpg", 845, 2000, "A hand-stitched Japanese quilt in faded indigo", {"title":"Indigo dyed quilt from Japan","creator":"Karl Zetterström, Statens museer för världskultur","license":"CC BY 4.0","page":"https://commons.wikimedia.org/wiki/File:Indigo_dyed_quilt_from_Japan.tif"}),
  travertineIvory: img("travertine-ivory.jpg", 2000, 2000, "Pale ivory travertine with a soft rippled surface", {"title":"White ivory rippled wavy travertine square ground floor tile texture","creator":"Sisters.seamless","license":"CC0","page":"https://commons.wikimedia.org/wiki/File:White_ivory_rippled_wavy_travertine_square_ground_floor_tile_texture.jpg"}),
} satisfies Record<string, Credited>;

export const credits = Object.values(images);
