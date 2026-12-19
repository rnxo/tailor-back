// articles テーブル（docs/db-schema.html）に合わせたモック用の型
// TODO: 列のデータ型（id や日時を string / number のどちらで持つか）は未決
interface Article {
  id: string; 
  title: string;
  url: string;
  source: string;
  category: string;
  publishedAt: string;
  fetchedAt: string;
}

export default Article
