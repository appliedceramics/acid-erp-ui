import { useState } from "react";
import { Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import type { UserProfile } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { 
  Home, 
  Calendar,
  Menu,
  BarChart3,
  Briefcase,
  Calculator,
  Factory,
  ShieldCheck,
  Settings
} from "lucide-react";
import ThemeToggle from "@/components/atoms/ThemeToggle";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import ProfileEditor from "@/components/organisms/ProfileEditor";
import logoImage from "@assets/ACI_LOGO-400-png_1763027135425.png";
import helpDeskLogo from "@assets/OngoingIT_logo-2-rgb IT ONLY_1763049689844.png";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuLabel,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";

export default function Navbar() {
  const [profileDialogOpen, setProfileDialogOpen] = useState(false);
  const [systemDateActive, setSystemDateActive] = useState(false);

  const { data: profile } = useQuery<UserProfile | null>({
    queryKey: ["/api/user-profile"],
  });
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
              
              {/* Reporting Dropdown */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button 
                    variant="ghost" 
                    size="sm"
                    data-testid="button-nav-reporting"
                  >
                    <BarChart3 className="h-4 w-4 mr-1.5" />
                    Reporting
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start" className="w-48">
                  <DropdownMenuItem data-testid="submenu-reporting-general">
                    General
                  </DropdownMenuItem>
                  <DropdownMenuItem data-testid="submenu-reporting-sales">
                    Sales
                  </DropdownMenuItem>
                  <DropdownMenuItem data-testid="submenu-reporting-purchasing">
                    Purchasing
                  </DropdownMenuItem>
                  <DropdownMenuItem data-testid="submenu-reporting-accounting">
                    Accounting
                  </DropdownMenuItem>
                  <DropdownMenuItem data-testid="submenu-reporting-production">
                    Production
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>

              {/* Business Dropdown */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button 
                    variant="ghost" 
                    size="sm"
                    data-testid="button-nav-business"
                  >
                    <Briefcase className="h-4 w-4 mr-1.5" />
                    Business
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start" className="w-48">
                  <DropdownMenuItem data-testid="submenu-business-catalogs">
                    Catalogs
                  </DropdownMenuItem>
                  <DropdownMenuItem data-testid="submenu-business-hr">
                    Human Resources
                  </DropdownMenuItem>
                  <DropdownMenuItem data-testid="submenu-business-sales">
                    Sales
                  </DropdownMenuItem>
                  <DropdownMenuItem data-testid="submenu-business-purchasing">
                    Purchasing
                  </DropdownMenuItem>
                  <DropdownMenuItem data-testid="submenu-business-pisak">
                    PISAK
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>

              {/* Accounting Dropdown */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button 
                    variant="ghost" 
                    size="sm"
                    data-testid="button-nav-accounting"
                  >
                    <Calculator className="h-4 w-4 mr-1.5" />
                    Accounting
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start" className="w-48">
                  <DropdownMenuItem data-testid="submenu-accounting-receivable">
                    Accounts Receivable
                  </DropdownMenuItem>
                  <DropdownMenuItem data-testid="submenu-accounting-payable">
                    Accounts Payable
                  </DropdownMenuItem>
                  <DropdownMenuItem data-testid="submenu-accounting-ledger">
                    General Ledger
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>

              {/* Production Dropdown */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button 
                    variant="ghost" 
                    size="sm"
                    data-testid="button-nav-production"
                  >
                    <Factory className="h-4 w-4 mr-1.5" />
                    Production
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start" className="w-56">
                  <DropdownMenuItem data-testid="submenu-production-housekeeping">
                    Housekeeping
                  </DropdownMenuItem>
                  <DropdownMenuItem data-testid="submenu-production-it">
                    IT Dept.
                  </DropdownMenuItem>
                  <DropdownMenuItem data-testid="submenu-production-maintenance">
                    Machine Maintenance
                  </DropdownMenuItem>
                  <DropdownMenuItem data-testid="submenu-production-manufacturing">
                    Manufacturing
                  </DropdownMenuItem>
                  <DropdownMenuItem data-testid="submenu-production-shipping">
                    Shipping
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>

              {/* Quality Control Dropdown */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button 
                    variant="ghost" 
                    size="sm"
                    data-testid="button-nav-quality-control"
                  >
                    <ShieldCheck className="h-4 w-4 mr-1.5" />
                    Quality Control
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start" className="w-56">
                  <DropdownMenuItem data-testid="submenu-qc-samples">
                    Samples
                  </DropdownMenuItem>
                  <DropdownMenuItem data-testid="submenu-qc-idr">
                    IDR Reporting
                  </DropdownMenuItem>
                  <DropdownMenuItem data-testid="submenu-qc-edr">
                    EDR Reporting
                  </DropdownMenuItem>
                  <DropdownMenuItem data-testid="submenu-qc-action-forms">
                    Action Forms
                  </DropdownMenuItem>
                  <DropdownMenuItem data-testid="submenu-qc-general-requests">
                    General Action Requests
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2">
            {/* Desktop Actions */}
            <div className="hidden md:flex items-center gap-2">
              <Button 
                variant="outline" 
                size="sm"
                className="gap-2 group"
                aria-label="Help Desk"
                data-testid="button-help-desk"
              >
                <img
                  src={helpDeskLogo}
                  alt=""
                  className="h-5 w-5 object-contain transition-all duration-200 ease-out grayscale contrast-105 brightness-95 group-hover:grayscale-0 group-hover:brightness-102 group-hover:scale-105 group-focus-visible:grayscale-0 group-focus-visible:brightness-102 group-focus-visible:scale-105 group-active:grayscale-0 group-active:brightness-102 group-active:scale-105"
                  data-testid="img-helpdesk-logo"
                />
                Help Desk
              </Button>
              <Button 
                variant={systemDateActive ? "destructive" : "outline"}
                size="sm"
                onClick={() => setSystemDateActive(!systemDateActive)}
                className={`toggle-elevate border-2 ${systemDateActive ? 'toggle-elevated border-destructive' : 'border-muted-foreground/30 hover:text-foreground'}`}
                data-testid="button-system-date"
              >
                <div className="relative h-4 w-4 mr-1.5">
                  <Calendar className={`h-4 w-4 ${systemDateActive ? 'text-destructive-foreground' : 'text-muted-foreground'}`} />
                  <span className="absolute -right-1 -bottom-1 bg-background dark:bg-card rounded-full p-0.5 border border-border">
                    <Settings className={`h-2.5 w-2.5 ${systemDateActive ? 'text-warning-foreground' : 'text-warning'}`} />
                  </span>
                </div>
                System Date
              </Button>
            </div>

            <Avatar 
              className="h-8 w-8 cursor-pointer hover-elevate"
              onClick={() => setProfileDialogOpen(true)}
              data-testid="avatar-user-profile"
            >
              <AvatarImage 
                src={profile?.profileImage || logoImage} 
                alt="Profile" 
              />
              <AvatarFallback>AC</AvatarFallback>
            </Avatar>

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
                      <BarChart3 className="h-4 w-4 mr-2" />
                      Reporting
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild data-testid="mobile-menu-business">
                    <Link href="/business">
                      <Briefcase className="h-4 w-4 mr-2" />
                      Business
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild data-testid="mobile-menu-accounting">
                    <Link href="/accounting">
                      <Calculator className="h-4 w-4 mr-2" />
                      Accounting
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild data-testid="mobile-menu-production">
                    <Link href="/production">
                      <Factory className="h-4 w-4 mr-2" />
                      Production
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild data-testid="mobile-menu-quality-control">
                    <Link href="/quality-control">
                      <ShieldCheck className="h-4 w-4 mr-2" />
                      Quality Control
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem data-testid="mobile-menu-help" className="group">
                    <img
                      src={helpDeskLogo}
                      alt=""
                      className="h-[18px] w-[18px] object-contain mr-2 transition-all duration-200 ease-out grayscale contrast-105 brightness-95 group-hover:grayscale-0 group-hover:brightness-102 group-hover:scale-105 group-focus-visible:grayscale-0 group-focus-visible:brightness-102 group-focus-visible:scale-105"
                      data-testid="img-helpdesk-logo-mobile"
                    />
                    Help Desk
                  </DropdownMenuItem>
                  <DropdownMenuItem 
                    onClick={() => setSystemDateActive(!systemDateActive)}
                    data-testid="mobile-menu-date"
                  >
                    <div className="relative h-4 w-4 mr-2">
                      <Calendar className={`h-4 w-4 ${systemDateActive ? 'text-destructive' : 'text-muted-foreground'}`} />
                      <span className="absolute -right-1 -bottom-1 bg-background dark:bg-card rounded-full p-0.5 border border-border">
                        <Settings className={`h-2.5 w-2.5 ${systemDateActive ? 'text-warning-foreground' : 'text-warning'}`} />
                      </span>
                    </div>
                    System Date
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </div>
      </div>
      
      <ProfileEditor 
        open={profileDialogOpen}
        onOpenChange={setProfileDialogOpen}
      />
    </nav>
  );
}
