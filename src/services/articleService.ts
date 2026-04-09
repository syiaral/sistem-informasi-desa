import { 
  collection, 
  doc, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  getDoc, 
  getDocs, 
  query, 
  where, 
  orderBy, 
  limit,
  onSnapshot,
  serverTimestamp,
  increment
} from 'firebase/firestore';
import { db } from '../firebase';
import { Article, Category } from '../types';

// Categories
export const getCategories = async (): Promise<Category[]> => {
  const querySnapshot = await getDocs(collection(db, 'categories'));
  return querySnapshot.docs.map(doc => ({ id: doc.id, ...(doc.data() as object) } as Category));
};

export const subscribeToCategories = (callback: (categories: Category[]) => void) => {
  return onSnapshot(collection(db, 'categories'), (snapshot) => {
    const categories = snapshot.docs.map(doc => ({ id: doc.id, ...(doc.data() as object) } as Category));
    callback(categories);
  });
};

// Articles
export const getArticles = async (status: 'published' | 'draft' | 'all' = 'published'): Promise<Article[]> => {
  let q;
  if (status === 'all') {
    q = query(collection(db, 'articles'), orderBy('createdAt', 'desc'));
  } else {
    q = query(
      collection(db, 'articles'), 
      where('status', '==', status),
      orderBy('createdAt', 'desc')
    );
  }
  const querySnapshot = await getDocs(q);
  return querySnapshot.docs.map(doc => ({ id: doc.id, ...(doc.data() as object) } as Article));
};

export const subscribeToArticles = (status: 'published' | 'draft' | 'all', callback: (articles: Article[]) => void) => {
  let q;
  if (status === 'all') {
    q = query(collection(db, 'articles'), orderBy('createdAt', 'desc'));
  } else {
    q = query(
      collection(db, 'articles'), 
      where('status', '==', status),
      orderBy('createdAt', 'desc')
    );
  }
  return onSnapshot(q, (snapshot) => {
    const articles = snapshot.docs.map(doc => ({ id: doc.id, ...(doc.data() as object) } as Article));
    callback(articles);
  });
};

export const getArticleBySlug = async (slug: string): Promise<Article | null> => {
  const q = query(collection(db, 'articles'), where('slug', '==', slug), limit(1));
  const querySnapshot = await getDocs(q);
  if (querySnapshot.empty) return null;
  const articleDoc = querySnapshot.docs[0];
  
  // Increment view count
  await updateDoc(doc(db, 'articles', articleDoc.id), {
    viewCount: increment(1)
  });
  
  return { id: articleDoc.id, ...(articleDoc.data() as object) } as Article;
};

export const createArticle = async (article: Omit<Article, 'id' | 'createdAt' | 'updatedAt' | 'viewCount'>) => {
  return await addDoc(collection(db, 'articles'), {
    ...article,
    viewCount: 0,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
};

export const updateArticle = async (id: string, article: Partial<Article>) => {
  return await updateDoc(doc(db, 'articles', id), {
    ...article,
    updatedAt: serverTimestamp(),
  });
};

export const deleteArticle = async (id: string) => {
  return await deleteDoc(doc(db, 'articles', id));
};

export const seedInitialData = async () => {
  const categories = [
    { name: 'Berita', slug: 'berita', description: 'Kabar terbaru seputar kegiatan desa' },
    { name: 'Pengumuman', slug: 'pengumuman', description: 'Informasi resmi dari pemerintah desa' },
    { name: 'Profil', slug: 'profil', description: 'Informasi mengenai sejarah dan struktur desa' },
    { name: 'Layanan', slug: 'layanan', description: 'Informasi layanan publik desa' },
  ];

  const catsCollection = collection(db, 'categories');
  const existingCats = await getDocs(catsCollection);
  
  if (existingCats.empty) {
    for (const cat of categories) {
      await addDoc(catsCollection, cat);
    }
    return true;
  }
  return false;
};
