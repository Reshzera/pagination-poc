import type { Post } from '../api'

type PostListProps = {
  posts: Post[]
}

function PostList({ posts }: PostListProps) {
  return (
    <ul className="list">
      {posts.map((post) => (
        <li key={post.id} className="list__item">
          <h3>{post.title}</h3>
          <p>{post.body}</p>
        </li>
      ))}
    </ul>
  )
}

export default PostList
