import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { GraduationCap, Heart, Users, BookOpen, ChevronRight, ArrowRight } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { motion } from "framer-motion";
import heroImageFallback from "@/assets/school-building.jpg";
import studentsImage from "@/assets/ahah.jpg";

interface HomeContent {
  hero_title: string;
  hero_subtitle: string | null;
  hero_image_url: string | null;
  why_choose_title: string;
}

const Home = () => {
  const [content, setContent] = useState<HomeContent | null>(null);

  useEffect(() => {
    const fetchContent = async () => {
      const { data } = await supabase.from("home_content").select("*").limit(1).maybeSingle();
      if (data) setContent(data);
    };
    fetchContent();
  }, []);

  const highlights = [
    { icon: GraduationCap, title: "Academic Excellence", description: "Comprehensive Senior High School programs with proven track record.", color: "from-blue-500 to-blue-700" },
    { icon: Heart, title: "Catholic Values", description: "Faith-centered education that nurtures spiritual growth and moral development.", color: "from-amber-500 to-amber-700" },
    { icon: Users, title: "Active Community", description: "Vibrant student organizations and extracurricular activities for holistic development.", color: "from-emerald-500 to-emerald-700" },
    { icon: BookOpen, title: "Well-Equipped Facilities", description: "Libraries, science laboratories, computer rooms, prayer room, and sports facilities.", color: "from-violet-500 to-violet-700" },
  ];

  const heroTitle = content?.hero_title || "Binmaley Catholic School, Inc.\nSenior High School Department";
  const heroSubtitle = content?.hero_subtitle || "Nurturing minds, hearts, and souls through excellence in Catholic education.";
  const heroImage = content?.hero_image_url || heroImageFallback;
  const whyChooseTitle = content?.why_choose_title || "Why Choose BCSI?";

  return (
    <div className="min-h-screen">

      {/* ========== HERO — CENTERED ========== */}
      <section className="relative h-[500px] md:h-[600px] overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroImage} alt="BCSI Campus" className="w-full h-full object-cover scale-105" />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/70 to-primary/50" />
        </div>

        <div className="relative z-10 h-full flex items-center justify-center">
          <div className="container mx-auto px-4 flex justify-center">
            <motion.div
              className="max-w-3xl text-center"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <p className="text-accent font-medium text-sm md:text-base mb-3 tracking-widest uppercase">
                Welcome to
              </p>

              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-primary-foreground mb-5 leading-tight whitespace-pre-line">
                {heroTitle}
              </h1>

              <p className="text-base sm:text-lg md:text-xl text-primary-foreground/85 mb-8 max-w-xl mx-auto">
                {heroSubtitle}
              </p>

              <div className="flex flex-wrap justify-center gap-4">
                <Link to="/enrollment">
                  <Button size="lg" className="rounded-full bg-accent text-accent-foreground hover:bg-accent/90 font-semibold px-8 shadow-lg">
                    Enroll Now
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>

                <Link to="/about">
                  <Button size="lg" className="rounded-full bg-transparent text-primary-foreground border-2 border-primary-foreground/60 hover:bg-primary-foreground/10 font-semibold px-8">
                    Learn More
                  </Button>
                </Link>
              </div>

            </motion.div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-1.5 bg-gradient-to-r from-accent via-primary to-accent" />
      </section>


      {/* ========== ABOUT PREVIEW ========== */}
      <section className="py-16 md:py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-10 md:gap-14 items-center">

            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <p className="text-accent font-semibold text-sm uppercase tracking-widest mb-2">About Us</p>

              <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary mb-6">
                Excellence in Catholic Education
              </h2>

              <p className="text-base md:text-lg text-muted-foreground mb-4">
                Binmaley Catholic School, Inc. (BCSI) is a leading Catholic educational institution committed to providing quality education grounded in Christian values.
              </p>

              <p className="text-base md:text-lg text-muted-foreground mb-6">
                With a rich history of academic excellence and a dedicated community of educators, we prepare our students for success in higher education and life beyond the classroom.
              </p>

              <Link to="/about">
                <Button className="group">
                  Discover Our Story
                  <ChevronRight className="ml-1 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>

            </motion.div>

            <motion.div
              className="rounded-xl shadow-2xl overflow-hidden border-4 border-accent/30"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <img src={studentsImage} alt="Students at BCSI" className="w-full h-auto hover:scale-105 transition-transform duration-500" />
            </motion.div>

          </div>
        </div>
      </section>


      {/* ========== WHY CHOOSE ========== */}
      <section className="py-16 md:py-20 bg-secondary">
        <div className="container mx-auto px-4">

          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <p className="text-accent font-semibold text-sm uppercase tracking-widest mb-2">Our Strengths</p>

            <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary">
              {whyChooseTitle}
            </h2>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {highlights.map((highlight, index) => (

              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                viewport={{ once: true }}
              >

                <Card className="border-0 shadow-lg hover:-translate-y-2 hover:shadow-2xl transition-all duration-300 h-full">

                  <CardContent className="p-6 text-center">

                    <div className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br ${highlight.color} rounded-2xl mb-4 shadow-md`}>
                      <highlight.icon className="h-8 w-8 text-white" />
                    </div>

                    <h3 className="text-xl font-serif font-bold mb-3 text-primary">
                      {highlight.title}
                    </h3>

                    <p className="text-muted-foreground text-sm">
                      {highlight.description}
                    </p>

                  </CardContent>

                </Card>

              </motion.div>

            ))}
          </div>

        </div>
      </section>


      {/* ========== CTA ========== */}
      <section className="relative py-16 md:py-20 overflow-hidden">

        <div className="absolute inset-0 bg-primary" />

        <div className="relative container mx-auto px-4 text-center text-primary-foreground">

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >

            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6">
              Join the BCSI Family Today
            </h2>

            <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto opacity-90">
              Start your journey towards academic excellence and spiritual growth. Enrollment for the upcoming School Year 2026–2027 is now open.
            </p>

            <div className="flex flex-wrap justify-center gap-4">

              <Link to="/enrollment">
                <Button size="lg" className="rounded-full bg-accent text-accent-foreground hover:bg-accent/90 font-semibold px-8 shadow-lg">
                  View Enrollment Process
                </Button>
              </Link>

              <Link to="/contact">
                <Button size="lg" className="rounded-full bg-transparent text-primary-foreground border-2 border-primary-foreground/60 hover:bg-primary-foreground/10 font-semibold px-8">
                  Contact Us
                </Button>
              </Link>

            </div>

          </motion.div>

        </div>

      </section>

    </div>
  );
};

export default Home;