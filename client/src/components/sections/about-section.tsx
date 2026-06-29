import { Award, Target, Heart, Users } from "lucide-react";
import { Card } from "@/components/ui/card";

export function AboutSection() {
  const values = [
    {
      icon: Award,
      title: "Excellence",
      description: "Committed to delivering the highest quality guidance and support",
    },
    {
      icon: Target,
      title: "Results-Driven",
      description: "Focused on achieving measurable outcomes for every individual",
    },
    {
      icon: Heart,
      title: "Empathy",
      description: "Understanding and addressing unique challenges with compassion",
    },
    {
      icon: Users,
      title: "Community",
      description: "Building a supportive network for continuous growth",
    },
  ];

  return (
    <section className="py-24 bg-card" id="about">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="font-display font-bold text-3xl sm:text-4xl mb-6">
              About{" "}
              <span className="text-primary">Dr Shiv Kumar Verma</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-6">
              Dr Shiv Kumar Verma brings deep expertise in career counselling,
              educational guidance, and professional development — helping
              students and working professionals make confident, informed decisions.
            </p>
            <p className="text-lg text-muted-foreground mb-6">
              His approach combines psychometric assessments, personalised mentorship,
              and AI-augmented career intelligence to transform confusion into clarity.
            </p>
            <p className="text-lg text-muted-foreground">
              Career Intelligence Partners was founded on the belief that every
              individual deserves access to quality career guidance, regardless
              of their background or circumstances.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <Card
                  key={index}
                  className="p-6 hover-elevate active-elevate-2 transition-all"
                  data-testid={`card-value-${index}`}
                >
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-display font-semibold text-lg mb-2">
                    {value.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {value.description}
                  </p>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
