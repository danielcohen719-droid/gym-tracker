# יומן אימונים

אפליקציית מעקב אימונים אישית (PWA) לאייפון. עובדת בלי אינטרנט, הנתונים נשמרים רק במכשיר.

- **טכנולוגיה:** React + Vite + TypeScript, ‏Dexie (IndexedDB), ‏vite-plugin-pwa (Service Worker)
- **תמונות תרגילים:** רובן מ-[free-exercise-db](https://github.com/yuhonas/free-exercise-db) (נחלת הכלל). איורי ה-SVG (Standing Lateral Raise Machine ועוד) נוצרו עבור האפליקציה.

### Image credits

- **Chest-Supported T-Bar Row** – frames from “[How to properly do Machine T-Bar Rows](https://commons.wikimedia.org/wiki/File:How_to_properly_do_Machine_T-Bar_Rows.webm)” by Colossus Fitness, [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/), via Wikimedia Commons. Frames extracted and cropped.
- **Bayesian Cable Curl** – “[Cable Hammer Curls from Stretch Position](https://www.flickr.com/photos/121183998@N08/43893699911)” (2 photos) by personaltrainertoronto, [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/), via Flickr. Cropped.
- **Lat Pulldown** – free-exercise-db “Close-Grip Front Lat Pulldown” (public domain), cropped.
- **Single-Arm Sulek Curl** – two frames (start and end of the rep) from the YouTube Short “Sam’s SMART Forearm BURNER” (@SamSulek_Life), cropped, on-screen caption removed; personal reference.
- **Cable Curl (Short Bar)** – free-exercise-db “Standing Biceps Cable Curl” (public domain), cropped.
- **Cable Kickback** – two frames (start and end of the rep) from “The Best & Worst TRICEPS Exercises (Ranked Using Science)” by Jeff Nippard (YouTube), cropped; used for personal reference by the app's owner.

## הרצה מקומית במחשב

```bash
npm install
npm run dev
```

ואז לפתוח את http://localhost:5173/gym-tracker/

## איך מעדכנים את האפליקציה אחרי שינוי

כל `git push` לענף `main` בונה ומפרסם אוטומטית ל-GitHub Pages (תוך 1-2 דקות).
באייפון, הגרסה החדשה נטענת בפעם הבאה שפותחים את האפליקציה (לפעמים צריך לסגור ולפתוח פעמיים).

## התקנה על האייפון

1. לפתוח ב-**Safari** את הכתובת `https://<שם-המשתמש>.github.io/gym-tracker/`
2. ללחוץ על כפתור השיתוף (ריבוע עם חץ למעלה)
3. לגלול ולבחור **"הוסף למסך הבית"** ← "הוסף"
4. לפתוח את האפליקציה פעם אחת מהאייקון כשיש אינטרנט, ולחכות כמה שניות. מעכשיו היא עובדת גם במצב טיסה.

## גיבוי

הגדרות ← "ייצוא גיבוי" ← "שמור בקבצים" (מומלץ ל-iCloud Drive). שחזור: הגדרות ← "שחזור מקובץ גיבוי".
כדאי לגבות פעם בשבוע – האפליקציה תזכיר לך, ויש כפתור "גבה עכשיו" גם במסך סיום האימון.

## מבנה הקוד

```
src/
  db.ts            מבנה הנתונים (Dexie)
  seed.ts          התוכנית ההתחלתית, התרגילים והדגשים
  lib/             לוגיקה: התחלת אימון, סטטיסטיקות, גיבוי, טיימר וצליל
  components/      רכיבים משותפים (Stepper, טיימר מנוחה, גרף, ...)
  screens/         המסכים
public/exercises/  תמונות התרגילים (נשמרות אופליין)
```
