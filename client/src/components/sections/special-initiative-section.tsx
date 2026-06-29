import { Heart, BookOpen, Users, Award } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export function SpecialInitiativeSection() {
  return (
    <section className="py-24 bg-gradient-to-br from-chart-2/10 to-background relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(249,115,22,0.15),transparent_60%)]" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-chart-2/20 text-chart-2 mb-6">
              <Heart className="h-4 w-4" />
              <span className="text-sm font-semibold">Special Initiative</span>
            </div>
            
            <h2 className="font-display font-bold text-3xl sm:text-4xl mb-6">
              Empowering{" "}
              <span className="text-chart-2">Marginalized Students</span>
            </h2>
            
            <p className="text-lg text-muted-foreground mb-6">
              At Career Intelligence Partners, we believe education should be
              accessible to everyone. Our special initiative focuses on
              providing quality guidance and resources to students from
              marginalized communities.
            </p>
            
            <p className="text-lg text-muted-foreground mb-8">
              Through partnerships with <span className="font-semibold text-foreground">NIOS (National Institute of Open Schooling)</span> and{" "}
              <span className="font-semibold text-foreground">SWAYAM (Study Webs of Active–Learning for Young Aspiring Minds)</span>, we offer:
            </p>
            
            <div className="grid sm:grid-cols-2 gap-4 mb-8">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-chart-2/10 flex items-center justify-center flex-shrink-0">
                  <BookOpen className="h-5 w-5 text-chart-2" />
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Free Learning Resources</h4>
                  <p className="text-sm text-muted-foreground">
                    Access to quality educational materials and online courses
                  </p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-chart-2/10 flex items-center justify-center flex-shrink-0">
                  <Users className="h-5 w-5 text-chart-2" />
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Mentorship Programs</h4>
                  <p className="text-sm text-muted-foreground">
                    One-on-one guidance from experienced mentors
                  </p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-chart-2/10 flex items-center justify-center flex-shrink-0">
                  <Award className="h-5 w-5 text-chart-2" />
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Scholarship Assistance</h4>
                  <p className="text-sm text-muted-foreground">
                    Help with finding and applying for scholarships
                  </p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-chart-2/10 flex items-center justify-center flex-shrink-0">
                  <Heart className="h-5 w-5 text-chart-2" />
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Community Support</h4>
                  <p className="text-sm text-muted-foreground">
                    Building a supportive network for continuous growth
                  </p>
                </div>
              </div>
            </div>
            
            <Link href="/contact">
              <Button size="lg" className="bg-chart-2 hover:bg-chart-2/90 text-white" data-testid="button-learn-initiative">
                Learn More About Our Initiative
              </Button>
            </Link>
          </div>
          
          <div className="relative">
            <div className="aspect-square rounded-2xl bg-gradient-to-br from-chart-2/20 to-primary/20 flex items-center justify-center p-12">
              <div className="text-center">
                <div className="text-6xl font-display font-bold text-chart-2 mb-4">500+</div>
                <p className="text-xl font-semibold mb-2">Students Empowered</p>
                <p className="text-muted-foreground">
                  Through our special initiative programs
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
