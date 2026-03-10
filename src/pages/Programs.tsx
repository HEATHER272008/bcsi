import PageHeader from "@/components/PageHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { GraduationCap, Wrench } from "lucide-react";

const Programs = () => {
  const tracks = [
    {
      icon: GraduationCap,
      title: "Academic Track",
      description: "Designed for learners planning to pursue higher education, the Academic Track focuses on developing strong foundational skills in communication, mathematics, science, social sciences, and life and career skills. It offers a wide range of academic electives organized into clusters such as STEM, arts and humanities, business, and sports.",
      strands: [
        "STEM (Science, Technology, Engineering, and Mathematics)",
        "ABM (Accountancy, Business and Management)",
        "HUMSS (Humanities and Social Sciences)",
      ]
    },
    {
      icon: Wrench,
      title: "Technical-Vocational-Livelihood Track",
      description: "Intended for learners who prefer hands-on and industry-oriented learning, the Technical-Professional Track provides practical training aligned with industry standards, preparing students for employment, entrepreneurship, technical certification, or further skills development.",
      strands: [
        "Bread and Pastry Production (Home Economics Strand)",
        "Computer System Servicing (Information and Communication Technology Strand)",
      ]
    },
  ];

  return (
    <div className="min-h-screen">
      <PageHeader
        title="Senior High School Programs"
        subtitle="Preparing Students for Higher Education and Career Success"
      />

      <div className="container mx-auto px-4 py-16 md:py-20">
        <div className="max-w-4xl mx-auto mb-12 text-center animate-fade-in">
          <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
            BCSI's Senior High School Department offers comprehensive academic and technical-vocational
            programs designed to prepare students for their chosen career paths or higher education.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 animate-stagger">
          {tracks.map((track, index) => (
            <Card 
              key={index} 
              className="border-0 shadow-lg hover-lift overflow-hidden group"
            >
              <CardHeader className="bg-primary text-primary-foreground p-6">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-white/20 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <track.icon className="h-7 w-7" />
                  </div>
                  <CardTitle className="text-xl md:text-2xl font-serif">{track.title}</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="p-6">
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  {track.description}
                </p>
                
                <div>
                  <h4 className="font-semibold text-primary mb-3">Available Strands:</h4>
                  <ul className="space-y-2">
                    {track.strands.map((strand, idx) => (
                      <li 
                        key={idx} 
                        className="flex items-start gap-3 text-muted-foreground"
                      >
                        <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0" />
                        <span>{strand}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Additional Info */}
        <div className="mt-16 bg-secondary rounded-xl p-8 animate-fade-in">
          <h3 className="text-2xl font-serif font-bold text-primary mb-6 text-center">
            Why Choose BCSI for Senior High School?
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 text-center">
            <div className="p-4">
              <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="text-primary-foreground font-bold">1</span>
              </div>
              <h4 className="font-semibold text-foreground mb-2">Quality Education</h4>
              <p className="text-sm text-muted-foreground">Comprehensive curriculum aligned with DepEd standards</p>
            </div>
            <div className="p-4">
              <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="text-primary-foreground font-bold">2</span>
              </div>
              <h4 className="font-semibold text-foreground mb-2">Dedicated Faculty</h4>
              <p className="text-sm text-muted-foreground">Experienced and committed educators</p>
            </div>
            <div className="p-4">
              <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="text-primary-foreground font-bold">3</span>
              </div>
              <h4 className="font-semibold text-foreground mb-2">Values Formation</h4>
              <p className="text-sm text-muted-foreground">Catholic education rooted in Christian values</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Programs;
