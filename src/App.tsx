import { useState, type ReactNode } from "react";
import { AuthProvider, useAuth } from "@/context/AuthContext";
import { AuthScreen } from "@/components/AuthScreen";
import { ChatExperience } from "@/components/ChatExperience";
import { AboutPage } from "@/pages/AboutPage";
import { FaqPage } from "@/pages/FaqPage";
import { ContactPage } from "@/pages/ContactPage";
import { Footer } from "@/components/Footer";
import { Logo } from "@/components/Logo";

type Page = "chat" | "about" | "faq" | "contact";

function Shell() {
  const { user, loading, recoveryMode } = useAuth();
  const [page, setPage] = useState<Page>("chat");

  if (loading) {
    return (
      <div className="min-h-screen bg-aurora flex items-center justify-center">
        <div className="animate-pulse">
          <Logo size="md" />
        </div>
      </div>
    );
  }

  if (!user || recoveryMode) {
    return <AuthScreen />;
  }

  const back = () => setPage("chat");

  const navigate = (p: "about" | "faq" | "contact") => {
    setPage(p);
  };

  if (page === "about") {
    return (
      <WithFooter onNavigate={navigate}>
        <AboutPage onBack={back} />
      </WithFooter>
    );
  }

  if (page === "faq") {
    return (
      <WithFooter onNavigate={navigate}>
        <FaqPage onBack={back} />
      </WithFooter>
    );
  }

  if (page === "contact") {
    return (
      <WithFooter onNavigate={navigate}>
        <ContactPage onBack={back} />
      </WithFooter>
    );
  }

  return <ChatExperience onNavigate={navigate} />;
}

function WithFooter({
  children,
  onNavigate,
}: {
  children: ReactNode;
  onNavigate: (p: "about" | "faq" | "contact") => void;
}) {
  return (
    <div className="min-h-screen flex flex-col bg-aurora">
      <div className="flex-1">{children}</div>
      <Footer onNavigate={onNavigate} />
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <Shell />
    </AuthProvider>
  );
}
