import { Calendar, ArrowRight } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { format } from "date-fns";
import { imageUrl, type BlogPost } from "@/lib/sanity";

interface BlogSectionProps {
  posts: BlogPost[];
}

export function BlogSection({ posts }: BlogSectionProps) {
  return (
    <section className="py-24 bg-card" id="blog">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-display font-bold text-3xl sm:text-4xl mb-4">
            Latest <span className="text-primary">Insights</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Explore our articles, guides, and resources to help you on your
            journey to success.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.slice(0, 3).map((post) => (
            <Card
              key={post._id}
              className="hover-elevate active-elevate-2 transition-all flex flex-col overflow-hidden"
              data-testid={`card-blog-${post._id}`}
            >
              {post.image && (
                <img
                  src={imageUrl(post.image, 700)}
                  alt={post.image.alt || post.title}
                  className="w-full h-40 object-cover"
                  loading="lazy"
                />
              )}
              <CardHeader>
                <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                  <Calendar className="h-4 w-4" />
                  <span>{format(new Date(post.publishedAt), "MMM dd, yyyy")}</span>
                </div>
                <CardTitle className="font-display text-xl">{post.title}</CardTitle>
                <CardDescription className="line-clamp-3">{post.excerpt}</CardDescription>
              </CardHeader>
              <CardContent>
                <Link href={`/blog/${post.slug}`}>
                  <Button variant="ghost" className="group p-0" data-testid={`button-read-more-${post._id}`}>
                    Read More
                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link href="/blog">
            <Button size="lg" variant="outline" data-testid="button-view-all-posts">
              View All Posts
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
