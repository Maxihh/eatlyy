// 🥕 Umfassende Zutatendatenbank für eatly
// Alle gängigen Zutaten zum Kochen – Autocomplete-fähig

export interface IngredientEntry {
  name: string;       // lowercase, für Matching
  label: string;      // Anzeige-Name
  category: string;   // Kategorie
  emoji: string;      // Emoji
}

const RAW: Record<string, [string, string][]> = {
  // ===== GEMÜSE =====
  "Gemüse": [
    ["artischocken", "🥬"], ["aubergine", "🍆"], ["avocado", "🥑"],
    ["blattspinat", "🥬"], ["blumenkohl", "🥦"], ["bohnen", "🫘"],
    ["brokkoli", "🥦"], ["champignons", "🍄"], ["chicoree", "🥬"],
    ["chinakohl", "🥬"], ["erbsen", "🟢"], ["eisbergsalat", "🥬"],
    ["endiviensalat", "🥬"], ["feldsalat", "🥬"], ["fenchel", "🌿"],
    ["frühlingszwiebeln", "🧅"], ["grüne bohnen", "🫘"], ["grünkohl", "🥬"],
    ["gurke", "🥒"], ["ingwer", "🫚"], ["jalapeño", "🌶️"],
    ["karotten", "🥕"], ["kartoffeln", "🥔"], ["kirschtomaten", "🍅"],
    ["knoblauch", "🧄"], ["kohlrabi", "🥬"], ["kürbis", "🎃"],
    ["lauch", "🧅"], ["lollo rosso", "🥬"], ["mais", "🌽"],
    ["mangold", "🥬"], ["meerrettich", "🌿"], ["okra", "🌿"],
    ["oliven", "🫒"], ["pak choi", "🥬"], ["paprika", "🫑"],
    ["pastinaken", "🥕"], ["peperoni", "🌶️"], ["pfifferlinge", "🍄"],
    ["pilze", "🍄"], ["radieschen", "🌶️"], ["rettich", "🥬"],
    ["romanesco", "🥦"], ["rosenkohl", "🥬"], ["rote bete", "🟣"],
    ["rotkohl", "🥬"], ["rucola", "🥬"], ["salatgurke", "🥒"],
    ["schalotten", "🧅"], ["schwarzwurzel", "🥕"], ["sellerie", "🥬"],
    ["shiitake", "🍄"], ["sojasprossen", "🌱"], ["spargel", "🌿"],
    ["spinat", "🥬"], ["spitzkohl", "🥬"], ["steinpilze", "🍄"],
    ["steckrübe", "🥕"], ["süßkartoffel", "🍠"], ["tomate", "🍅"],
    ["tomaten", "🍅"], ["topinambur", "🥕"], ["weißkohl", "🥬"],
    ["wirsing", "🥬"], ["zucchini", "🥒"], ["zuckerschoten", "🟢"],
    ["zwiebel", "🧅"], ["bambussprossen", "🌱"], ["bärlauch", "🌿"],
    ["batavia", "🥬"], ["kapern", "🌿"], ["kresse", "🌱"],
    ["maiskolben", "🌽"], ["portobello", "🍄"], ["radicchio", "🥬"],
    ["rote zwiebel", "🧅"], ["sauerampfer", "🌿"], ["sprossen", "🌱"],
    ["staudensellerie", "🥬"], ["trüffel", "🍄"], ["wasabi", "🌿"],
    ["weiße bohnen", "🫘"], ["kidneybohnen", "🫘"], ["schwarze bohnen", "🫘"],
    ["edamame", "🫘"], ["zuckermais", "🌽"], ["austernpilze", "🍄"],
    ["enoki", "🍄"], ["kräuterseitlinge", "🍄"],
  ],

  // ===== OBST =====
  "Obst": [
    ["ananas", "🍍"], ["apfel", "🍎"], ["aprikose", "🍑"],
    ["banane", "🍌"], ["birne", "🍐"], ["blaubeeren", "🫐"],
    ["brombeeren", "🫐"], ["datteln", "🌴"], ["erdbeeren", "🍓"],
    ["feigen", "🍇"], ["granatapfel", "🍎"], ["grapefruit", "🍊"],
    ["heidelbeeren", "🫐"], ["himbeeren", "🍓"], ["johannisbeeren", "🍇"],
    ["kiwi", "🥝"], ["kokosnuss", "🥥"], ["limette", "🍋"],
    ["litschi", "🍇"], ["mandarine", "🍊"], ["mango", "🥭"],
    ["maracuja", "🍈"], ["melone", "🍈"], ["nektarine", "🍑"],
    ["orange", "🍊"], ["papaya", "🍈"], ["passionsfrucht", "🍈"],
    ["pfirsich", "🍑"], ["pflaume", "🍑"], ["preiselbeeren", "🍇"],
    ["quitte", "🍐"], ["rosinen", "🍇"], ["stachelbeeren", "🍇"],
    ["sultaninen", "🍇"], ["wassermelone", "🍈"], ["weintrauben", "🍇"],
    ["zitrone", "🍋"], ["cranberries", "🍇"], ["kumquat", "🍊"],
    ["lychee", "🍇"], ["physalis", "🍊"], ["rhabarber", "🍎"],
    ["sternfrucht", "⭐"], ["tamarinde", "🌴"],
  ],

  // ===== FLEISCH =====
  "Fleisch": [
    ["bratwurst", "🌭"], ["corned beef", "🥩"], ["entrecôte", "🥩"],
    ["filet", "🥩"], ["gulasch", "🥩"], ["hackfleisch", "🥩"],
    ["hirsch", "🦌"], ["kaninchen", "🐰"], ["kasseler", "🥩"],
    ["kotelett", "🥩"], ["lamm", "🐑"], ["lammkeule", "🐑"],
    ["lammkotelett", "🐑"], ["leberwurst", "🌭"], ["mettwurst", "🌭"],
    ["mortadella", "🌭"], ["pulled pork", "🥩"], ["rind", "🥩"],
    ["rinderbraten", "🥩"], ["rinderhack", "🥩"], ["rinderfilet", "🥩"],
    ["rindfleisch", "🥩"], ["rippchen", "🥩"], ["roastbeef", "🥩"],
    ["salami", "🌭"], ["schinken", "🥩"], ["schmorfleisch", "🥩"],
    ["schweinebraten", "🥩"], ["schweinefleisch", "🥩"], ["schweinefilet", "🥩"],
    ["schweineschnitzel", "🥩"], ["speck", "🥓"], ["steak", "🥩"],
    ["t-bone", "🥩"], ["wiener würstchen", "🌭"], ["wurst", "🌭"],
    ["gyros", "🥩"], ["kebab", "🥩"], ["biltong", "🥩"],
    ["beef jerky", "🥩"], ["cabanossi", "🌭"], ["chorizo", "🌭"],
    ["fleischwurst", "🌭"], ["leberkäse", "🥩"], ["mett", "🥩"],
    ["suppenfleisch", "🥩"], ["tafelspitz", "🥩"], ["wildschwein", "🥩"],
  ],

  // ===== GEFLÜGEL =====
  "Geflügel": [
    ["ente", "🦆"], ["entenkeule", "🦆"], ["entenbrust", "🦆"],
    ["gans", "🦆"], ["hähnchen", "🍗"], ["hähnchenbrust", "🍗"],
    ["hähnchenflügel", "🍗"], ["hähnchenschenkel", "🍗"], ["hühnerbrühe", "🍗"],
    ["perlhuhn", "🐔"], ["pute", "🦃"], ["putenbrust", "🦃"],
    ["putengeschnetzeltes", "🦃"], ["putenschnitzel", "🦃"], ["truthahn", "🦃"],
    ["wachtel", "🐔"], ["chicken nuggets", "🍗"], ["hähnchenkeule", "🍗"],
  ],

  // ===== FISCH & MEERESFRÜCHTE =====
  "Fisch": [
    ["aal", "🐟"], ["anchovis", "🐟"], ["barsch", "🐟"],
    ["calamari", "🦑"], ["dorade", "🐟"], ["flunder", "🐟"],
    ["forelle", "🐟"], ["garnelen", "🦐"], ["hecht", "🐟"],
    ["heilbutt", "🐟"], ["hering", "🐟"], ["hummer", "🦞"],
    ["jakobsmuschel", "🐚"], ["kabeljau", "🐟"], ["krabben", "🦀"],
    ["krebs", "🦀"], ["lachs", "🍣"], ["lachsfilet", "🍣"],
    ["langusten", "🦞"], ["makrele", "🐟"], ["matjes", "🐟"],
    ["miesmuscheln", "🐚"], ["muscheln", "🐚"], ["oktopus", "🐙"],
    ["pangasius", "🐟"], ["räucherlachs", "🍣"], ["rotbarsch", "🐟"],
    ["sardellen", "🐟"], ["sardinen", "🐟"], ["scampi", "🦐"],
    ["scholle", "🐟"], ["schwertfisch", "🐟"], ["seehecht", "🐟"],
    ["seelachs", "🐟"], ["shrimps", "🦐"], ["sushi-lachs", "🍣"],
    ["thunfisch", "🐟"], ["tintenfisch", "🦑"], ["wels", "🐟"],
    ["wolfsbarsch", "🐟"], ["zander", "🐟"], ["surimi", "🐟"],
    ["kaviar", "🐟"], ["nordseekrabben", "🦐"],
  ],

  // ===== MILCHPRODUKTE =====
  "Milchprodukte": [
    ["butter", "🧈"], ["buttermilch", "🥛"], ["cheddar", "🧀"],
    ["crème fraîche", "🥛"], ["dickmilch", "🥛"], ["edamer", "🧀"],
    ["emmentaler", "🧀"], ["feta", "🧀"], ["frischkäse", "🧀"],
    ["gouda", "🧀"], ["gruyère", "🧀"], ["halloumi", "🧀"],
    ["hüttenkäse", "🧀"], ["joghurt", "🥛"], ["käse", "🧀"],
    ["kefir", "🥛"], ["mascarpone", "🧀"], ["milch", "🥛"],
    ["mozzarella", "🧀"], ["paneer", "🧀"], ["parmesan", "🧀"],
    ["pecorino", "🧀"], ["provolone", "🧀"], ["quark", "🥛"],
    ["raclette-käse", "🧀"], ["ricotta", "🧀"], ["sahne", "🥛"],
    ["sauerrahm", "🥛"], ["schmand", "🥛"], ["schmelzkäse", "🧀"],
    ["schlagsahne", "🥛"], ["skyr", "🥛"], ["tilsiter", "🧀"],
    ["ziegenkäse", "🧀"], ["bergkäse", "🧀"], ["brie", "🧀"],
    ["burrata", "🧀"], ["camembert", "🧀"], ["gorgonzola", "🧀"],
    ["griechischer joghurt", "🥛"], ["kondensmilch", "🥛"],
    ["limburger", "🧀"], ["münsterkäse", "🧀"], ["roquefort", "🧀"],
    ["scamorza", "🧀"], ["whey", "🥛"],
  ],

  // ===== EIER =====
  "Eier": [
    ["eier", "🥚"], ["eigelb", "🥚"], ["eiweiß", "🥚"],
    ["wachteleier", "🥚"],
  ],

  // ===== GETREIDE & NUDELN & BROT =====
  "Getreide & Nudeln": [
    ["basmatireis", "🍚"], ["brot", "🍞"], ["brötchen", "🥖"],
    ["buchweizen", "🌾"], ["bulgur", "🌾"], ["ciabatta", "🥖"],
    ["couscous", "🌾"], ["dinkel", "🌾"], ["dinkelnudeln", "🍝"],
    ["fladenbrot", "🫓"], ["focaccia", "🥖"], ["fusilli", "🍝"],
    ["glasnudeln", "🍜"], ["gnocchi", "🥟"], ["grieß", "🌾"],
    ["haferflocken", "🌾"], ["hirse", "🌾"], ["instant-nudeln", "🍜"],
    ["jasminreis", "🍚"], ["knäckebrot", "🍞"], ["lasagneplatten", "🍝"],
    ["linguine", "🍝"], ["mais-tortilla", "🫓"], ["maultaschen", "🥟"],
    ["mehl", "🌾"], ["nachos", "🫓"], ["nudeln", "🍝"],
    ["paniermehl", "🍞"], ["penne", "🍝"], ["pizzateig", "🍕"],
    ["polenta", "🌾"], ["pumpernickel", "🍞"], ["quinoa", "🌾"],
    ["ramen-nudeln", "🍜"], ["reis", "🍚"], ["reisnudeln", "🍜"],
    ["risottoreis", "🍚"], ["roggenbrot", "🍞"], ["semmelbrösel", "🍞"],
    ["soba-nudeln", "🍜"], ["spaghetti", "🍝"], ["spätzle", "🍝"],
    ["tagliatelle", "🍝"], ["toast", "🍞"], ["tortellini", "🍝"],
    ["tortilla", "🫓"], ["udon-nudeln", "🍜"], ["vollkornbrot", "🍞"],
    ["vollkornnudeln", "🍝"], ["weizen-tortilla", "🫓"], ["wildreis", "🍚"],
    ["wrapteig", "🫓"], ["amaranth", "🌾"], ["bagel", "🥯"],
    ["blätterteig", "🥐"], ["brioche", "🥐"], ["croissant", "🥐"],
    ["ebly", "🌾"], ["emmer", "🌾"], ["farfalle", "🍝"],
    ["graupen", "🌾"], ["kamut", "🌾"], ["kichererbsennudeln", "🍝"],
    ["linsennudeln", "🍝"], ["maisstärke", "🌾"], ["müsli", "🌾"],
    ["orzo", "🍝"], ["pappardelle", "🍝"], ["pita", "🫓"],
    ["ravioli", "🍝"], ["rigatoni", "🍝"], ["semmelknödel", "🥟"],
    ["speisestärke", "🌾"], ["weizenmehl", "🌾"],
  ],

  // ===== HÜLSENFRÜCHTE =====
  "Hülsenfrüchte": [
    ["belugalinsen", "🫘"], ["berglinsen", "🫘"], ["gelbe linsen", "🫘"],
    ["grüne linsen", "🫘"], ["kichererbsen", "🫘"], ["kidneybohnen", "🫘"],
    ["linsen", "🫘"], ["mungbohnen", "🫘"], ["rote linsen", "🫘"],
    ["schwarze bohnen", "🫘"], ["tellerlinsen", "🫘"], ["weiße bohnen", "🫘"],
    ["erbsenprotein", "🫘"], ["falafel", "🧆"], ["hummus", "🫘"],
    ["lupinen", "🫘"], ["sojabohnen", "🫘"],
  ],

  // ===== NÜSSE & SAMEN =====
  "Nüsse & Samen": [
    ["cashews", "🥜"], ["chiasamen", "🌱"], ["erdnüsse", "🥜"],
    ["haselnüsse", "🌰"], ["kürbiskerne", "🌱"], ["leinsamen", "🌱"],
    ["macadamia", "🥜"], ["mandeln", "🌰"], ["mohn", "🌱"],
    ["paranüsse", "🥜"], ["pecannüsse", "🥜"], ["pinienkerne", "🌱"],
    ["pistazien", "🥜"], ["sesam", "🌱"], ["sonnenblumenkerne", "🌱"],
    ["walnüsse", "🌰"], ["kokosraspeln", "🥥"], ["hanfsamen", "🌱"],
    ["maroni", "🌰"], ["tahini", "🌱"], ["erdnussbutter", "🥜"],
    ["mandelmus", "🌰"], ["cashewmus", "🥜"],
  ],

  // ===== TOFU & VEGANES PROTEIN =====
  "Vegan/Vegetarisch": [
    ["seitan", "🌱"], ["tempeh", "🌱"], ["tofu", "🌱"],
    ["räuchertofu", "🌱"], ["seidentofu", "🌱"], ["sojagranulat", "🌱"],
    ["sojaschnetzel", "🌱"], ["veganes hack", "🌱"], ["vegane butter", "🌱"],
    ["haferdrink", "🥛"], ["hafermilch", "🥛"], ["kokosmilch", "🥥"],
    ["mandelmilch", "🥛"], ["sojamilch", "🥛"], ["sojajoghurt", "🥛"],
    ["cashewcreme", "🥛"], ["kokoscreme", "🥥"], ["veganer käse", "🧀"],
    ["hefeflocken", "🌱"], ["jackfruit", "🌱"], ["lupinen-schnitzel", "🌱"],
    ["vegane sahne", "🥛"],
  ],

  // ===== KRÄUTER =====
  "Kräuter": [
    ["basilikum", "🌿"], ["bärlauch", "🌿"], ["dill", "🌿"],
    ["estragon", "🌿"], ["kerbel", "🌿"], ["koriander", "🌿"],
    ["liebstöckel", "🌿"], ["lorbeerblatt", "🍃"], ["majoran", "🌿"],
    ["minze", "🌿"], ["oregano", "🌿"], ["petersilie", "🌿"],
    ["rosmarin", "🌿"], ["salbei", "🌿"], ["schnittlauch", "🌿"],
    ["thymian", "🌿"], ["zitronenmelisse", "🌿"], ["zitronengras", "🌿"],
    ["bohnenkraut", "🌿"], ["brunnenkresse", "🌿"], ["lorbeer", "🍃"],
    ["sauerampfer", "🌿"], ["waldmeister", "🌿"],
  ],

  // ===== GEWÜRZE =====
  "Gewürze": [
    ["anis", "🌟"], ["cayennepfeffer", "🌶️"], ["chiliflocken", "🌶️"],
    ["chilipulver", "🌶️"], ["currypaste", "🍛"], ["currypulver", "🍛"],
    ["garam masala", "🍛"], ["kardamom", "🌟"], ["koriandersamen", "🌟"],
    ["kreuzkümmel", "🌟"], ["kurkuma", "🌟"], ["muskatnuss", "🌟"],
    ["nelken", "🌟"], ["paprikapulver", "🌶️"], ["pfeffer", "🫚"],
    ["piment", "🌟"], ["ras el hanout", "🌟"], ["safran", "🌟"],
    ["salz", "🧂"], ["schwarzer pfeffer", "🫚"], ["senfkörner", "🌟"],
    ["sternanis", "🌟"], ["sumach", "🌟"], ["tandoori", "🍛"],
    ["vanille", "🌟"], ["wacholderbeeren", "🌟"], ["za'atar", "🌟"],
    ["zimt", "🌟"], ["zitronenpfeffer", "🌟"], ["cinco spice", "🌟"],
    ["fünf-gewürze-pulver", "🌟"], ["harissa-paste", "🌶️"],
    ["kümmel", "🌟"], ["miso paste", "🍛"], ["sambal oelek", "🌶️"],
    ["szechuanpfeffer", "🌶️"], ["wasabipulver", "🌟"],
  ],

  // ===== ÖLE & FETTE =====
  "Öle & Fette": [
    ["butterschmalz", "🧈"], ["erdnussöl", "🫗"], ["ghee", "🧈"],
    ["kokosöl", "🥥"], ["kürbiskernöl", "🫗"], ["leinöl", "🫗"],
    ["olivenöl", "🫒"], ["rapsöl", "🫗"], ["sesamöl", "🫗"],
    ["sonnenblumenöl", "🫗"], ["traubenkernöl", "🫗"], ["walnussöl", "🫗"],
    ["avocadoöl", "🫗"], ["margarine", "🧈"],
  ],

  // ===== SAUCEN & WÜRZMITTEL =====
  "Saucen & Würze": [
    ["ahornsirup", "🍁"], ["austernsoße", "🫗"], ["balsamico", "🫗"],
    ["bbq-sauce", "🫗"], ["brühe", "🫗"], ["chutney", "🫗"],
    ["essig", "🫗"], ["fischsauce", "🫗"], ["gemüsebrühe", "🫗"],
    ["hoisin-sauce", "🫗"], ["honig", "🍯"], ["hp-sauce", "🫗"],
    ["ketchup", "🫗"], ["majonnaise", "🫗"], ["mayonnaise", "🫗"],
    ["mirin", "🫗"], ["misopaste", "🫗"], ["oyster sauce", "🫗"],
    ["pesto", "🌿"], ["reisessig", "🫗"], ["remoulade", "🫗"],
    ["sambal", "🌶️"], ["senf", "🫗"], ["sojasauce", "🫗"],
    ["sriracha", "🌶️"], ["tabasco", "🌶️"], ["tahin", "🫗"],
    ["teriyaki-sauce", "🫗"], ["tomatenmark", "🍅"], ["tomatensauce", "🍅"],
    ["wasabi-paste", "🌿"], ["weißweinessig", "🫗"], ["worcestersauce", "🫗"],
    ["apfelessig", "🫗"], ["chimichurri", "🌿"], ["dijon-senf", "🫗"],
    ["kokosaminos", "🫗"], ["passierte tomaten", "🍅"], ["reiswein", "🫗"],
    ["rotweinessig", "🫗"], ["süße chilisauce", "🌶️"], ["tahini", "🫗"],
    ["tzatziki", "🫗"], ["xo-sauce", "🫗"],
  ],

  // ===== KONSERVEN & FERTIGPRODUKTE =====
  "Konserven & Fertig": [
    ["dosentomaten", "🥫"], ["eingelegte gurken", "🥒"],
    ["kokosmilch (dose)", "🥫"], ["mais (dose)", "🥫"],
    ["oliven (glas)", "🫒"], ["thunfisch (dose)", "🥫"],
    ["tomaten (dose)", "🥫"], ["kichererbsen (dose)", "🥫"],
    ["bohnen (dose)", "🥫"], ["artischockenherzen", "🥫"],
    ["bambussprossen (dose)", "🥫"], ["kapern (glas)", "🥫"],
    ["sardinen (dose)", "🥫"], ["sonnengetrocknete tomaten", "🥫"],
    ["getrocknete tomaten", "🥫"], ["kimchi", "🥫"],
    ["sauerkraut", "🥫"], ["ajvar", "🥫"], ["antipasti", "🥫"],
  ],

  // ===== BACKZUTATEN =====
  "Backen": [
    ["backpulver", "🧁"], ["hefe", "🧁"], ["kakaopulver", "🍫"],
    ["natron", "🧁"], ["puderzucker", "🧁"], ["schokolade", "🍫"],
    ["vanillezucker", "🧁"], ["zucker", "🧁"], ["kokosmehl", "🥥"],
    ["mandelmehl", "🌰"], ["rohrzucker", "🧁"], ["agavendicksaft", "🍯"],
    ["brauner zucker", "🧁"], ["gelatine", "🧁"], ["kokosflocken", "🥥"],
    ["marzipan", "🧁"], ["nougat", "🍫"], ["rum-aroma", "🧁"],
    ["speisestärke", "🧁"], ["tortenguss", "🧁"], ["zartbitterschokolade", "🍫"],
    ["vollmilchschokolade", "🍫"], ["weiße schokolade", "🍫"],
  ],

  // ===== GETRÄNKE & FLÜSSIGES =====
  "Flüssig": [
    ["bier", "🍺"], ["kokoswasser", "🥥"], ["orangensaft", "🧃"],
    ["rotwein", "🍷"], ["weißwein", "🍷"], ["zitronensaft", "🍋"],
    ["limettensaft", "🍋"], ["apfelsaft", "🧃"], ["cranberrysaft", "🧃"],
    ["marsala", "🍷"], ["sake", "🍶"], ["sherry", "🍷"],
    ["wasser", "💧"], ["brühe", "🫗"],
  ],
};

