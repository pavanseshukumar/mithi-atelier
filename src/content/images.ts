import type { Picture } from "./site";

/**
 * The site's picture library: openly licensed photographs of contemporary
 * homes and materials, from Wikimedia Commons. They set the atmosphere
 * and are never presented as the atelier's own projects. Credits are listed on
 * /credits (required for the CC BY and CC BY-SA pictures).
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

export const images = {
  livingLakeView: img("living-lake-view.jpg", 2200, 1468, "A modern living room with floor-to-ceiling windows opening onto trees and a lake", {"title":"Modern living room with large windows showing view of trees and lake in daylight","creator":"Shixart1985","license":"CC BY 2.0","page":"https://commons.wikimedia.org/wiki/File:Modern_living_room_with_large_windows_showing_view_of_trees_and_lake_in_daylight.jpg"}),
  pendantLights: img("pendant-lights.jpg", 1469, 2200, "Slim black pendant lights glowing beneath a slatted wooden ceiling", {"title":"Modern pendant lights illuminate minimalist interior design in stylish dining area during evening hours","creator":"Shixart1985","license":"CC BY 2.0","page":"https://commons.wikimedia.org/wiki/File:Modern_pendant_lights_illuminate_minimalist_interior_design_in_stylish_dining_area_during_evening_hours.jpg"}),
  headboardDetail: img("headboard-detail.jpg", 1469, 2200, "An upholstered headboard in teal and tan panels against a geometric wall", {"title":"Stylish bedroom interior featuring a unique headboard design with geometric patterns and elegant bedding decor","creator":"Shixart1985","license":"CC BY 2.0","page":"https://commons.wikimedia.org/wiki/File:Stylish_bedroom_interior_featuring_a_unique_headboard_design_with_geometric_patterns_and_elegant_bedding_decor.jpg"}),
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
  livingLakesideWood: img("living-lakeside-wood.jpg", 2200, 1466, "A living room lined in weathered timber, with deep sofas before a wall of glass onto a lake", {"title":"Lake St Clair (Unsplash)","creator":"Simon Rae","license":"CC0","page":"https://commons.wikimedia.org/wiki/File:Lake_St_Clair_(Unsplash).jpg"}),
  openPlanFlat: img("open-plan-flat.jpg", 2200, 1467, "An open-plan flat with oak floors, tall windows, a low sofa and a rug", {"title":"Flat in Budapest (Unsplash)","creator":"David Hellmann","license":"CC0","page":"https://commons.wikimedia.org/wiki/File:Flat_in_Budapest_(Unsplash).jpg"}),
  hallwayMarbleWood: img("hallway-marble-wood.jpg", 2200, 1468, "A hallway with polished marble floors, timber slats and a skylight", {"title":"Bright hallway in a modern building showcasing wood and marble design elements","creator":"Shixart1985","license":"CC BY 2.0","page":"https://commons.wikimedia.org/wiki/File:Bright_hallway_in_a_modern_building_showcasing_wood_and_marble_design_elements.jpg"}),
  wardrobeLit: img("wardrobe-lit.jpg", 1469, 2200, "A built-in wooden wardrobe lit from within, with brass hangers", {"title":"Empty wooden wardrobe closeup","creator":"Shixart1985","license":"CC BY 2.0","page":"https://commons.wikimedia.org/wiki/File:Empty_wooden_wardrobe_closeup.jpg"}),
  walnutShelves: img("walnut-shelves.jpg", 1469, 2200, "Walnut shelving with books, a sculpture and dried branches", {"title":"Modern interior design featuring wooden shelves and decorative elements","creator":"Shixart1985","license":"CC BY 2.0","page":"https://commons.wikimedia.org/wiki/File:Modern_interior_design_featuring_wooden_shelves_and_decorative_elements.jpg"}),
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
