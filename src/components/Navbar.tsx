import { NavLink } from "@/components/NavLink";
import { Shield } from "lucide-react";

const Navbar = () => {
  return (
    <nav className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-lg gradient-primary flex items-center justify-center shadow-glow">
              <Shield className="w-6 h-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-foreground">Skills Passport</h1>
              <p className="text-xs text-muted-foreground">Decentralized Credentials</p>
            </div>
          </div>
          
          <div className="flex gap-1">
            <NavLink
              to="/"
              className="px-4 py-2 rounded-lg text-sm font-medium text-foreground/70 hover:text-foreground hover:bg-secondary/50 transition-all"
              activeClassName="!bg-primary !text-primary-foreground shadow-md"
            >
              Issuer
            </NavLink>
            <NavLink
              to="/student"
              className="px-4 py-2 rounded-lg text-sm font-medium text-foreground/70 hover:text-foreground hover:bg-secondary/50 transition-all"
              activeClassName="!bg-primary !text-primary-foreground shadow-md"
            >
              Student
            </NavLink>
            <NavLink
              to="/verifier"
              className="px-4 py-2 rounded-lg text-sm font-medium text-foreground/70 hover:text-foreground hover:bg-secondary/50 transition-all"
              activeClassName="!bg-primary !text-primary-foreground shadow-md"
            >
              Verifier
            </NavLink>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
