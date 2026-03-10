import { useState, useEffect } from "react";
import PageHeader from "@/components/PageHeader";
import { Card, CardContent } from "@/components/ui/card";
import { Calendar, Bell, AlertCircle, ExternalLink, ChevronDown, Clock, History } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";

interface Announcement {
  id: string;
  title: string;
  content: string;
  date: string;
  type: string | null;
  is_active: boolean | null;
  external_url: string | null;
}

const Announcements = () => {
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [loading, setLoading] = useState(true);
  const [recentOpen, setRecentOpen] = useState(true);
  const [pastOpen, setPastOpen] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      const { data } = await supabase
        .from("announcements")
        .select("*")
        .eq("is_active", true)
        .order("date", { ascending: true });

      if (data) setAnnouncements(data as Announcement[]);
      setLoading(false);
    };

    fetchData();
  }, []);

  /* ===============================
     SPLIT: RECENT vs PAST
  =============================== */
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const nonImportant = announcements.filter(
    (a) => a.type?.toLowerCase() !== "important"
  );

  const recentAnnouncements = nonImportant.filter(
    (a) => new Date(a.date) >= today
  );

  const pastAnnouncements = nonImportant
    .filter((a) => new Date(a.date) < today)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  /* ===============================
     IMPORTANT ANNOUNCEMENTS
  =============================== */
  const derivedImportantDates = announcements.filter(
    (a) => a.type?.toLowerCase() === "important"
  );

  const parseImportantContent = (content: string) => {
    const lines = content.split("\n");
    return {
      dateInfo: lines.find((l) => l.includes("📅"))?.replace("📅", "").trim(),
      venue: lines.find((l) => l.includes("📍"))?.replace("📍", "").trim(),
      time: lines.find((l) => l.includes("🕒"))?.replace("🕒", "").trim(),
    };
  };

  /* ===============================
     TYPE HELPERS
  =============================== */
  const getTypeLabel = (type: string | null) => {
    switch (type?.toLowerCase()) {
      case "important":
        return "Important";
      case "event":
        return "Event";
      case "academic":
        return "Academic";
      case "holiday":
        return "Holiday";
      case "general":
      default:
        return "General";
    }
  };

  const getIcon = (type: string) => {
    switch (type) {
      case "important":
        return <AlertCircle className="h-5 w-5" />;
      case "event":
        return <Calendar className="h-5 w-5" />;
      default:
        return <Bell className="h-5 w-5" />;
    }
  };

  const getTypeStyles = (type: string) => {
    switch (type) {
      case "important":
        return {
          badge: "bg-destructive/10 text-destructive border-destructive/20",
          icon: "bg-destructive text-destructive-foreground",
          border: "border-l-destructive",
        };
      case "event":
        return {
          badge: "bg-accent/20 text-accent-foreground border-accent/30",
          icon: "bg-accent text-accent-foreground",
          border: "border-l-accent",
        };
      case "academic":
        return {
          badge: "bg-blue-100 text-blue-700 border-blue-200",
          icon: "bg-blue-600 text-white",
          border: "border-l-blue-600",
        };
      case "holiday":
        return {
          badge: "bg-emerald-100 text-emerald-700 border-emerald-200",
          icon: "bg-emerald-600 text-white",
          border: "border-l-emerald-600",
        };
      default:
        return {
          badge: "bg-primary/10 text-primary border-primary/20",
          icon: "bg-primary text-primary-foreground",
          border: "border-l-primary",
        };
    }
  };

  /* ===============================
     RENDER ANNOUNCEMENT CARD
  =============================== */
  const renderAnnouncementCard = (announcement: Announcement, faded = false) => {
    const styles = getTypeStyles(announcement.type?.toLowerCase() || "general");

    return (
      <Card
        key={announcement.id}
        className={`border-0 shadow-md hover-lift border-l-4 ${styles.border} ${faded ? "opacity-75 hover:opacity-100" : ""} transition-all duration-300`}
      >
        <CardContent className="p-5">
          <div className="flex items-start gap-4">
            <div
              className={`hidden sm:flex items-center justify-center w-12 h-12 rounded-xl flex-shrink-0 ${styles.icon}`}
            >
              {getIcon(announcement.type?.toLowerCase() || "general")}
            </div>

            <div className="flex-1 min-w-0">
              <span className="text-xs text-muted-foreground">
                {new Date(announcement.date).toLocaleDateString("en-US", {
                  month: "long",
                  day: "numeric",
                  year: "numeric",
                })}
              </span>

              <h4 className="text-lg font-semibold text-foreground mb-2 leading-tight">
                {announcement.title}
              </h4>

              <Badge
                variant="outline"
                className={`${styles.badge} text-xs font-medium mb-2`}
              >
                {getTypeLabel(announcement.type)}
              </Badge>

              <p className="text-muted-foreground text-sm leading-relaxed mb-3">
                {announcement.content}
              </p>

              {announcement.external_url && (
                <a
                  href={announcement.external_url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button variant="outline" size="sm" className="hover-lift">
                    <ExternalLink className="h-4 w-4 mr-2" />
                    View More
                  </Button>
                </a>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    );
  };

  if (loading) {
    return (
      <div className="min-h-screen">
        <PageHeader
          title="Announcements"
          subtitle="Stay Updated with School News and Events"
        />
        <div className="container mx-auto px-4 py-16 text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto" />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <PageHeader
        title="Announcements"
        subtitle="Stay Updated with School News and Events"
      />

      <div className="container mx-auto px-4 py-16 md:py-20">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* MAIN ANNOUNCEMENTS */}
          <div className="lg:col-span-2 space-y-6">
            {/* Recent Updates - Collapsible */}
            <Collapsible open={recentOpen} onOpenChange={setRecentOpen}>
              <CollapsibleTrigger asChild>
                <button className="w-full flex items-center justify-between p-4 rounded-xl bg-primary/5 hover:bg-primary/10 transition-colors group cursor-pointer">
                  <h3 className="text-xl font-serif font-bold text-foreground flex items-center gap-2">
                    <Clock className="h-5 w-5 text-primary" />
                    Recent Updates
                    <Badge variant="secondary" className="ml-2 text-xs">
                      {recentAnnouncements.length}
                    </Badge>
                  </h3>
                  <ChevronDown
                    className={`h-5 w-5 text-muted-foreground transition-transform duration-300 ${recentOpen ? "rotate-180" : ""}`}
                  />
                </button>
              </CollapsibleTrigger>
              <CollapsibleContent className="space-y-4 pt-4 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=open]:fade-in-0 data-[state=closed]:fade-out-0 data-[state=open]:slide-in-from-top-2 data-[state=closed]:slide-out-to-top-2 duration-300">
                {recentAnnouncements.length === 0 ? (
                  <Card className="border-0 shadow-md">
                    <CardContent className="p-8 text-center">
                      <Clock className="h-10 w-10 text-muted-foreground mx-auto mb-3" />
                      <p className="text-muted-foreground">No ongoing announcements at this time.</p>
                    </CardContent>
                  </Card>
                ) : (
                  recentAnnouncements.map((a) => renderAnnouncementCard(a))
                )}
              </CollapsibleContent>
            </Collapsible>

            {/* Past Events - Collapsible */}
            <Collapsible open={pastOpen} onOpenChange={setPastOpen}>
              <CollapsibleTrigger asChild>
                <button className="w-full flex items-center justify-between p-4 rounded-xl bg-muted/50 hover:bg-muted/80 transition-colors group cursor-pointer">
                  <h3 className="text-xl font-serif font-bold text-foreground flex items-center gap-2">
                    <History className="h-5 w-5 text-muted-foreground" />
                    Past Events
                    <Badge variant="secondary" className="ml-2 text-xs">
                      {pastAnnouncements.length}
                    </Badge>
                  </h3>
                  <ChevronDown
                    className={`h-5 w-5 text-muted-foreground transition-transform duration-300 ${pastOpen ? "rotate-180" : ""}`}
                  />
                </button>
              </CollapsibleTrigger>
              <CollapsibleContent className="space-y-4 pt-4 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=open]:fade-in-0 data-[state=closed]:fade-out-0 data-[state=open]:slide-in-from-top-2 data-[state=closed]:slide-out-to-top-2 duration-300">
                {pastAnnouncements.length === 0 ? (
                  <Card className="border-0 shadow-md">
                    <CardContent className="p-8 text-center">
                      <History className="h-10 w-10 text-muted-foreground mx-auto mb-3" />
                      <p className="text-muted-foreground">No past events yet.</p>
                    </CardContent>
                  </Card>
                ) : (
                  pastAnnouncements.map((a) => renderAnnouncementCard(a, true))
                )}
              </CollapsibleContent>
            </Collapsible>
          </div>

          {/* IMPORTANT DATES */}
          <div className="lg:col-span-1">
            <Card className="border-0 shadow-lg sticky top-24 overflow-hidden animate-fade-in">
              <div className="bg-primary p-4">
                <h3 className="text-xl font-serif font-bold text-primary-foreground flex items-center gap-2">
                  <Calendar className="h-5 w-5" />
                  Important Dates
                </h3>
              </div>

              <CardContent className="p-0">
                <ul className="divide-y divide-border">
                  {derivedImportantDates.map((item) => {
                    const parsed = parseImportantContent(item.content);

                    const dateInfo =
                      parsed.dateInfo ||
                      new Date(item.date).toLocaleDateString("en-US", {
                        month: "long",
                        day: "numeric",
                        year: "numeric",
                      });

                    return (
                      <li
                        key={item.id}
                        className="p-4 hover:bg-muted/50 transition-colors"
                      >
                        <h4 className="font-semibold text-foreground text-sm">
                          {item.title}
                        </h4>

                        <p className="text-xs text-muted-foreground mt-0.5">
                          📅 {dateInfo}
                        </p>

                        {parsed.venue && (
                          <p className="text-xs text-muted-foreground mt-0.5">
                            📍 {parsed.venue}
                          </p>
                        )}

                        {parsed.time && (
                          <p className="text-xs text-muted-foreground mt-0.5">
                            🕒 {parsed.time}
                          </p>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Announcements;
