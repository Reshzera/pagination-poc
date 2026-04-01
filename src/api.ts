export type Post = {
  id: number;
  title: string;
  body: string;
};

type FetchPostsResponse = {
  items: Post[];
  total: number;
};

export async function fetchPosts(
  page: number,
  pageSize: number,
  signal?: AbortSignal,
): Promise<FetchPostsResponse> {
  const response = await fetch(
    `https://jsonplaceholder.typicode.com/posts?_page=${page}&_limit=${pageSize}`,
    { signal },
  );

  const totalCount = response.headers.get("x-total-count");
  const data = (await response.json()) as Post[];

  return {
    items: data,
    total: totalCount ? Number(totalCount) : data.length,
  };
}
