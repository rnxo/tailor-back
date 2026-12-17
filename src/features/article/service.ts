import Article from "@/types/article";


const getUserTags = (tag: string) => tag;

const filterArticle = (articles: Article[]): Article[] => {
  const userTags = getUserTags('Backend');
  const filteredArticle: Article[] = articles.filter((data) => data.category === userTags);

  return filteredArticle;
}