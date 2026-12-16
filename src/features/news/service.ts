import News from "@/types/news";
import dummyNews from "@/dummy-data/tech-news.json";

const getUserTags = (tag: string) => tag;

const filterNews = (news: News[]): News[] => {
  const userTags = getUserTags('Backend');
  const filteredNews: News[] = news.filter((data) => data.category === userTags);

  return filteredNews;
}