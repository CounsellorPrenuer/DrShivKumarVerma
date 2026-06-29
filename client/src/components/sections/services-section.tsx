import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { imageUrl, type Service } from "@/lib/sanity";

interface ServicesSectionProps {
  services: Service[];
}

export function ServicesSection({ services }: ServicesSectionProps) {
  return (
    <section className="py-24" id="services">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-display font-bold text-3xl sm:text-4xl mb-4">
            Our <span className="text-primary">Services</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Comprehensive solutions designed to support your personal and
            professional growth at every stage.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service) => (
            <Card
              key={service._id}
              className="hover-elevate active-elevate-2 transition-all flex flex-col overflow-hidden"
              data-testid={`card-service-${service._id}`}
            >
              {service.image && (
                <img
                  src={imageUrl(service.image, 600)}
                  alt={service.image.alt || service.title}
                  className="w-full h-36 object-cover"
                  loading="lazy"
                />
              )}
              <CardHeader>
                <CardTitle className="font-display text-xl">{service.title}</CardTitle>
                <CardDescription>{service.description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link href="/services">
            <Button size="lg" variant="outline" data-testid="button-view-all-services">
              View All Services
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
