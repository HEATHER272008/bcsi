import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import PageHeader from "@/components/PageHeader";
import { Card, CardContent } from "@/components/ui/card";
import { Loader2 } from "lucide-react";
import placeholderPerson from "@/assets/placeholder-person.jpg";

interface Personnel {
  id: string;
  name: string;
  position: string;
  department: string | null;
  description: string | null;
  photo_url: string | null;
  display_order: number | null;
}

const Personnel = () => {
  const [personnel, setPersonnel] = useState<Personnel[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPersonnel();
  }, []);

  const fetchPersonnel = async () => {
    const { data } = await supabase
      .from("personnel")
      .select("*")
      .eq("is_active", true)
      .order("display_order");

    if (data) {
      const filteredData = data.filter((p) => {
        const pos = p.position?.toLowerCase() || "";
        const dept = p.department?.toLowerCase() || "";

        if (pos.includes("jhs") || pos.includes("junior high")) return false;
        if (dept.includes("elementary") || dept.includes("junior high")) return false;

        return true;
      });

      setPersonnel(filteredData);
    }

    setLoading(false);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  /* ================= GROUPS ================= */
  const administration = personnel.filter((p) => {
    const pos = p.position?.toLowerCase() || "";
    return (
      p.department === "Administration" ||
      pos.includes("director") ||
      (pos.includes("principal") && p.department === "Senior High School")
    );
  });

  const director = administration.find((p) =>
    p.position?.toLowerCase().includes("director")
  );

  const otherAdmins = administration.filter((p) => p !== director);

  const teachingStaff = personnel.filter(
    (p) =>
      p.department &&
      !["Administration", "Office Personnel", "General Services"].includes(
        p.department
      ) &&
      !administration.includes(p)
  );

  const departments = teachingStaff.reduce((acc, person) => {
    const dept = person.department || "Other";
    if (!acc[dept]) acc[dept] = [];
    acc[dept].push(person);
    return acc;
  }, {} as Record<string, Personnel[]>);

  const officePersonnel = personnel.filter(
    (p) => p.department === "Office Personnel"
  );

  const generalServices = personnel.filter(
    (p) => p.department === "General Services"
  );

  /* ================= STYLES ================= */
  const cardHover =
    "transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl";

  const photoRing =
    "relative rounded-full overflow-hidden ring-4 ring-primary/30";

  return (
    <div className="min-h-screen bg-background">
      <PageHeader title="Our Personnel" subtitle="Meet the dedicated team behind BCSI" />

      <div className="container mx-auto px-4 py-12 space-y-16">

        {/* ================= ADMINISTRATION ================= */}
        {administration.length > 0 && (
          <section>
            <h2 className="text-3xl font-serif font-bold text-primary text-center mb-10">
              Administration
            </h2>

            {director && (
              <div className="flex justify-center mb-10">
                <Card className={`w-64 text-center ${cardHover}`}>
                  <CardContent className="pt-6 flex flex-col items-center">
                    <div className={`${photoRing} w-32 h-32 mb-4`}>
                      <img
                        src={director.photo_url || placeholderPerson}
                        alt={director.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <p className="font-semibold text-lg text-foreground">
                      {director.name}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {director.position}
                    </p>
                  </CardContent>
                </Card>
              </div>
            )}

            {otherAdmins.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 justify-items-center">
                {otherAdmins.map((person) => (
                  <Card key={person.id} className={`w-full max-w-[240px] text-center ${cardHover}`}>
                    <CardContent className="pt-6 flex flex-col items-center">
                      <div className={`${photoRing} w-24 h-24 mb-4`}>
                        <img
                          src={person.photo_url || placeholderPerson}
                          alt={person.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <p className="font-semibold text-foreground">
                        {person.name}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {person.position}
                      </p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </section>
        )}

        {/* ================= TEACHING FACULTY ================= */}
        {Object.keys(departments).length > 0 && (
          <section>
            <h2 className="text-3xl font-serif font-bold text-primary text-center mb-10">
              Teaching Faculty
            </h2>

            {Object.entries(departments).map(([deptName, teachers]) => (
              <div key={deptName} className="mb-10">
                <h3 className="text-xl font-semibold text-foreground mb-6 text-center">
                  {deptName}
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 justify-items-center">
                  {teachers.map((teacher) => (
                    <Card key={teacher.id} className={`w-full max-w-[240px] text-center ${cardHover}`}>
                      <CardContent className="pt-6 flex flex-col items-center">
                        <div className={`${photoRing} w-24 h-24 mb-4`}>
                          <img
                            src={teacher.photo_url || placeholderPerson}
                            alt={teacher.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <p className="font-semibold text-foreground">
                          {teacher.name}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {teacher.position}
                        </p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            ))}
          </section>
        )}

        {/* ================= OFFICE PERSONNEL ================= */}
        {officePersonnel.length > 0 && (
          <section>
            <h2 className="text-3xl font-serif font-bold text-primary text-center mb-10">
              Office Personnel
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 justify-items-center">
              {officePersonnel.map((person) => (
                <Card key={person.id} className={`w-full max-w-[240px] text-center ${cardHover}`}>
                  <CardContent className="pt-6 flex flex-col items-center">
                    <div className={`${photoRing} w-24 h-24 mb-4`}>
                      <img
                        src={person.photo_url || placeholderPerson}
                        alt={person.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <p className="font-semibold text-foreground">
                      {person.name}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {person.position}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>
        )}

        {/* ================= GENERAL SERVICES ================= */}
        {generalServices.length > 0 && (
          <section>
            <h2 className="text-3xl font-serif font-bold text-primary text-center mb-10">
              General Services
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 justify-items-center">
              {generalServices.map((person) => (
                <Card key={person.id} className={`w-full max-w-[240px] text-center ${cardHover}`}>
                  <CardContent className="pt-6 flex flex-col items-center">
                    <div className={`${photoRing} w-24 h-24 mb-4`}>
                      <img
                        src={person.photo_url || placeholderPerson}
                        alt={person.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <p className="font-semibold text-foreground">
                      {person.name}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {person.position}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>
        )}

      </div>
    </div>
  );
};

export default Personnel;
