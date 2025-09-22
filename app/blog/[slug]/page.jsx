import { getPosts } from 'lib/posts';

export default async function Page({ params }) {
  const { slug } = params;
  const posts = await getPosts();
  const post = posts.find((p) => p.id === slug);

  if (!post) {
    return <h1>Post not found</h1>;
  }

  return (
    <article>
      <h1>{post.title}</h1>
      <p>{post.summary}</p>
    </article>
  );
}
