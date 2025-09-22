 
export default function Post({ post }) {
  return (
    <li>
      <a href={`/blog/${post.id}`}>{post.title}</a>
    </li>
  );
}
