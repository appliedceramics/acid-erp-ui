import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { 
  Search, 
  Users, 
  HelpCircle, 
  Home, 
  Calendar,
  Menu
} from "lucide-react";
import ThemeToggle from "@/components/atoms/ThemeToggle";
import logoImage from "@assets/ACI_LOGO-400-png_1763027135425.png";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export default function Navbar() {
  return (
    <nav className="border-b bg-card" data-testid="navbar">
      <div className="max-w-[1600px] mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between gap-4 h-16">
          {/* Logo and Brand */}
          <div className="flex items-center gap-6">
            <img 
              src={logoImage} 
              alt="Applied Ceramics Inc" 
              className="h-10 w-auto"
              data-testid="logo-image"
            />
            <div className="hidden md:flex items-center gap-2">
              <Button 
                variant="ghost" 
                size="sm"
                data-testid="button-back-to-dashboard"
              >
                <Home className="h-4 w-4 mr-1.5" />
                Dashboard
              </Button>
            </div>
          </div>

          {/* Search */}
          <div className="hidden lg:flex flex-1 max-w-md">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <div className="relative w-full focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-2 rounded-md">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search menu..."
                    className="pl-9 cursor-pointer"
                    data-testid="input-search-menu"
                    readOnly
                    aria-label="Search menu"
                  />
                </div>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-80">
                <DropdownMenuItem data-testid="menu-item-reporting">
                  Reporting
                </DropdownMenuItem>
                <DropdownMenuItem data-testid="menu-item-business">
                  Business
                </DropdownMenuItem>
                <DropdownMenuItem data-testid="menu-item-accounting">
                  Accounting
                </DropdownMenuItem>
                <DropdownMenuItem data-testid="menu-item-production">
                  Production
                </DropdownMenuItem>
                <DropdownMenuItem data-testid="menu-item-quality-control">
                  Quality Control
                </DropdownMenuItem>
                <DropdownMenuItem data-testid="menu-item-orders">
                  Orders
                </DropdownMenuItem>
                <DropdownMenuItem data-testid="menu-item-tasks">
                  Tasks
                </DropdownMenuItem>
                <DropdownMenuItem data-testid="menu-item-inventory">
                  Inventory
                </DropdownMenuItem>
                <DropdownMenuItem data-testid="menu-item-settings">
                  Settings
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2">
            {/* Desktop Actions */}
            <div className="hidden md:flex items-center gap-2">
              <Button 
                variant="outline" 
                size="sm"
                data-testid="button-company-directory"
              >
                <Users className="h-4 w-4 mr-1.5" />
                Directory
              </Button>
              <Button 
                variant="outline" 
                size="sm"
                data-testid="button-help-desk"
              >
                <HelpCircle className="h-4 w-4 mr-1.5" />
                Help Desk
              </Button>
              <Button 
                variant="outline" 
                size="sm"
                data-testid="button-change-date"
              >
                <Calendar className="h-4 w-4 mr-1.5" />
                Change Date
              </Button>
            </div>

            <ThemeToggle />

            {/* Mobile Menu */}
            <div className="md:hidden">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    className="focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                    aria-label="Open mobile menu"
                    data-testid="button-mobile-menu"
                  >
                    <Menu className="h-5 w-5" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuItem data-testid="mobile-menu-search">
                    <Search className="h-4 w-4 mr-2" />
                    Search Menu
                  </DropdownMenuItem>
                  <DropdownMenuItem data-testid="mobile-menu-directory">
                    <Users className="h-4 w-4 mr-2" />
                    Company Directory
                  </DropdownMenuItem>
                  <DropdownMenuItem data-testid="mobile-menu-help">
                    <HelpCircle className="h-4 w-4 mr-2" />
                    Contact Help Desk
                  </DropdownMenuItem>
                  <DropdownMenuItem data-testid="mobile-menu-date">
                    <Calendar className="h-4 w-4 mr-2" />
                    Change System Date
                  </DropdownMenuItem>
                  <DropdownMenuItem data-testid="mobile-menu-dashboard">
                    <Home className="h-4 w-4 mr-2" />
                    Back to Dashboard
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
