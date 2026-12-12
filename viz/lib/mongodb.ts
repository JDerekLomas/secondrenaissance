import { MongoClient, Db } from 'mongodb';

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017';
const MONGODB_DB = process.env.MONGODB_DB || 'sourcelibrary';

let cachedClient: MongoClient | null = null;
let cachedDb: Db | null = null;

export async function connectToDatabase(): Promise<{ client: MongoClient; db: Db }> {
  if (cachedClient && cachedDb) {
    return { client: cachedClient, db: cachedDb };
  }

  const client = await MongoClient.connect(MONGODB_URI);
  const db = client.db(MONGODB_DB);

  cachedClient = client;
  cachedDb = db;

  return { client, db };
}

// Translation Project Schema
export interface TranslationProject {
  _id?: string;
  id: string;
  ia_identifier: string;
  title: string;
  creator: string;
  year: number;
  language: string;
  secondary_languages?: string[];
  place_of_publication?: string;
  total_pages: number;
  status: 'ready' | 'processing' | 'completed' | 'failed';
  description?: string;
  genre?: string;
  subjects?: string[];
  ia_url?: string;
  source_library?: string;
  forshaw_aligned?: boolean;
  forshaw_relevance?: string;
  priority?: string;
  translation_priority_score?: number;
  translation_notes?: string;
  page_structure?: {
    cover_pages?: number[];
    endpapers?: number[];
    blank_pages?: number[];
    ia_notice?: number[];
    title_page?: number;
    verso_with_stamps?: number[];
    text_start?: number;
    content_pages?: string;
  };
  scholarly_notes?: {
    pseudonym?: string;
    context?: string;
    significance?: string;
    related_works?: string[];
  };
  pages?: TranslationPage[];
  created_at: Date;
  updated_at: Date;
}

export interface TranslationPage {
  page_number: number;
  filename: string;
  image_path: string;
  page_type?: 'cover' | 'endpaper' | 'blank' | 'title_page' | 'text' | 'illustration' | 'engraving' | 'other';
  has_content: boolean;
  ocr_text?: string;
  translation_text?: string;
  summary?: string;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  processed_at?: Date;
}

export async function getProjectsCollection() {
  const { db } = await connectToDatabase();
  return db.collection<TranslationProject>('translation_projects');
}

export async function getPagesCollection() {
  const { db } = await connectToDatabase();
  return db.collection<TranslationPage>('translation_pages');
}
