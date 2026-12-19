import Image from 'next/image';
import type { PostSummary } from '@/lib/blog';
import { BLUR_DATA_URL } from '@/lib/image';
import { Link } from '@/i18n/navigation';

interface BlogGridProps {
    posts: PostSummary[];
    minReadLabel: string;
}

export default function BlogGrid({ posts, minReadLabel }: BlogGridProps) {
    return (
        <div className="blog-grid">
            {posts.map((post) => (
                <article key={post.slug} className="blog-card reveal">
                    <Link href={{ pathname: '/blog/[slug]', params: { slug: post.slug } }}>
                        <div className="blog-card-cover">
                            <Image
                                src={post.cover}
                                alt={post.title}
                                fill
                                sizes="(max-width: 600px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                style={{ objectFit: 'cover' }}
                                placeholder="blur"
                                blurDataURL={BLUR_DATA_URL}
                            />
                        </div>
                        <div className="blog-card-body">
                            {post.tags[0] && <span className="blog-card-tag">{post.tags[0]}</span>}
                            <h3>{post.title}</h3>
                            <p className="blog-card-excerpt">{post.excerpt}</p>
                            <div className="blog-card-meta">
                                <span>{new Date(post.date).toLocaleDateString()}</span>
                                <span>&middot;</span>
                                <span>{post.minutes} {minReadLabel}</span>
                            </div>
                        </div>
                    </Link>
                </article>
            ))}
        </div>
    );
}
