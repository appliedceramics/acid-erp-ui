import { Building2, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import ThemeToggle from "../atoms/ThemeToggle";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface NavbarProps {
  userName?: string;
}

const modules = [
  { name: "Reporting", hasDropdown: true },
  { name: "Business", hasDropdown: true },
  { name: "Accounting", hasDropdown: true },
  { name: "Production", hasDropdown: true },
  { name: "Quality Control", hasDropdown: true },
];

export default function Navbar({ userName = "Branimir (Brandon)" }: NavbarProps) {
  return (
    <nav 
      className="sticky top-0 z-50 bg-navbar text-navbar-foreground border-b border-border"
      data-testid="navbar-main"
    >
      <div className="flex items-center justify-between h-16 px-6 gap-4">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <Building2 className="h-6 w-6" />
            <span className="font-bold text-lg">ACID</span>
          </div>
          
          <div className="hidden lg:flex items-center gap-1">
            {modules.map((module) => (
              <DropdownMenu key={module.name}>
                <DropdownMenuTrigger asChild>
                  <Button 
                    variant="ghost" 
                    size="sm"
                    className="text-navbar-foreground hover:bg-white/10"
                    data-testid={`button-nav-${module.name.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    {module.name}
                    {module.hasDropdown && <ChevronDown className="ml-1 h-3 w-3" />}
                  </Button>
                </DropdownMenuTrigger>
                {module.hasDropdown && (
                  <DropdownMenuContent>
                    <DropdownMenuItem>View {module.name}</DropdownMenuItem>
                    <DropdownMenuItem>Reports</DropdownMenuItem>
                    <DropdownMenuItem>Settings</DropdownMenuItem>
                  </DropdownMenuContent>
                )}
              </DropdownMenu>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden md:flex items-center gap-2 text-sm">
            <span>Welcome</span>
            <span className="font-semibold">{userName}</span>
          </div>
          <ThemeToggle />
        </div>
      </div>
    </nav>
  );
}