// Flache Liste generieren
const ALL_INGREDIENTS: IngredientEntry[] = [];
for (const [category, items] of Object.entries(RAW)) {
  for (const [name, emoji] of items) {
    ALL_INGREDIENTS.push({
      name: name.toLowerCase(),
      label: name.charAt(0).toUpperCase() + name.slice(1),
      category,
      emoji,
    });
  }
}

// Duplikate entfernen (nach name)
const seen = new Set<string>();
export const INGREDIENTS_DB: IngredientEntry[] = ALL_INGREDIENTS.filter((item) => {
  if (seen.has(item.name)) return false;
  seen.add(item.name);
  return true;
});

// Schnelle Suche: liefert passende Zutaten
export function searchIngredients(query: string, limit = 15): IngredientEntry[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];

  // Exact start match first, then contains
  const startsWith: IngredientEntry[] = [];
  const contains: IngredientEntry[] = [];

  for (const item of INGREDIENTS_DB) {
    if (item.name.startsWith(q)) {
      startsWith.push(item);
    } else if (item.name.includes(q)) {
      contains.push(item);
    }
  }

  return [...startsWith, ...contains].slice(0, limit);
}

// Alle einzigartigen Kategorien
export const INGREDIENT_CATEGORIES = [...new Set(INGREDIENTS_DB.map((i) => i.category))];

// Beliebte Zutaten für die Schnellauswahl (erweitert)
export const POPULAR_INGREDIENTS: IngredientEntry[] = INGREDIENTS_DB.filter((i) =>
  [
    "eier", "nudeln", "reis", "tomaten", "käse", "hähnchen",
    "zwiebel", "knoblauch", "kartoffeln", "brot", "milch", "butter",
    "paprika", "karotten", "spinat", "avocado", "spaghetti", "sahne",
    "hackfleisch", "lachs", "bohnen", "kichererbsen", "kokosmilch", "tofu",
    "champignons", "zucchini", "brokkoli", "gurke", "mais", "salat",
  ].includes(i.name)
);
