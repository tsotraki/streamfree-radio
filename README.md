# 🌍 StreamFree — Free Music & Radio Aggregator

Το **StreamFree** είναι μια σύγχρονη web εφαρμογή αναζήτησης και αναπαραγωγής μουσικής και ζωντανών ραδιοφωνικών σταθμών από όλο τον κόσμο. Σχεδιασμένο με γνώμονα την ταχύτητα, την αισθητική και την ευκολία χρήσης, συγκεντρώνει εκατομμύρια πηγές σε ένα ενιαίο περιβάλλον.

---

## ✨ Κύρια Χαρακτηριστικά

### 📻 Ζωντανό Ραδιόφωνο (Live Radio)
- **Browse by Country**: Ανακάλυψε σταθμούς από οποιαδήποτε χώρα στον κόσμο με αυτόματη εμφάνιση σημαιών.
- **Top Stations**: Δες τους πιο δημοφιλείς σταθμούς παγκοσμίως (βάσει ψήφων χρηστών).
- **Genre Search**: Φίλτραρε σταθμούς ανάλογα με το είδος μουσικής (Rock, Jazz, Electronic κλπ).

### 🎨 Visual Experience & UI
- **Procedural Audio Visualizer**: Ένας προηγμένος visualizer που κινείται ρυθμικά με τη μουσική χωρίς να επηρεάζει την απόδοση του ήχου ή να προκαλεί προβλήματα CORS.
- **Fullscreen Mode**: Immersive εμπειρία με μεγάλο artwork, τίτλους και βελτιωμένα visuals.
- **Glassmorphism Design**: Σύγχρονο, σκοτεινό (dark mode) περιβάλλον με ημιδιαφανή στοιχεία και ομαλές μεταβάσεις.
- **Fallback Artworks**: Αυτόματη δημιουργία πολύχρωμων gradients για σταθμούς χωρίς λογότυπο.

### 📚 Προσωπική Βιβλιοθήκη
- **Favorites**: Αποθήκευση αγαπημένων σταθμών και τραγουδιών.
- **Recently Played**: Πλήρες ιστορικό ακροάσεων με δυνατότητα διαγραφής μεμονωμένων εγγραφών.
- **Local Persistence**: Τα δεδομένα σου αποθηκεύονται τοπικά στον browser για να είναι διαθέσιμα σε κάθε επίσκεψη.

---

## 🛠️ Τεχνολογικό Stack

- **Frontend**: [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **Styling**: Vanilla CSS (Custom UI System)
- **Icons**: [React Icons (Font Awesome)](https://react-icons.github.io/react-icons/)
- **APIs**: 
  - [Radio-Browser API](https://www.radio-browser.info/) (Community driven radio database)
  - [FlagCDN](https://flagcdn.com/) (Για τις σημαίες χωρών)

---

## 🚀 Οδηγίες Εγκατάστασης & Εκτέλεσης

Για να τρέξετε το project τοπικά:

1. **Κλωνοποιήστε το αποθετήριο**:
   ```bash
   git clone [repository-url]
   cd streamfree
   ```

2. **Εγκαταστήστε τα dependencies**:
   ```bash
   npm install
   ```

3. **Ξεκινήστε το development server**:
   ```bash
   npm run dev
   ```

4. **Build για παραγωγή**:
   ```bash
   npm run build
   ```

---

## 📂 Δομή Φακέλων (Structure)

- `/src/components`: Επαναχρησιμοποιήσιμα UI στοιχεία (Player, Visualizer, TrackCards).
- `/src/context`: Διαχείριση Global State (PlayerContext, LibraryContext).
- `/src/pages`: Οι κύριες σελίδες της εφαρμογής (Home, Search, Genres, Countries, Library).
- `/src/services`: Logic για την επικοινωνία με τα APIs.
- `/src/types.ts`: TypeScript interfaces για όλη την εφαρμογή.

---

## 🛡️ Σημειώσεις για την Ανάπτυξη
- **Audio Reliability**: Χρησιμοποιούμε procedural animation για το visualizer αντί για το Web Audio API, αποφεύγοντας έτσι τους περιορισμούς CORS των ραδιοφωνικών streams που συχνά "μπλοκάρουν" τον ήχο.
- **Provider Order**: Το `LibraryProvider` περιβάλλει το `PlayerProvider` ώστε ο player να μπορεί να ενημερώνει αυτόματα το ιστορικό ακροάσεων.

---

## 📄 Άδεια Χρήσης
Αυτό το project παρέχεται ως open-source πείραμα για εκπαιδευτικούς σκοπούς.
