import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { 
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
          {/* Logo and Navigation */}
          <div className="flex items-center gap-4">
            <img 
              src={logoImage} 
              alt="Applied Ceramics Inc" 
              className="h-10 w-auto"
              data-testid="logo-image"
            />
            <div className="hidden md:flex items-center gap-1">
              <Button 
                variant="ghost" 
                size="sm"
                asChild
                data-testid="button-back-to-dashboard"
              >
                <Link href="/">
                  <Home className="h-4 w-4 mr-1.5" />
                  Dashboard
                </Link>
              </Button>
              <Button 
                variant="ghost" 
                size="sm"
                asChild
                data-testid="button-nav-reporting"
              >
                <Link href="/reporting">
                  Reporting
                </Link>
              </Button>
              <Button 
                variant="ghost" 
                size="sm"
                asChild
                data-testid="button-nav-business"
              >
                <Link href="/business">
                  Business
                </Link>
              </Button>
              <Button 
                variant="ghost" 
                size="sm"
                asChild
                data-testid="button-nav-accounting"
              >
                <Link href="/accounting">
                  Accounting
                </Link>
              </Button>
              <Button 
                variant="ghost" 
                size="sm"
                asChild
                data-testid="button-nav-production"
              >
                <Link href="/production">
                  Production
                </Link>
              </Button>
              <Button 
                variant="ghost" 
                size="sm"
                asChild
                data-testid="button-nav-quality-control"
              >
                <Link href="/quality-control">
                  Quality Control
                </Link>
              </Button>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2">
            {/* Desktop Actions */}
            <div className="hidden md:flex items-center gap-2">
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
                  <DropdownMenuItem asChild data-testid="mobile-menu-dashboard">
                    <Link href="/">
                      <Home className="h-4 w-4 mr-2" />
                      Dashboard
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild data-testid="mobile-menu-reporting">
                    <Link href="/reporting">
                      Reporting
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild data-testid="mobile-menu-business">
                    <Link href="/business">
                      Business
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild data-testid="mobile-menu-accounting">
                    <Link href="/accounting">
                      Accounting
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild data-testid="mobile-menu-production">
                    <Link href="/production">
                      Production
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild data-testid="mobile-menu-quality-control">
                    <Link href="/quality-control">
                      Quality Control
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem data-testid="mobile-menu-help">
                    <HelpCircle className="h-4 w-4 mr-2" />
                    Help Desk
                  </DropdownMenuItem>
                  <DropdownMenuItem data-testid="mobile-menu-date">
                    <Calendar className="h-4 w-4 mr-2" />
                    Change Date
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
