export type ArticleSection = {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
};

export type Article = {
  slug: string;
  title: string;
  description: string;
  category: string;
  readingTime: string;
  image: string;
  sections: ArticleSection[];
};

// Пустой список до появления редакционных публикаций из админ-панели.
export const articles: Article[] = [];
