import { LogOut } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Logo } from "../common/Logo";
import { Button } from "../common/Button";
import { useAuth } from "../../context/AuthContext";

export function Navbar() {
  const navigate = useNavigate();
  const { user, signOut } = useAuth();

  const email = user?.email ?? "";
  const initials = email.slice(0, 2).toUpperCase();

  const handleSignOut = async () => {
    await signOut();
    navigate("/login");
  };

  return (
    <header className="sticky top-0 z-30 border-b border-border bg-background">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Logo />

        <div className="flex items-center gap-3">
          <div className="hidden items-center gap-3 sm:flex">
            <p className="text-sm text-muted-foreground">{email}</p>
            <div
              className="flex h-8 w-8 items-center justify-center border text-xs font-semibold text-primary"
              style={{ borderColor: "var(--primary)", fontFamily: "var(--font-mono)" }}
            >
              {initials}
            </div>
          </div>

          <Button variant="outline" size="sm" onClick={handleSignOut}>
            <LogOut />
            <span className="hidden sm:inline">Cerrar sesión</span>
          </Button>
        </div>
      </div>
    </header>
  );
}
