import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Mail, Phone, Calendar, MessageSquare } from "lucide-react";
import { format } from "date-fns";

interface Contact {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  subject: string;
  message: string;
  createdAt: Date;
}

export function ContactsView() {
  const { data: contacts, isLoading } = useQuery<Contact[]>({
    queryKey: ["/api/contacts"],
  });

  if (isLoading) {
    return <div>Loading contacts...</div>;
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Contact Submissions</h2>
        <Badge variant="secondary">{contacts?.length || 0} total</Badge>
      </div>

      <div className="grid gap-4">
        {contacts && contacts.length > 0 ? (
          contacts.map((contact) => (
            <Card key={contact.id} className="hover-elevate" data-testid={`contact-${contact.id}`}>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-lg" data-testid={`contact-name-${contact.id}`}>
                      {contact.name}
                    </CardTitle>
                    <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Mail className="h-4 w-4" />
                        <span data-testid={`contact-email-${contact.id}`}>{contact.email}</span>
                      </div>
                      {contact.phone && (
                        <div className="flex items-center gap-1">
                          <Phone className="h-4 w-4" />
                          <span data-testid={`contact-phone-${contact.id}`}>{contact.phone}</span>
                        </div>
                      )}
                      <div className="flex items-center gap-1">
                        <Calendar className="h-4 w-4" />
                        <span data-testid={`contact-date-${contact.id}`}>
                          {format(new Date(contact.createdAt), "MMM dd, yyyy")}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <MessageSquare className="h-4 w-4 text-muted-foreground" />
                    <span className="font-semibold text-sm">{contact.subject}</span>
                  </div>
                  <p className="text-sm text-muted-foreground whitespace-pre-wrap" data-testid={`contact-message-${contact.id}`}>
                    {contact.message}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))
        ) : (
          <Card>
            <CardContent className="py-8 text-center text-muted-foreground">
              No contact submissions yet
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
