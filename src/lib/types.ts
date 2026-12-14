// ───────── Contenu religieux ─────────

export type Collection =
  | "Sahih Al-Bukhari"
  | "Sahih Muslim"
  | "Sunan Abu Dawud"
  | "Jami' At-Tirmidhi"
  | "Sunan An-Nasa'i"
  | "Sunan Ibn Majah";

export type Grade = "Sahih" | "Hassan" | "Da'if";

export interface Reference {
  collection: Collection;
  /** numéro du hadith dans le recueil (numérotation en ligne de sunnah.com) */
  number: string;
  note?: string;
}

export interface Vocab {
  /** mot ou expression tel qu'il apparaît dans la traduction française */
  term: string;
  definition: string;
  /** deux définitions fausses mais plausibles */
  wrong: [string, string];
}

export interface Mcq {
  q: string;
  options: string[]; // 3 ou 4
  correct: number; // index
  why: string;
}

export interface TrueFalse {
  statement: string;
  answer: boolean;
  why: string;
}

/** Ce qui est rédigé à la main pour un hadith et sert à générer ses 15 questions. */
export interface QuizBundle {
  /** formulation courte de l'enseignement principal (bonne réponse de la Q1) */
  gist: string;
  /** trois énoncés faux mais plausibles */
  wrongGists: [string, string, string];
  vocab: [Vocab, Vocab];
  trueFalse: [TrueFalse, TrueFalse];
  comprehension: [Mcq, Mcq];
  situation: { text: string; options: [string, string, string]; correct: number; why: string };
  /** mots de la traduction à masquer : 3 séries (3 mots / 3 mots / 5-6 mots) */
  blanks: [string[], string[], string[]];
  /** deux segments consécutifs de la traduction à remettre dans l'ordre : court puis long */
  order: [string, string];
  /** réponse modèle pour la reformulation libre + idées clés */
  freeAnswer: string;
  freeKeys: string[];
}

export interface Hadith {
  id: string; // slug stable
  title: string;
  themes: string[];
  narrator: string;
  intro: string;
  arabic: string;
  extractAr: string;
  translit: string;
  french: string;
  references: Reference[];
  grade: Grade;
  gradeNote: string;
  explanation: string;
  lesson: string;
  example: string;
  reflection: string;
  quiz: QuizBundle;
  /** contenu publié = relu et validé */
  status?: "draft" | "pending" | "published";
  publishDate?: string | null;
  /** questions rédigées par un administrateur : remplacent la question à cette position (1-15) */
  customQuestions?: Array<{ position: number; question: Question }>;
}

export interface DailyItem {
  id: string;
  kind: "verse" | "dua" | "action" | "teaching";
  title: string;
  arabic?: string;
  french: string;
  source?: string;
  note?: string;
}

// ───────── Questions ─────────

export type Skill = "sens" | "vocabulaire" | "texte" | "source" | "application" | "memoire";

interface QBase {
  id: string;
  skill: Skill;
  prompt: string;
  explanation: string;
  /** peut-on réessayer sans compter dans le score ? */
  retry?: boolean;
}
export interface QChoice extends QBase {
  type: "mcq" | "tf" | "definition" | "source" | "situation" | "recognition";
  options: string[];
  correct: number;
  /** texte/contexte facultatif affiché au-dessus */
  context?: string;
  rtl?: boolean;
}
export interface QCloze extends QBase {
  type: "cloze";
  /** segments : texte, ou trou (index dans `answers`) */
  parts: Array<string | { blank: number }>;
  answers: string[];
  mode: "bank" | "typed";
  bank?: string[];
  /** texte en translittération : comparaison tolérante (voyelles finales, accents) */
  phonetic?: boolean;
}
export interface QOrder extends QBase {
  type: "order";
  tokens: string[]; // mélangés
  solution: string[];
}
export interface QFree extends QBase {
  type: "free";
  modelAnswer: string;
  keys: string[];
}
export type Question = QChoice | QCloze | QOrder | QFree;

// ───────── Données utilisateur ─────────

export type Mastery = "learn" | "progress" | "memorized"; // à apprendre / en cours / mémorisé
export type Quality = "again" | "hard" | "good" | "easy";

export interface ReviewLog {
  date: string; // YYYY-MM-DD
  at: string; // ISO
  mode: "read" | "cloze" | "quiz" | "recite" | "quick";
  quality: Quality;
  score?: number; // 0-1, objectif si le mode en produit un
}

export interface QuizAttempt {
  date: string;
  correct: number;
  total: number;
}

export interface HadithProgress {
  hadithId: string;
  discoveredAt: string; // YYYY-MM-DD
  learned: boolean; // « Je l'ai appris »
  stage: number; // index dans les intervalles
  mastery: Mastery;
  nextReview: string; // YYYY-MM-DD
  lastReview: string | null;
  reviews: ReviewLog[];
  attempts: QuizAttempt[];
}

export interface QuizResult {
  id: string;
  date: string;
  at: string;
  kind: "daily" | "game" | "review";
  game?: string;
  hadithId?: string;
  correct: number;
  total: number;
  /** compétences ratées / réussies, pour le bilan */
  skills?: Record<string, { ok: number; total: number }>;
  answers?: Array<{ qid: string; skill: string; ok: boolean }>;
}

export interface Favorite {
  itemType: "hadith" | "verse" | "dua" | "teaching";
  itemId: string;
  createdAt: string;
}

export interface Settings {
  displayName: string;
  reminderTime: string; // HH:MM
  remindDaily: boolean;
  remindReviews: boolean;
  remindEncourage: boolean;
  dailyGoal: number; // activités / jour
  theme: "auto" | "light" | "dark";
  arabicSize: number; // 1 = normal
  showTranslit: boolean;
  /** Exercices : sur la traduction française, ou en phonétique (translittération de l'arabe). */
  exerciseMode?: "fr" | "phonetic";
  challengeStart: string | null;
}

export interface UserData {
  settings: Settings;
  progress: Record<string, HadithProgress>;
  results: QuizResult[];
  favorites: Favorite[];
  /** jour → nombre d'activités */
  activity: Record<string, number>;
}

export const DEFAULT_SETTINGS: Settings = {
  displayName: "",
  reminderTime: "08:00",
  remindDaily: true,
  remindReviews: true,
  remindEncourage: true,
  dailyGoal: 2,
  theme: "auto",
  arabicSize: 1,
  showTranslit: true,
  exerciseMode: "fr",
  challengeStart: null,
};

export const emptyUserData = (): UserData => ({
  settings: { ...DEFAULT_SETTINGS },
  progress: {},
  results: [],
  favorites: [],
  activity: {},
});
