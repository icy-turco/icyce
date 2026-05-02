const ICYCE_ALPHABET = {
    // Vowels
    'a': '𐰀', 'e': '𐰁', 'ı': '𐰃', 'i': '𐰂', 
    'o': '𐰆', 'ö': '𐰇', 'u': '𐰵', 'ü': '𐰶',
    
    // Consonants (Mixed with other interesting symbols)
    'b': '𐰉', 'c': '𐰲', 'ç': '𐱇', 'd': '𐰑', 
    'f': 'ᚠ', 'g': '𐰏', 'ğ': '𐰓', 'h': '𐰴', 
    'j': '𐰕', 'k': '𐰚', 'l': '𐰞', 'm': '𐰢', 
    'n': '𐰤', 'p': '𐰯', 'r': '𐰼', 's': '𐰽', 
    'ş': '𐰿', 't': '𐱃', 'v': '𐰈', 'y': '𐰖', 
    'z': '𐰔', 'x': '𐰲', 'q': '𐰳', 'w': '𐰴',
    
    // Punctuation/Misc
    ' ': ' ', '-': '·'
};

// Icyce fixed suffixes (mapped to Turkish concepts)
// These are the "Icyce" versions in Latin script first, 
// then converted to symbols in the UI.
const ICYCE_GRAMMAR_MAP = {
    // Plural
    'plural': 'en',        // -lar, -ler
    
    // Cases
    'accusative': 'i',     // -ı, -i, -u, -ü (Evi, Okulu)
    'dative': 'a',         // -a, -e (Eve, Okula)
    'locative': 'u',       // -da, -de, -ta, -te (Evde, Okulda)
    'ablative': 'on',      // -dan, -den, -tan, -ten (Evden, Okuldan)
    'genitive': 'is',      // -ın, -in, -un, -ün (Evin, Okulun)
    
    // Tenses
    'present': 'va',       // -iyor, -yor
    'past': 're',          // -di, -dı, -tı, -tu...
    'future': 'ki',         // -ecek, -acak
    'imperative': 'o',     // (Git!, Yap!)
    
    // Persons
    'p1s': 'm',            // -ım, -im (Gidiyorum -> Gidva-m)
    'p2s': 's',            // -sın, -sin
    'p3s': 't',            // (Gidiyor -> Gidva-t)
    'p1p': 'mu',           // -ız, -iz
    'p2p': 'su',           // -sınız, -siniz
    'p3p': 'lu'            // -lar, -ler (Gidiyorlar)
};

if (typeof module !== 'undefined') {
    module.exports = { ICYCE_ALPHABET, ICYCE_GRAMMAR_MAP };
}
