import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Calendar } from "lucide-react";
import { format } from "date-fns";
import { ScrollArea } from "@/components/ui/scroll-area";

interface BlogPost {
  id: string;
  title: string;
  content: string;
  createdAt: string | Date;
}

interface BlogModalProps {
  post: BlogPost | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function BlogModal({ post, open, onOpenChange }: BlogModalProps) {
  if (!post) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[85vh]">
        <DialogHeader>
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
            <Calendar className="h-4 w-4" />
            <span>{format(new Date(post.createdAt), 'MMMM dd, yyyy')}</span>
          </div>
          <DialogTitle className="font-display text-2xl sm:text-3xl">
            {post.title}
          </DialogTitle>
        </DialogHeader>
        <ScrollArea className="max-h-[60vh] pr-4">
          <div className="prose prose-sm max-w-none dark:prose-invert">
            <p className="text-muted-foreground leading-relaxed whitespace-pre-wrap">
              {post.content}
            </p>
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}
