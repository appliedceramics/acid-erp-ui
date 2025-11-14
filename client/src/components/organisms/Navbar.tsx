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
  Settings,
  Server,
  ChefHat,
  Bookmark,
  KeyRound,
  Layers
} from "lucide-react";
import ThemeToggle from "@/components/atoms/ThemeToggle";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import ProfileEditor from "@/components/organisms/ProfileEditor";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import logoImage from "@assets/ACI_LOGO-400-png_1763027135425.png";
import helpDeskLogo from "@assets/OngoingIT_logo-2-rgb IT ONLY_1763049689844.png";
import gepardLogo from "@assets/gepard-192_1763050673725.png";
import US from "country-flag-icons/react/3x2/US";
import HR from "country-flag-icons/react/3x2/HR";
import DE from "country-flag-icons/react/3x2/DE";
import TW from "country-flag-icons/react/3x2/TW";
import ES from "country-flag-icons/react/3x2/ES";
import VN from "country-flag-icons/react/3x2/VN";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
} from "@/components/ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Calendar as CalendarComponent } from "@/components/ui/calendar";

const languages = [
  { code: 'en', name: 'English', Flag: US },
  { code: 'hr', name: 'Croatian', Flag: HR },
  { code: 'de', name: 'German', Flag: DE },
  { code: 'tw', name: 'Taiwanese', Flag: TW },
  { code: 'es', name: 'Spanish', Flag: ES },
  { code: 'vn', name: 'Vietnamese', Flag: VN },
];

export default function Navbar() {
  const [profileDialogOpen, setProfileDialogOpen] = useState(false);
  const [systemDateActive, setSystemDateActive] = useState(false);
  const [systemDateDialogOpen, setSystemDateDialogOpen] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState('en');
  const [currentSystemDate, setCurrentSystemDate] = useState(new Date());
  const [tempSelectedDate, setTempSelectedDate] = useState<Date | undefined>(new Date());

  const { data: profile } = useQuery<UserProfile | null>({
    queryKey: ["/api/user-profile"],
  });

  const formatSystemDate = (date: Date): string => {
    const formatted = new Intl.DateTimeFormat('en-US', {
      month: '2-digit',
      day: '2-digit',
      year: 'numeric'
    }).format(date);
    return formatted.replace(/\//g, '-');
  };

  const handleSystemDateClick = () => {
    if (systemDateActive) {
      // If already active, deactivate and reset to today
      const today = new Date();
      setSystemDateActive(false);
      setCurrentSystemDate(today);
      setTempSelectedDate(today);
    } else {
      // If inactive, open calendar dialog to select date
      setTempSelectedDate(new Date()); // Start from today
      setSystemDateDialogOpen(true);
    }
  };

  const handleDateConfirm = () => {
    if (tempSelectedDate) {
      setCurrentSystemDate(tempSelectedDate);
      setSystemDateActive(true);
      setSystemDateDialogOpen(false);
    }
  };

  const handleDateCancel = () => {
    setTempSelectedDate(currentSystemDate);
    setSystemDateDialogOpen(false);
  };

  const handleDialogOpenChange = (open: boolean) => {
    if (!open) {
      // Dialog closed via Esc or outside click - reset temp selection
      setTempSelectedDate(currentSystemDate);
    }
    setSystemDateDialogOpen(open);
  };
  return (
    <nav className="border-b bg-card" data-testid="navbar">
      <div className="max-w-[1600px] mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between gap-4 h-16">
          {/* Logo and Navigation */}
          <div className="flex items-center gap-4">
            {/* Company Logo */}
            <img 
              src={logoImage} 
              alt="Applied Ceramics Inc" 
              className="h-10 w-auto object-contain"
              data-testid="logo-image"
            />
            
            {/* Resources Dropdown Menu */}
            <Tooltip>
              <DropdownMenu>
                <TooltipTrigger asChild>
                  <DropdownMenuTrigger asChild>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="hidden md:flex btn-feature"
                      aria-label="Resources"
                      data-testid="button-resources"
                    >
                      <Layers className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                </TooltipTrigger>
              <DropdownMenuContent 
                align="start" 
                sideOffset={12}
                className="w-72 p-3 space-y-3 bg-gradient-to-br from-card via-card/95 to-accent/60 border border-primary/20 shadow-lg"
              >
                {/* Servers Section */}
                <div className="space-y-1">
                  <DropdownMenuLabel className="text-xs text-muted-foreground px-2">
                    Servers
                  </DropdownMenuLabel>
                  <DropdownMenuItem className="px-3 py-2 rounded-lg hover-elevate active-elevate-2 flex items-center gap-2" data-testid="menu-acid-usa">
                    <div className="relative h-10 w-10 shrink-0 rounded-md border border-primary/35 overflow-hidden shadow-sm bg-gray-200 dark:bg-gray-700">
                      <US className="h-full w-full object-cover" style={{ objectFit: 'cover' }} />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="h-6 w-6 rounded-full bg-background/85 dark:bg-card/80 border border-border/70 flex items-center justify-center">
                          <Server className="h-5 w-5 text-info" />
                        </div>
                      </div>
                    </div>
                    <span>ACID USA</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem className="px-3 py-2 rounded-lg hover-elevate active-elevate-2 flex items-center gap-2" data-testid="menu-acid-hr">
                    <div className="relative h-10 w-10 shrink-0 rounded-md border border-primary/35 overflow-hidden shadow-sm bg-gray-200 dark:bg-gray-700">
                      <HR className="h-full w-full object-cover" style={{ objectFit: 'cover' }} />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="h-6 w-6 rounded-full bg-background/85 dark:bg-card/80 border border-border/70 flex items-center justify-center">
                          <Server className="h-5 w-5 text-info" />
                        </div>
                      </div>
                    </div>
                    <span>ACID HR</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem className="px-3 py-2 rounded-lg hover-elevate active-elevate-2 flex items-center gap-2" data-testid="menu-gastro">
                    <div className="relative h-10 w-10 shrink-0 rounded-md border border-primary/35 overflow-hidden shadow-sm bg-gradient-to-br from-orange-500 to-orange-600 dark:from-orange-600 dark:to-orange-700">
                      <div className="absolute inset-0 flex items-center justify-center opacity-20">
                        <ChefHat className="h-8 w-8 text-white" />
                      </div>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="h-6 w-6 rounded-full bg-background/85 dark:bg-card/80 border border-border/70 flex items-center justify-center">
                          <Server className="h-5 w-5 text-info" />
                        </div>
                      </div>
                    </div>
                    <span>Gastro</span>
                  </DropdownMenuItem>
                </div>

                <DropdownMenuSeparator />

                {/* Applications Section */}
                <div className="space-y-1">
                  <DropdownMenuLabel className="text-xs text-muted-foreground px-2">
                    Applications
                  </DropdownMenuLabel>
                  <DropdownMenuItem className="px-3 py-2 rounded-lg hover-elevate active-elevate-2 flex items-center gap-3 group" data-testid="menu-gepard">
                    <div className="h-6 w-6 shrink-0 flex items-center justify-center">
                      <img
                        src={gepardLogo}
                        alt="Gepard"
                        className="h-[22px] w-[22px] object-contain transition-all duration-200 ease-out grayscale contrast-105 brightness-95 group-hover:grayscale-0 group-hover:brightness-102 group-hover:scale-105"
                        data-testid="img-gepard-logo"
                      />
                    </div>
                    <span>Gepard Thin Client</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem className="px-3 py-2 rounded-lg hover-elevate active-elevate-2 flex items-center gap-3 group" data-testid="menu-adminzone">
                    <div className="h-6 w-6 shrink-0 flex items-center justify-center">
                      <img
                        src={helpDeskLogo}
                        alt="OngoingIT"
                        className="h-5 w-5 object-contain transition-all duration-200 ease-out grayscale contrast-105 brightness-95 group-hover:grayscale-0 group-hover:brightness-102 group-hover:scale-105"
                        data-testid="img-adminzone-logo"
                      />
                    </div>
                    <span>AdminZone</span>
                  </DropdownMenuItem>
                </div>

                <DropdownMenuSeparator />

                {/* Utilities Section */}
                <div className="space-y-1">
                  <DropdownMenuLabel className="text-xs text-muted-foreground px-2">
                    Utilities
                  </DropdownMenuLabel>
                  <DropdownMenuItem className="px-3 py-2 rounded-lg hover-elevate active-elevate-2 flex items-center gap-3 group" data-testid="menu-help-desk">
                    <div className="h-6 w-6 shrink-0 flex items-center justify-center">
                      <span className="logo-chip inline-flex items-center justify-center">
                        <img
                          src={helpDeskLogo}
                          alt="OngoingIT Help Desk"
                          className="h-5 w-5 object-contain"
                          data-testid="img-helpdesk-utilities-logo"
                        />
                      </span>
                    </div>
                    <span>Help Desk</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem 
                    className="px-3 py-2 rounded-lg hover-elevate active-elevate-2 flex items-center gap-3" 
                    data-testid="menu-system-date"
                    onClick={(e) => {
                      e.preventDefault();
                      handleSystemDateClick();
                    }}
                    data-state={systemDateActive ? "active" : "inactive"}
                    aria-pressed={systemDateActive}
                  >
                    <div className="h-6 w-6 shrink-0 flex items-center justify-center">
                      <Calendar className={`h-5 w-5 ${systemDateActive ? 'text-destructive' : 'text-muted-foreground'}`} />
                    </div>
                    <span className="flex-1">Change System Date</span>
                    {systemDateActive && <span className="text-xs text-muted-foreground">Active</span>}
                  </DropdownMenuItem>
                  <DropdownMenuItem className="px-3 py-2 rounded-lg hover-elevate active-elevate-2 flex items-center gap-3" data-testid="menu-bookmarks">
                    <div className="h-6 w-6 shrink-0 flex items-center justify-center">
                      <Bookmark className="h-5 w-5 text-success" />
                    </div>
                    <span>Bookmarks</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem className="px-3 py-2 rounded-lg hover-elevate active-elevate-2 flex items-center gap-3" data-testid="menu-passwords">
                    <div className="h-6 w-6 shrink-0 flex items-center justify-center">
                      <KeyRound className="h-5 w-5 text-warning" />
                    </div>
                    <span>Passwords</span>
                  </DropdownMenuItem>
                </div>
              </DropdownMenuContent>
              </DropdownMenu>
              <TooltipContent>
                <p>Resources</p>
              </TooltipContent>
            </Tooltip>
            <div className="hidden md:flex items-center gap-1">
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button 
                    variant="ghost" 
                    size="icon"
                    className="btn-feature"
                    asChild
                    data-testid="button-back-to-dashboard"
                  >
                    <Link href="/" aria-label="Dashboard">
                      <Home className="h-4 w-4" />
                    </Link>
                  </Button>
                </TooltipTrigger>
                <TooltipContent>
                  <p>Dashboard</p>
                </TooltipContent>
              </Tooltip>
              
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
                <DropdownMenuContent align="start" className="w-64">
                  {/* General Submenu */}
                  <DropdownMenuSub>
                    <DropdownMenuSubTrigger data-testid="submenu-reporting-general">
                      General
                    </DropdownMenuSubTrigger>
                    <DropdownMenuSubContent className="w-64">
                      <DropdownMenuItem data-testid="submenu-sales-open-orders">
                        Sales Open Orders
                      </DropdownMenuItem>
                      
                      {/* Delivery Nested Submenu */}
                      <DropdownMenuSub>
                        <DropdownMenuSubTrigger data-testid="submenu-delivery">
                          Delivery
                        </DropdownMenuSubTrigger>
                        <DropdownMenuSubContent className="w-56">
                          <DropdownMenuItem data-testid="submenu-monthly-ship">
                            Monthly Ship Report
                          </DropdownMenuItem>
                          <DropdownMenuItem data-testid="submenu-average-leadtime">
                            Average Lead-Time
                          </DropdownMenuItem>
                          <DropdownMenuItem data-testid="submenu-performance-part">
                            Performance per Part
                          </DropdownMenuItem>
                          <DropdownMenuItem data-testid="submenu-shipment-part">
                            Shipment per Part
                          </DropdownMenuItem>
                        </DropdownMenuSubContent>
                      </DropdownMenuSub>
                      
                      {/* Receiving Logs Nested Submenu */}
                      <DropdownMenuSub>
                        <DropdownMenuSubTrigger data-testid="submenu-receiving-logs">
                          Receiving Logs
                        </DropdownMenuSubTrigger>
                        <DropdownMenuSubContent className="w-48">
                          <DropdownMenuItem data-testid="submenu-pos">
                            PO's
                          </DropdownMenuItem>
                          <DropdownMenuItem data-testid="submenu-samples">
                            Sample's
                          </DropdownMenuItem>
                        </DropdownMenuSubContent>
                      </DropdownMenuSub>
                      
                      <DropdownMenuItem data-testid="submenu-business-status">
                        Business Status
                      </DropdownMenuItem>
                      <DropdownMenuItem data-testid="submenu-time-card">
                        Time Card
                      </DropdownMenuItem>
                      <DropdownMenuItem data-testid="submenu-supervisor-logs">
                        Supervisor User Logs
                      </DropdownMenuItem>
                      <DropdownMenuItem data-testid="submenu-scan-stock">
                        Scan to stock log
                      </DropdownMenuItem>
                      <DropdownMenuItem data-testid="submenu-serial-numbers">
                        Serial Numbers Log
                      </DropdownMenuItem>
                      <DropdownMenuItem data-testid="submenu-shipped-serial">
                        Shipped Serial Number Log
                      </DropdownMenuItem>
                    </DropdownMenuSubContent>
                  </DropdownMenuSub>
                  
                  {/* Sales Submenu */}
                  <DropdownMenuSub>
                    <DropdownMenuSubTrigger data-testid="submenu-reporting-sales">
                      Sales
                    </DropdownMenuSubTrigger>
                    <DropdownMenuSubContent className="w-72">
                      <DropdownMenuItem data-testid="submenu-open-order-amounts">
                        Open Order Amounts
                      </DropdownMenuItem>
                      <DropdownMenuItem data-testid="submenu-po-status">
                        PO Status
                      </DropdownMenuItem>
                      <DropdownMenuItem data-testid="submenu-so-status">
                        SO Status
                      </DropdownMenuItem>
                      
                      {/* Top Revenue Nested Submenu */}
                      <DropdownMenuSub>
                        <DropdownMenuSubTrigger data-testid="submenu-top-revenue">
                          Top Revenue
                        </DropdownMenuSubTrigger>
                        <DropdownMenuSubContent className="w-48">
                          <DropdownMenuItem data-testid="submenu-revenue-summary">
                            Summary
                          </DropdownMenuItem>
                          <DropdownMenuItem data-testid="submenu-revenue-detail">
                            Detail
                          </DropdownMenuItem>
                        </DropdownMenuSubContent>
                      </DropdownMenuSub>
                      
                      <DropdownMenuItem data-testid="submenu-new-orders-customer">
                        New Orders from Customer for Period
                      </DropdownMenuItem>
                      <DropdownMenuItem data-testid="submenu-all-orders-customer">
                        All Orders from customer
                      </DropdownMenuItem>
                      
                      {/* Transactions Nested Submenu */}
                      <DropdownMenuSub>
                        <DropdownMenuSubTrigger data-testid="submenu-transactions">
                          Transactions
                        </DropdownMenuSubTrigger>
                        <DropdownMenuSubContent className="w-48">
                          <DropdownMenuItem data-testid="submenu-transactions-summary">
                            Summary
                          </DropdownMenuItem>
                          <DropdownMenuItem data-testid="submenu-transactions-detail">
                            Detail
                          </DropdownMenuItem>
                        </DropdownMenuSubContent>
                      </DropdownMenuSub>
                      
                      {/* Shipments Nested Submenu */}
                      <DropdownMenuSub>
                        <DropdownMenuSubTrigger data-testid="submenu-shipments">
                          Shipments
                        </DropdownMenuSubTrigger>
                        <DropdownMenuSubContent className="w-52">
                          <DropdownMenuItem data-testid="submenu-shipments-summary">
                            Summary
                          </DropdownMenuItem>
                          <DropdownMenuItem data-testid="submenu-shipments-detail">
                            Detail
                          </DropdownMenuItem>
                          <DropdownMenuItem data-testid="submenu-produced-shipments">
                            Produced shipments
                          </DropdownMenuItem>
                        </DropdownMenuSubContent>
                      </DropdownMenuSub>
                      
                      {/* Orders by Sales Person Nested Submenu */}
                      <DropdownMenuSub>
                        <DropdownMenuSubTrigger data-testid="submenu-orders-salesperson">
                          Orders by Sales Person
                        </DropdownMenuSubTrigger>
                        <DropdownMenuSubContent className="w-48">
                          <DropdownMenuItem data-testid="submenu-salesperson-detail">
                            Detail
                          </DropdownMenuItem>
                        </DropdownMenuSubContent>
                      </DropdownMenuSub>
                      
                      {/* Customer File Report Nested Submenu */}
                      <DropdownMenuSub>
                        <DropdownMenuSubTrigger data-testid="submenu-customer-file">
                          Customer File Report
                        </DropdownMenuSubTrigger>
                        <DropdownMenuSubContent className="w-48">
                          <DropdownMenuItem data-testid="submenu-customer-summary">
                            Summary
                          </DropdownMenuItem>
                          <DropdownMenuItem data-testid="submenu-customer-detail">
                            Detail
                          </DropdownMenuItem>
                        </DropdownMenuSubContent>
                      </DropdownMenuSub>
                      
                      {/* Inventory reports Nested Submenu */}
                      <DropdownMenuSub>
                        <DropdownMenuSubTrigger data-testid="submenu-inventory-reports">
                          Inventory reports
                        </DropdownMenuSubTrigger>
                        <DropdownMenuSubContent className="w-56">
                          <DropdownMenuItem data-testid="submenu-inventory-file">
                            Inventory File
                          </DropdownMenuItem>
                          <DropdownMenuItem data-testid="submenu-inventory-onhand">
                            Inventory On Hand
                          </DropdownMenuItem>
                          <DropdownMenuItem data-testid="submenu-recommended-reorders">
                            Recommended Reorders
                          </DropdownMenuItem>
                        </DropdownMenuSubContent>
                      </DropdownMenuSub>
                    </DropdownMenuSubContent>
                  </DropdownMenuSub>
                  {/* Purchasing Submenu */}
                  <DropdownMenuSub>
                    <DropdownMenuSubTrigger data-testid="submenu-reporting-purchasing">
                      Purchasing
                    </DropdownMenuSubTrigger>
                    <DropdownMenuSubContent className="w-56">
                      {/* Receipts Nested Submenu */}
                      <DropdownMenuSub>
                        <DropdownMenuSubTrigger data-testid="submenu-receipts">
                          Receipts
                        </DropdownMenuSubTrigger>
                        <DropdownMenuSubContent className="w-48">
                          <DropdownMenuItem data-testid="submenu-receipts-summary">
                            Summary
                          </DropdownMenuItem>
                          <DropdownMenuItem data-testid="submenu-receipts-detail">
                            Detail
                          </DropdownMenuItem>
                        </DropdownMenuSubContent>
                      </DropdownMenuSub>
                      
                      {/* Open Orders Nested Submenu */}
                      <DropdownMenuSub>
                        <DropdownMenuSubTrigger data-testid="submenu-open-orders">
                          Open Orders
                        </DropdownMenuSubTrigger>
                        <DropdownMenuSubContent className="w-48">
                          <DropdownMenuItem data-testid="submenu-open-orders-summary">
                            Summary
                          </DropdownMenuItem>
                          <DropdownMenuItem data-testid="submenu-open-orders-detail">
                            Detail
                          </DropdownMenuItem>
                        </DropdownMenuSubContent>
                      </DropdownMenuSub>
                      
                      <DropdownMenuItem data-testid="submenu-vendor-file">
                        Vendor File
                      </DropdownMenuItem>
                      <DropdownMenuItem data-testid="submenu-qty-material-code">
                        Qty vs Material Code
                      </DropdownMenuItem>
                    </DropdownMenuSubContent>
                  </DropdownMenuSub>
                  {/* Accounting Submenu */}
                  <DropdownMenuSub>
                    <DropdownMenuSubTrigger data-testid="submenu-reporting-accounting">
                      Accounting
                    </DropdownMenuSubTrigger>
                    <DropdownMenuSubContent className="w-56">
                      {/* Accounts Payables Nested Submenu */}
                      <DropdownMenuSub>
                        <DropdownMenuSubTrigger data-testid="submenu-accounts-payables">
                          Accounts Payables
                        </DropdownMenuSubTrigger>
                        <DropdownMenuSubContent className="w-64">
                          <DropdownMenuItem data-testid="submenu-print-master-ap">
                            Print Master AP Journal
                          </DropdownMenuItem>
                          <DropdownMenuItem data-testid="submenu-invoice-register">
                            Invoice Register
                          </DropdownMenuItem>
                          <DropdownMenuItem data-testid="submenu-current-invoice-register">
                            Current Invoice Register
                          </DropdownMenuItem>
                          <DropdownMenuItem data-testid="submenu-check-register">
                            Check Register
                          </DropdownMenuItem>
                          
                          {/* Status Reports Nested Submenu */}
                          <DropdownMenuSub>
                            <DropdownMenuSubTrigger data-testid="submenu-status-reports">
                              Status Reports
                            </DropdownMenuSubTrigger>
                            <DropdownMenuSubContent className="w-52">
                              {/* Aged Payables Nested Submenu */}
                              <DropdownMenuSub>
                                <DropdownMenuSubTrigger data-testid="submenu-aged-payables">
                                  Aged Payables
                                </DropdownMenuSubTrigger>
                                <DropdownMenuSubContent className="w-48">
                                  <DropdownMenuItem data-testid="submenu-aged-payables-summary">
                                    Summary
                                  </DropdownMenuItem>
                                  <DropdownMenuItem data-testid="submenu-aged-payables-detail">
                                    Detail
                                  </DropdownMenuItem>
                                </DropdownMenuSubContent>
                              </DropdownMenuSub>
                              
                              <DropdownMenuItem data-testid="submenu-approved-to-pay">
                                Approved To Pay
                              </DropdownMenuItem>
                              <DropdownMenuItem data-testid="submenu-discount">
                                Discount
                              </DropdownMenuItem>
                            </DropdownMenuSubContent>
                          </DropdownMenuSub>
                          
                          <DropdownMenuItem data-testid="submenu-selected-ap-journal">
                            Selected AP Journal
                          </DropdownMenuItem>
                          <DropdownMenuItem data-testid="submenu-apply-debit-log">
                            Apply Debit Log
                          </DropdownMenuItem>
                          <DropdownMenuItem data-testid="submenu-vendors-subject-1099">
                            Vendors Subject 1099
                          </DropdownMenuItem>
                          <DropdownMenuItem data-testid="submenu-non-ap-payments">
                            Non-AP Payments Register
                          </DropdownMenuItem>
                          <DropdownMenuItem data-testid="submenu-ap-balance-control">
                            A/P Balance Control Card
                          </DropdownMenuItem>
                        </DropdownMenuSubContent>
                      </DropdownMenuSub>
                      
                      {/* Accounts Receivables Nested Submenu */}
                      <DropdownMenuSub>
                        <DropdownMenuSubTrigger data-testid="submenu-accounts-receivables">
                          Accounts Receivables
                        </DropdownMenuSubTrigger>
                        <DropdownMenuSubContent className="w-72">
                          {/* Invoice Reports Nested Submenu */}
                          <DropdownMenuSub>
                            <DropdownMenuSubTrigger data-testid="submenu-invoice-reports">
                              Invoice Reports
                            </DropdownMenuSubTrigger>
                            <DropdownMenuSubContent className="w-64">
                              <DropdownMenuItem data-testid="submenu-invoice-register-summary">
                                Invoice Register Summary
                              </DropdownMenuItem>
                              <DropdownMenuItem data-testid="submenu-invoice-register-detail">
                                Invoice Register Detail
                              </DropdownMenuItem>
                              <DropdownMenuItem data-testid="submenu-invoice-applications-summary">
                                Invoice Applications Summary
                              </DropdownMenuItem>
                              <DropdownMenuItem data-testid="submenu-invoice-applications-detail">
                                Invoice Applications Detail
                              </DropdownMenuItem>
                            </DropdownMenuSubContent>
                          </DropdownMenuSub>
                          
                          {/* Cash Receipts Reports Nested Submenu */}
                          <DropdownMenuSub>
                            <DropdownMenuSubTrigger data-testid="submenu-cash-receipts-reports">
                              Cash Receipts Reports
                            </DropdownMenuSubTrigger>
                            <DropdownMenuSubContent className="w-72">
                              <DropdownMenuItem data-testid="submenu-cash-receipts-register-summary">
                                Cash Receipts Register Summary
                              </DropdownMenuItem>
                              <DropdownMenuItem data-testid="submenu-cash-receipts-register-detail">
                                Cash Receipts Register Detail
                              </DropdownMenuItem>
                              <DropdownMenuItem data-testid="submenu-cash-credit-applications-summary">
                                Cash/Credit Applications Summary
                              </DropdownMenuItem>
                              <DropdownMenuItem data-testid="submenu-cash-credit-applications-detail">
                                Cash/Credit Applications Detail
                              </DropdownMenuItem>
                            </DropdownMenuSubContent>
                          </DropdownMenuSub>
                          
                          {/* Open Receivables Aging Nested Submenu */}
                          <DropdownMenuSub>
                            <DropdownMenuSubTrigger data-testid="submenu-open-receivables-aging">
                              Open Receivables Aging
                            </DropdownMenuSubTrigger>
                            <DropdownMenuSubContent className="w-80">
                              <DropdownMenuItem data-testid="submenu-open-receivables-aging-summary">
                                Open Receivables Aging Summary
                              </DropdownMenuItem>
                              <DropdownMenuItem data-testid="submenu-open-receivables-aging-detail">
                                Open Receivables Aging Detail
                              </DropdownMenuItem>
                              <DropdownMenuItem data-testid="submenu-open-receivables-selected-companies">
                                Open Receivables Aging for selected Companies
                              </DropdownMenuItem>
                              <DropdownMenuItem data-testid="submenu-open-receivables-multi-currency">
                                Open Receivables Aging Multi-Currency
                              </DropdownMenuItem>
                            </DropdownMenuSubContent>
                          </DropdownMenuSub>
                          
                          {/* A/R Journal Nested Submenu */}
                          <DropdownMenuSub>
                            <DropdownMenuSubTrigger data-testid="submenu-ar-journal">
                              A/R Journal
                            </DropdownMenuSubTrigger>
                            <DropdownMenuSubContent className="w-56">
                              <DropdownMenuItem data-testid="submenu-ar-journal-summary">
                                A/R Journal (Summary)
                              </DropdownMenuItem>
                              <DropdownMenuItem data-testid="submenu-ar-journal-detail">
                                A/R Journal (Detail)
                              </DropdownMenuItem>
                            </DropdownMenuSubContent>
                          </DropdownMenuSub>
                        </DropdownMenuSubContent>
                      </DropdownMenuSub>
                      
                      {/* General Ledger Nested Submenu */}
                      <DropdownMenuSub>
                        <DropdownMenuSubTrigger data-testid="submenu-general-ledger">
                          General Ledger
                        </DropdownMenuSubTrigger>
                        <DropdownMenuSubContent className="w-72">
                          <DropdownMenuItem data-testid="submenu-gl-general-journal">
                            General Journal
                          </DropdownMenuItem>
                          <DropdownMenuItem data-testid="submenu-gl-inventory-adjustment">
                            Inventory Adjustment Journal
                          </DropdownMenuItem>
                          <DropdownMenuItem data-testid="submenu-gl-trial-balance">
                            General Ledger Trial Balance
                          </DropdownMenuItem>
                          <DropdownMenuItem data-testid="submenu-gl-general-ledger">
                            General Ledger
                          </DropdownMenuItem>
                          <DropdownMenuItem data-testid="submenu-gl-account-types">
                            Account Types List
                          </DropdownMenuItem>
                          <DropdownMenuItem data-testid="submenu-gl-chart-accounts">
                            Chart of Accounts
                          </DropdownMenuItem>
                          <DropdownMenuItem data-testid="submenu-gl-income-statement">
                            Income Statement
                          </DropdownMenuItem>
                          <DropdownMenuItem data-testid="submenu-gl-full-income-statement">
                            Full Income Statement (12 months)
                          </DropdownMenuItem>
                          <DropdownMenuItem data-testid="submenu-gl-balance-sheet">
                            Balance Sheet
                          </DropdownMenuItem>
                          <DropdownMenuItem data-testid="submenu-gl-cash-disbursement">
                            Cash Disbursement Journal
                          </DropdownMenuItem>
                          <DropdownMenuItem data-testid="submenu-gl-cash-flow">
                            Cash Flow Statement
                          </DropdownMenuItem>
                          <DropdownMenuItem data-testid="submenu-gl-discrepancies">
                            Discrepancies Check
                          </DropdownMenuItem>
                          <DropdownMenuItem data-testid="submenu-gl-checks-processing">
                            Check's Processing
                          </DropdownMenuItem>
                          <DropdownMenuItem data-testid="submenu-gl-customs">
                            Customs
                          </DropdownMenuItem>
                        </DropdownMenuSubContent>
                      </DropdownMenuSub>
                    </DropdownMenuSubContent>
                  </DropdownMenuSub>
                  {/* Production Submenu */}
                  <DropdownMenuSub>
                    <DropdownMenuSubTrigger data-testid="submenu-reporting-production">
                      Production
                    </DropdownMenuSubTrigger>
                    <DropdownMenuSubContent className="w-56">
                      <DropdownMenuItem data-testid="submenu-performance-reports">
                        Performance Reports
                      </DropdownMenuItem>
                      <DropdownMenuItem data-testid="submenu-traveler-operations">
                        Traveler Operations
                      </DropdownMenuItem>
                      <DropdownMenuItem data-testid="submenu-scan-time-report">
                        Scan Time report
                      </DropdownMenuItem>
                      <DropdownMenuItem data-testid="submenu-scan-analyzer">
                        Scan Analyzer
                      </DropdownMenuItem>
                      <DropdownMenuItem data-testid="submenu-travelers-log">
                        Travelers Log
                      </DropdownMenuItem>
                      <DropdownMenuItem data-testid="submenu-travelers-change-log">
                        Travelers Change Log
                      </DropdownMenuItem>
                      <DropdownMenuItem data-testid="submenu-travelers-scan-log">
                        Travelers Scan Log
                      </DropdownMenuItem>
                      <DropdownMenuItem data-testid="submenu-traveler-material-codes">
                        Traveler Material Codes
                      </DropdownMenuItem>
                      <DropdownMenuItem data-testid="submenu-timer-per-traveler">
                        Timer per Traveler
                      </DropdownMenuItem>
                      <DropdownMenuItem data-testid="submenu-op-scan-count">
                        Op Scan Count
                      </DropdownMenuItem>
                      <DropdownMenuItem data-testid="submenu-station-throughput">
                        Station Throughput
                      </DropdownMenuItem>
                    </DropdownMenuSubContent>
                  </DropdownMenuSub>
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
                <DropdownMenuContent align="start" className="w-56">
                  {/* Catalogs Submenu */}
                  <DropdownMenuSub>
                    <DropdownMenuSubTrigger data-testid="submenu-business-catalogs">
                      Catalogs
                    </DropdownMenuSubTrigger>
                    <DropdownMenuSubContent className="w-64">
                      <DropdownMenuItem data-testid="submenu-catalogs-customers">
                        Customers
                      </DropdownMenuItem>
                      <DropdownMenuItem data-testid="submenu-catalogs-inventory-items">
                        Inventory Items
                      </DropdownMenuItem>
                      <DropdownMenuItem data-testid="submenu-catalogs-incomplete-items">
                        Incomplete Items
                      </DropdownMenuItem>
                      <DropdownMenuItem data-testid="submenu-catalogs-tools-inventory">
                        Tools Inventory
                      </DropdownMenuItem>
                      <DropdownMenuItem data-testid="submenu-catalogs-assemblies-kits">
                        Assemblies & Kits
                      </DropdownMenuItem>
                      
                      {/* Part Reservation Nested Submenu */}
                      <DropdownMenuSub>
                        <DropdownMenuSubTrigger data-testid="submenu-catalogs-part-reservation">
                          Part Reservation
                        </DropdownMenuSubTrigger>
                        <DropdownMenuSubContent className="w-48">
                          <DropdownMenuItem data-testid="submenu-part-reservation-new">
                            Reserve New P/N
                          </DropdownMenuItem>
                          <DropdownMenuItem data-testid="submenu-part-reservation-reserved">
                            Reserved Parts
                          </DropdownMenuItem>
                        </DropdownMenuSubContent>
                      </DropdownMenuSub>
                      
                      {/* Inventory Adjustments Nested Submenu */}
                      <DropdownMenuSub>
                        <DropdownMenuSubTrigger data-testid="submenu-catalogs-inventory-adjustments">
                          Inventory Adjustments
                        </DropdownMenuSubTrigger>
                        <DropdownMenuSubContent className="w-48">
                          <DropdownMenuItem data-testid="submenu-inventory-adj-receipt">
                            Receipt
                          </DropdownMenuItem>
                          <DropdownMenuItem data-testid="submenu-inventory-adj-issue">
                            Issue
                          </DropdownMenuItem>
                          <DropdownMenuItem data-testid="submenu-inventory-adj-cost">
                            Cost
                          </DropdownMenuItem>
                          <DropdownMenuItem data-testid="submenu-inventory-adj-physical">
                            Physical
                          </DropdownMenuItem>
                          <DropdownMenuItem data-testid="submenu-inventory-adj-inc-inv">
                            Inc. Inv.
                          </DropdownMenuItem>
                        </DropdownMenuSubContent>
                      </DropdownMenuSub>
                      
                      <DropdownMenuItem data-testid="submenu-catalogs-reserved-items">
                        Reserved Items
                      </DropdownMenuItem>
                      <DropdownMenuItem data-testid="submenu-catalogs-property-items">
                        Property Items
                      </DropdownMenuItem>
                      <DropdownMenuItem data-testid="submenu-catalogs-account-numbers">
                        Account Numbers
                      </DropdownMenuItem>
                      <DropdownMenuItem data-testid="submenu-catalogs-vendors">
                        Vendors
                      </DropdownMenuItem>
                      
                      {/* KPD Nested Submenu */}
                      <DropdownMenuSub>
                        <DropdownMenuSubTrigger data-testid="submenu-catalogs-kpd">
                          KPD
                        </DropdownMenuSubTrigger>
                        <DropdownMenuSubContent className="w-48">
                          <DropdownMenuItem data-testid="submenu-kpd-groups">
                            KPD Groups
                          </DropdownMenuItem>
                          <DropdownMenuItem data-testid="submenu-kpd-codes">
                            KPD Codes
                          </DropdownMenuItem>
                        </DropdownMenuSubContent>
                      </DropdownMenuSub>
                      
                      {/* Remote Server Nested Submenu */}
                      <DropdownMenuSub>
                        <DropdownMenuSubTrigger data-testid="submenu-catalogs-remote-server">
                          Remote Server: ACID-US 4.0
                        </DropdownMenuSubTrigger>
                        <DropdownMenuSubContent className="w-56">
                          <DropdownMenuItem data-testid="submenu-remote-copy-customer">
                            Copy Customer
                          </DropdownMenuItem>
                          <DropdownMenuItem data-testid="submenu-remote-copy-item">
                            Copy Item
                          </DropdownMenuItem>
                          <DropdownMenuItem data-testid="submenu-remote-submit-order">
                            Submit Electronic Order
                          </DropdownMenuItem>
                        </DropdownMenuSubContent>
                      </DropdownMenuSub>
                    </DropdownMenuSubContent>
                  </DropdownMenuSub>
                  
                  {/* Human Resources Submenu */}
                  <DropdownMenuSub>
                    <DropdownMenuSubTrigger data-testid="submenu-business-hr">
                      Human Resources (HR)
                    </DropdownMenuSubTrigger>
                    <DropdownMenuSubContent className="w-48">
                      <DropdownMenuItem data-testid="submenu-hr-employees">
                        Employees
                      </DropdownMenuItem>
                    </DropdownMenuSubContent>
                  </DropdownMenuSub>
                  
                  {/* Sales Submenu */}
                  <DropdownMenuSub>
                    <DropdownMenuSubTrigger data-testid="submenu-business-sales">
                      Sales
                    </DropdownMenuSubTrigger>
                    <DropdownMenuSubContent className="w-64">
                      <DropdownMenuItem data-testid="submenu-sales-new-order-allocation">
                        New Order Allocation
                      </DropdownMenuItem>
                      <DropdownMenuItem data-testid="submenu-sales-part-lookup">
                        Part Lookup
                      </DropdownMenuItem>
                      <DropdownMenuItem data-testid="submenu-sales-customer-rfq">
                        Customer RFQ's
                      </DropdownMenuItem>
                      <DropdownMenuItem data-testid="submenu-sales-customers-drawings">
                        Customers Drawings
                      </DropdownMenuItem>
                      
                      {/* Quotations Nested Submenu */}
                      <DropdownMenuSub>
                        <DropdownMenuSubTrigger data-testid="submenu-sales-quotations">
                          Quotations
                        </DropdownMenuSubTrigger>
                        <DropdownMenuSubContent className="w-64">
                          <DropdownMenuItem data-testid="submenu-quotations-enter">
                            Enter Quotation
                          </DropdownMenuItem>
                          <DropdownMenuItem data-testid="submenu-quotations-from-txt">
                            Create Quotation from TXT file
                          </DropdownMenuItem>
                          <DropdownMenuItem data-testid="submenu-quotations-list">
                            Quotations
                          </DropdownMenuItem>
                        </DropdownMenuSubContent>
                      </DropdownMenuSub>
                      
                      {/* Enter Sales Order Nested Submenu */}
                      <DropdownMenuSub>
                        <DropdownMenuSubTrigger data-testid="submenu-sales-enter-order">
                          Enter Sales Order
                        </DropdownMenuSubTrigger>
                        <DropdownMenuSubContent className="w-48">
                          <DropdownMenuItem data-testid="submenu-sales-order-so">
                            SO
                          </DropdownMenuItem>
                          <DropdownMenuItem data-testid="submenu-sales-order-return">
                            Return
                          </DropdownMenuItem>
                        </DropdownMenuSubContent>
                      </DropdownMenuSub>
                      
                      {/* Change/Void Sales Orders Nested Submenu */}
                      <DropdownMenuSub>
                        <DropdownMenuSubTrigger data-testid="submenu-sales-change-void">
                          Change/Void Sales Orders
                        </DropdownMenuSubTrigger>
                        <DropdownMenuSubContent className="w-48">
                          <DropdownMenuItem data-testid="submenu-sales-change-list">
                            List
                          </DropdownMenuItem>
                          <DropdownMenuItem data-testid="submenu-sales-change-by-so">
                            By SO
                          </DropdownMenuItem>
                        </DropdownMenuSubContent>
                      </DropdownMenuSub>
                      
                      {/* Enter Shipments Nested Submenu */}
                      <DropdownMenuSub>
                        <DropdownMenuSubTrigger data-testid="submenu-sales-shipments">
                          Enter Shipments
                        </DropdownMenuSubTrigger>
                        <DropdownMenuSubContent className="w-48">
                          <DropdownMenuItem data-testid="submenu-shipments-list">
                            List
                          </DropdownMenuItem>
                          <DropdownMenuItem data-testid="submenu-shipments-by-so">
                            By SO
                          </DropdownMenuItem>
                        </DropdownMenuSubContent>
                      </DropdownMenuSub>
                      
                      {/* Samples Nested Submenu */}
                      <DropdownMenuSub>
                        <DropdownMenuSubTrigger data-testid="submenu-sales-samples">
                          Samples
                        </DropdownMenuSubTrigger>
                        <DropdownMenuSubContent className="w-56">
                          <DropdownMenuItem data-testid="submenu-samples-order-form">
                            Order Form
                          </DropdownMenuItem>
                          <DropdownMenuItem data-testid="submenu-samples-waiting-zone">
                            Samples Waiting Zone
                          </DropdownMenuItem>
                        </DropdownMenuSubContent>
                      </DropdownMenuSub>
                      
                      {/* Electronic Orders Nested Submenu */}
                      <DropdownMenuSub>
                        <DropdownMenuSubTrigger data-testid="submenu-sales-electronic-orders">
                          Electronic Orders
                        </DropdownMenuSubTrigger>
                        <DropdownMenuSubContent className="w-48">
                          <DropdownMenuItem data-testid="submenu-eo-create">
                            Create New EO
                          </DropdownMenuItem>
                          <DropdownMenuItem data-testid="submenu-eo-list">
                            EO List
                          </DropdownMenuItem>
                          <DropdownMenuItem data-testid="submenu-eo-ezone">
                            eZone
                          </DropdownMenuItem>
                        </DropdownMenuSubContent>
                      </DropdownMenuSub>
                      
                      <DropdownMenuItem data-testid="submenu-sales-in-replenish">
                        IN Replenish Orders
                      </DropdownMenuItem>
                      <DropdownMenuItem data-testid="submenu-sales-ou-replenish">
                        OU Replenish Orders
                      </DropdownMenuItem>
                    </DropdownMenuSubContent>
                  </DropdownMenuSub>
                  
                  {/* Purchasing Submenu */}
                  <DropdownMenuSub>
                    <DropdownMenuSubTrigger data-testid="submenu-business-purchasing">
                      Purchasing
                    </DropdownMenuSubTrigger>
                    <DropdownMenuSubContent className="w-64">
                      {/* Enter Purchase Order Nested Submenu */}
                      <DropdownMenuSub>
                        <DropdownMenuSubTrigger data-testid="submenu-purchasing-enter-po">
                          Enter Purchase Order
                        </DropdownMenuSubTrigger>
                        <DropdownMenuSubContent className="w-48">
                          <DropdownMenuItem data-testid="submenu-po-po">
                            PO
                          </DropdownMenuItem>
                          <DropdownMenuItem data-testid="submenu-po-return">
                            Return
                          </DropdownMenuItem>
                        </DropdownMenuSubContent>
                      </DropdownMenuSub>
                      
                      <DropdownMenuItem data-testid="submenu-purchasing-change-void">
                        Change/Void Purchase Orders
                      </DropdownMenuItem>
                      <DropdownMenuItem data-testid="submenu-purchasing-receiving">
                        Receiving
                      </DropdownMenuItem>
                    </DropdownMenuSubContent>
                  </DropdownMenuSub>
                  
                  {/* PISAK Submenu */}
                  <DropdownMenuSub>
                    <DropdownMenuSubTrigger data-testid="submenu-business-pisak">
                      PISAK
                    </DropdownMenuSubTrigger>
                    <DropdownMenuSubContent className="w-48">
                      <DropdownMenuItem data-testid="submenu-pisak-tenant">
                        Tenant Manager
                      </DropdownMenuItem>
                      <DropdownMenuItem data-testid="submenu-pisak-floors">
                        Floors Manager
                      </DropdownMenuItem>
                      <DropdownMenuItem data-testid="submenu-pisak-spaces">
                        Spaces Manager
                      </DropdownMenuItem>
                    </DropdownMenuSubContent>
                  </DropdownMenuSub>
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
                <DropdownMenuContent align="start" className="w-64">
                  {/* Account Receivables Submenu */}
                  <DropdownMenuSub>
                    <DropdownMenuSubTrigger data-testid="submenu-accounting-receivable">
                      Account Receivables
                    </DropdownMenuSubTrigger>
                    <DropdownMenuSubContent className="w-64">
                      {/* Enter Invoice Nested Submenu */}
                      <DropdownMenuSub>
                        <DropdownMenuSubTrigger data-testid="submenu-ar-enter-invoice">
                          Enter Invoice
                        </DropdownMenuSubTrigger>
                        <DropdownMenuSubContent className="w-64">
                          <DropdownMenuItem data-testid="submenu-invoice-based-on-so">
                            Enter Invoice based on SO
                          </DropdownMenuItem>
                          <DropdownMenuItem data-testid="submenu-invoice-without-so">
                            Enter Invoice without SO
                          </DropdownMenuItem>
                          <DropdownMenuItem data-testid="submenu-invoice-credit-memo">
                            Enter Credit Memo
                          </DropdownMenuItem>
                        </DropdownMenuSubContent>
                      </DropdownMenuSub>
                      
                      <DropdownMenuItem data-testid="submenu-ar-change-void">
                        Change/Void Invoices and CMs
                      </DropdownMenuItem>
                      <DropdownMenuItem data-testid="submenu-ar-view-print">
                        View/Print Invoices and CMs
                      </DropdownMenuItem>
                      <DropdownMenuItem data-testid="submenu-ar-waiting-zone">
                        AR Waiting Zone
                      </DropdownMenuItem>
                      
                      {/* Pro Forma Invoices Nested Submenu */}
                      <DropdownMenuSub>
                        <DropdownMenuSubTrigger data-testid="submenu-ar-proforma">
                          Pro Forma Invoices
                        </DropdownMenuSubTrigger>
                        <DropdownMenuSubContent className="w-60">
                          <DropdownMenuItem data-testid="submenu-proforma-create">
                            Create New ProForma
                          </DropdownMenuItem>
                          <DropdownMenuItem data-testid="submenu-proforma-list">
                            ProForma Invoices
                          </DropdownMenuItem>
                          <DropdownMenuItem data-testid="submenu-proforma-company">
                            Company List
                          </DropdownMenuItem>
                          <DropdownMenuItem data-testid="submenu-proforma-manual">
                            Manual ProForma Invoices
                          </DropdownMenuItem>
                        </DropdownMenuSubContent>
                      </DropdownMenuSub>
                    </DropdownMenuSubContent>
                  </DropdownMenuSub>
                  
                  {/* General Ledger Submenu */}
                  <DropdownMenuSub>
                    <DropdownMenuSubTrigger data-testid="submenu-accounting-ledger">
                      General Ledger
                    </DropdownMenuSubTrigger>
                    <DropdownMenuSubContent className="w-56">
                      <DropdownMenuItem data-testid="submenu-gl-system-currencies">
                        System Currencies
                      </DropdownMenuItem>
                    </DropdownMenuSubContent>
                  </DropdownMenuSub>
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
                  {/* Housekeeping (HK) Submenu */}
                  <DropdownMenuSub>
                    <DropdownMenuSubTrigger data-testid="submenu-production-housekeeping">
                      Housekeeping (HK)
                    </DropdownMenuSubTrigger>
                    <DropdownMenuSubContent className="w-56">
                      <DropdownMenuItem data-testid="submenu-hk-new-report">
                        New HK Report
                      </DropdownMenuItem>
                      <DropdownMenuItem data-testid="submenu-hk-report-tracker">
                        HK Report Tracker
                      </DropdownMenuItem>
                      <DropdownMenuItem data-testid="submenu-hk-building-catalog">
                        Building Catalog
                      </DropdownMenuItem>
                    </DropdownMenuSubContent>
                  </DropdownMenuSub>
                  
                  {/* IT Support Submenu */}
                  <DropdownMenuSub>
                    <DropdownMenuSubTrigger data-testid="submenu-production-it">
                      IT Support
                    </DropdownMenuSubTrigger>
                    <DropdownMenuSubContent className="w-56">
                      <DropdownMenuItem data-testid="submenu-it-request-tracker">
                        IT Request Tracker
                      </DropdownMenuItem>
                      <DropdownMenuItem data-testid="submenu-it-equipment">
                        IT Equipment
                      </DropdownMenuItem>
                      <DropdownMenuItem data-testid="submenu-it-custom-qr">
                        Custom QR Code
                      </DropdownMenuItem>
                    </DropdownMenuSubContent>
                  </DropdownMenuSub>
                  
                  {/* Maintenance Submenu */}
                  <DropdownMenuSub>
                    <DropdownMenuSubTrigger data-testid="submenu-production-maintenance">
                      Maintenance
                    </DropdownMenuSubTrigger>
                    <DropdownMenuSubContent className="w-56">
                      <DropdownMenuItem data-testid="submenu-maintenance-new-failure">
                        New failure report
                      </DropdownMenuItem>
                      <DropdownMenuItem data-testid="submenu-maintenance-repair-tracker">
                        Repair tracker
                      </DropdownMenuItem>
                      <DropdownMenuItem data-testid="submenu-maintenance-machine-catalog">
                        Machine catalog
                      </DropdownMenuItem>
                    </DropdownMenuSubContent>
                  </DropdownMenuSub>
                  
                  {/* Manufacturing Submenu */}
                  <DropdownMenuSub>
                    <DropdownMenuSubTrigger data-testid="submenu-production-manufacturing">
                      Manufacturing
                    </DropdownMenuSubTrigger>
                    <DropdownMenuSubContent className="w-72">
                      <DropdownMenuItem data-testid="submenu-mfg-drawings-manager">
                        Drawings Manager
                      </DropdownMenuItem>
                      <DropdownMenuItem data-testid="submenu-mfg-pending-sales">
                        Pending Sales Orders
                      </DropdownMenuItem>
                      <DropdownMenuItem data-testid="submenu-mfg-redline-tracker">
                        Redline Tracker
                      </DropdownMenuItem>
                      <DropdownMenuItem data-testid="submenu-mfg-print-center">
                        Print Center
                      </DropdownMenuItem>
                      <DropdownMenuItem data-testid="submenu-mfg-quick-glance">
                        Quick Glance
                      </DropdownMenuItem>
                      
                      {/* Travelers Nested Submenu */}
                      <DropdownMenuSub>
                        <DropdownMenuSubTrigger data-testid="submenu-mfg-travelers">
                          Travelers
                        </DropdownMenuSubTrigger>
                        <DropdownMenuSubContent className="w-72">
                          <DropdownMenuItem data-testid="submenu-travelers-copy">
                            Copy Traveler
                          </DropdownMenuItem>
                          <DropdownMenuItem data-testid="submenu-travelers-part-manager">
                            Part Travelers Manager
                          </DropdownMenuItem>
                          <DropdownMenuItem data-testid="submenu-travelers-assembly-kits">
                            Assembly and Kits Traveler Manager
                          </DropdownMenuItem>
                          <DropdownMenuItem data-testid="submenu-travelers-planner-rts">
                            Planner RTS
                          </DropdownMenuItem>
                          <DropdownMenuItem data-testid="submenu-travelers-realtime-status">
                            Real time status
                          </DropdownMenuItem>
                        </DropdownMenuSubContent>
                      </DropdownMenuSub>
                      
                      <DropdownMenuItem data-testid="submenu-mfg-scrap-zone">
                        Scrap Zone
                      </DropdownMenuItem>
                      
                      {/* Production Admin Nested Submenu */}
                      <DropdownMenuSub>
                        <DropdownMenuSubTrigger data-testid="submenu-mfg-production-admin">
                          Production Admin
                        </DropdownMenuSubTrigger>
                        <DropdownMenuSubContent className="w-56">
                          <DropdownMenuItem data-testid="submenu-admin-yield-adjustors">
                            Yield Adjustors
                          </DropdownMenuItem>
                          <DropdownMenuItem data-testid="submenu-admin-stations">
                            Stations
                          </DropdownMenuItem>
                          <DropdownMenuItem data-testid="submenu-admin-parts-lot">
                            Parts Lot Manager
                          </DropdownMenuItem>
                          <DropdownMenuItem data-testid="submenu-admin-close-orders">
                            Close Old Orders
                          </DropdownMenuItem>
                        </DropdownMenuSubContent>
                      </DropdownMenuSub>
                      
                      {/* Tool Crib Nested Submenu */}
                      <DropdownMenuSub>
                        <DropdownMenuSubTrigger data-testid="submenu-mfg-tool-crib">
                          Tool Crib
                        </DropdownMenuSubTrigger>
                        <DropdownMenuSubContent className="w-48">
                          <DropdownMenuItem data-testid="submenu-tool-crib-admin">
                            Admin
                          </DropdownMenuItem>
                          <DropdownMenuItem data-testid="submenu-tool-crib-tools">
                            Tools
                          </DropdownMenuItem>
                          <DropdownMenuItem data-testid="submenu-tool-crib-cards">
                            Tool Cards
                          </DropdownMenuItem>
                        </DropdownMenuSubContent>
                      </DropdownMenuSub>
                      
                      {/* A/K Composition Nested Submenu */}
                      <DropdownMenuSub>
                        <DropdownMenuSubTrigger data-testid="submenu-mfg-ak-composition">
                          A/K Composition
                        </DropdownMenuSubTrigger>
                        <DropdownMenuSubContent className="w-60">
                          <DropdownMenuItem data-testid="submenu-ak-composition">
                            A/K Composition
                          </DropdownMenuItem>
                          <DropdownMenuItem data-testid="submenu-ak-composition-log">
                            A/K Composition Log
                          </DropdownMenuItem>
                          <DropdownMenuItem data-testid="submenu-ak-decomposition">
                            A/K DeComposition
                          </DropdownMenuItem>
                          <DropdownMenuItem data-testid="submenu-ak-decomposition-log">
                            A/K DeComposition Log
                          </DropdownMenuItem>
                        </DropdownMenuSubContent>
                      </DropdownMenuSub>
                      
                      {/* KilnRunner Nested Submenu */}
                      <DropdownMenuSub>
                        <DropdownMenuSubTrigger data-testid="submenu-mfg-kilnrunner">
                          KilnRunner
                        </DropdownMenuSubTrigger>
                        <DropdownMenuSubContent className="w-48">
                          <DropdownMenuItem data-testid="submenu-kilnrunner-catalog">
                            Kiln Catalog
                          </DropdownMenuItem>
                          <DropdownMenuItem data-testid="submenu-kilnrunner-parameters">
                            Parameters
                          </DropdownMenuItem>
                          <DropdownMenuItem data-testid="submenu-kilnrunner-firing-logs">
                            Firing Logs
                          </DropdownMenuItem>
                          <DropdownMenuItem data-testid="submenu-kilnrunner-lost-reasons">
                            Lost Reasons
                          </DropdownMenuItem>
                        </DropdownMenuSubContent>
                      </DropdownMenuSub>
                    </DropdownMenuSubContent>
                  </DropdownMenuSub>
                  
                  {/* Shipping Submenu */}
                  <DropdownMenuSub>
                    <DropdownMenuSubTrigger data-testid="submenu-production-shipping">
                      Shipping
                    </DropdownMenuSubTrigger>
                    <DropdownMenuSubContent className="w-64">
                      <DropdownMenuItem data-testid="submenu-shipping-new-request">
                        New Shipment Request
                      </DropdownMenuItem>
                      <DropdownMenuItem data-testid="submenu-shipping-requests">
                        Shipment Requests
                      </DropdownMenuItem>
                      <DropdownMenuItem data-testid="submenu-shipping-new-consi">
                        New Consi Shipment Request
                      </DropdownMenuItem>
                      <DropdownMenuItem data-testid="submenu-shipping-consi-requests">
                        Consi Shipment Requests
                      </DropdownMenuItem>
                      
                      {/* Labels Nested Submenu */}
                      <DropdownMenuSub>
                        <DropdownMenuSubTrigger data-testid="submenu-shipping-labels">
                          Labels
                        </DropdownMenuSubTrigger>
                        <DropdownMenuSubContent className="w-64">
                          {/* Applied Ceramics Labels Nested Submenu */}
                          <DropdownMenuSub>
                            <DropdownMenuSubTrigger data-testid="submenu-labels-applied-ceramics">
                              Applied Ceramics Labels
                            </DropdownMenuSubTrigger>
                            <DropdownMenuSubContent className="w-48">
                              <DropdownMenuItem data-testid="submenu-ac-labels-manager">
                                Labels Manager
                              </DropdownMenuItem>
                              <DropdownMenuItem data-testid="submenu-ac-blank-label">
                                Blank Label
                              </DropdownMenuItem>
                              <DropdownMenuItem data-testid="submenu-ac-box-label">
                                Box Label
                              </DropdownMenuItem>
                              <DropdownMenuItem data-testid="submenu-ac-combo-label">
                                Combo Label
                              </DropdownMenuItem>
                              <DropdownMenuItem data-testid="submenu-ac-small-label">
                                Small Label
                              </DropdownMenuItem>
                            </DropdownMenuSubContent>
                          </DropdownMenuSub>
                          
                          {/* Axelis Labels Nested Submenu */}
                          <DropdownMenuSub>
                            <DropdownMenuSubTrigger data-testid="submenu-labels-axelis">
                              Axelis Labels
                            </DropdownMenuSubTrigger>
                            <DropdownMenuSubContent className="w-48">
                              <DropdownMenuItem data-testid="submenu-axelis-combo-label">
                                Combo Label
                              </DropdownMenuItem>
                              <DropdownMenuItem data-testid="submenu-axelis-small-label">
                                Small Label
                              </DropdownMenuItem>
                              <DropdownMenuItem data-testid="submenu-axelis-qr-label">
                                QR Label
                              </DropdownMenuItem>
                            </DropdownMenuSubContent>
                          </DropdownMenuSub>
                          
                          {/* LAM Labels Nested Submenu */}
                          <DropdownMenuSub>
                            <DropdownMenuSubTrigger data-testid="submenu-labels-lam">
                              LAM Labels
                            </DropdownMenuSubTrigger>
                            <DropdownMenuSubContent className="w-48">
                              <DropdownMenuItem data-testid="submenu-lam-box-label">
                                Box Label
                              </DropdownMenuItem>
                              <DropdownMenuItem data-testid="submenu-lam-combo-label">
                                Combo Label
                              </DropdownMenuItem>
                              <DropdownMenuItem data-testid="submenu-lam-small-label">
                                Small Label
                              </DropdownMenuItem>
                              <DropdownMenuItem data-testid="submenu-lam-full-box-label">
                                Full Box Label
                              </DropdownMenuItem>
                            </DropdownMenuSubContent>
                          </DropdownMenuSub>
                          
                          {/* SPTS Labels Nested Submenu */}
                          <DropdownMenuSub>
                            <DropdownMenuSubTrigger data-testid="submenu-labels-spts">
                              SPTS Labels
                            </DropdownMenuSubTrigger>
                            <DropdownMenuSubContent className="w-48">
                              <DropdownMenuItem data-testid="submenu-spts-full-box-label">
                                Full Box Label
                              </DropdownMenuItem>
                              <DropdownMenuItem data-testid="submenu-spts-bag-label">
                                Bag Label
                              </DropdownMenuItem>
                              <DropdownMenuItem data-testid="submenu-spts-chuck-label">
                                Chuck Label
                              </DropdownMenuItem>
                            </DropdownMenuSubContent>
                          </DropdownMenuSub>
                        </DropdownMenuSubContent>
                      </DropdownMenuSub>
                      
                      <DropdownMenuItem data-testid="submenu-shipping-aestm-label">
                        AESTM Label
                      </DropdownMenuItem>
                      <DropdownMenuItem data-testid="submenu-shipping-amat-label">
                        AMAT Label
                      </DropdownMenuItem>
                      <DropdownMenuItem data-testid="submenu-shipping-mattson-label">
                        MATTSON Label
                      </DropdownMenuItem>
                      <DropdownMenuItem data-testid="submenu-shipping-zebra-print">
                        Zebra Browser Print
                      </DropdownMenuItem>
                      <DropdownMenuItem data-testid="submenu-shipping-configure-zebra">
                        Configure Zebra Printer
                      </DropdownMenuItem>
                    </DropdownMenuSubContent>
                  </DropdownMenuSub>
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
                <DropdownMenuContent align="start" className="w-64">
                  <DropdownMenuItem data-testid="submenu-qc-ipi-tracker">
                    IPI Tracker
                  </DropdownMenuItem>
                  
                  {/* Samples Nested Submenu */}
                  <DropdownMenuSub>
                    <DropdownMenuSubTrigger data-testid="submenu-qc-samples">
                      Samples
                    </DropdownMenuSubTrigger>
                    <DropdownMenuSubContent className="w-56">
                      <DropdownMenuItem data-testid="submenu-samples-waiting-zone">
                        Samples Waiting Zone
                      </DropdownMenuItem>
                      <DropdownMenuItem data-testid="submenu-samples-active-log">
                        Active Log
                      </DropdownMenuItem>
                    </DropdownMenuSubContent>
                  </DropdownMenuSub>
                  
                  <DropdownMenuItem data-testid="submenu-qc-idr-edr">
                    IDR/EDR
                  </DropdownMenuItem>
                  <DropdownMenuItem data-testid="submenu-qc-repair-on-fly">
                    Repair On The Fly
                  </DropdownMenuItem>
                  
                  {/* IDR Reporting Nested Submenu */}
                  <DropdownMenuSub>
                    <DropdownMenuSubTrigger data-testid="submenu-qc-idr">
                      IDR Reporting
                    </DropdownMenuSubTrigger>
                    <DropdownMenuSubContent className="w-64">
                      <DropdownMenuItem data-testid="submenu-idr-view-all">
                        View All IDRs
                      </DropdownMenuItem>
                      <DropdownMenuItem data-testid="submenu-idr-discrepancy">
                        IDR Discrepancy per Group
                      </DropdownMenuItem>
                    </DropdownMenuSubContent>
                  </DropdownMenuSub>
                  
                  {/* EDR Reporting Nested Submenu */}
                  <DropdownMenuSub>
                    <DropdownMenuSubTrigger data-testid="submenu-qc-edr">
                      EDR Reporting
                    </DropdownMenuSubTrigger>
                    <DropdownMenuSubContent className="w-64">
                      <DropdownMenuItem data-testid="submenu-edr-view-all">
                        View All EDRs
                      </DropdownMenuItem>
                      <DropdownMenuItem data-testid="submenu-edr-discrepancy">
                        EDR Discrepancy per Group
                      </DropdownMenuItem>
                    </DropdownMenuSubContent>
                  </DropdownMenuSub>
                  
                  <DropdownMenuItem data-testid="submenu-qc-minor-log">
                    Minor Log
                  </DropdownMenuItem>
                  
                  {/* Action Forms Nested Submenu */}
                  <DropdownMenuSub>
                    <DropdownMenuSubTrigger data-testid="submenu-qc-action-forms">
                      Action Forms
                    </DropdownMenuSubTrigger>
                    <DropdownMenuSubContent className="w-56">
                      <DropdownMenuItem data-testid="submenu-action-forms-list">
                        Action Forms List
                      </DropdownMenuItem>
                      <DropdownMenuItem data-testid="submenu-action-forms-log">
                        Action Forms Log
                      </DropdownMenuItem>
                      <DropdownMenuItem data-testid="submenu-action-forms-scan">
                        Scan Action Form
                      </DropdownMenuItem>
                    </DropdownMenuSubContent>
                  </DropdownMenuSub>
                  
                  {/* General Action Requests Nested Submenu */}
                  <DropdownMenuSub>
                    <DropdownMenuSubTrigger data-testid="submenu-qc-general-requests">
                      General Action Requests
                    </DropdownMenuSubTrigger>
                    <DropdownMenuSubContent className="w-72">
                      <DropdownMenuItem data-testid="submenu-general-create">
                        Create General Action Request
                      </DropdownMenuItem>
                      <DropdownMenuItem data-testid="submenu-general-requests-list">
                        General Action Requests
                      </DropdownMenuItem>
                      <DropdownMenuItem data-testid="submenu-general-scan">
                        Scan General Action Request
                      </DropdownMenuItem>
                    </DropdownMenuSubContent>
                  </DropdownMenuSub>
                  
                  <DropdownMenuItem data-testid="submenu-qc-idr-travelers">
                    IDR Travelers Report
                  </DropdownMenuItem>
                  <DropdownMenuItem data-testid="submenu-qc-first-articles">
                    First Articles
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2">
            {/* Desktop Actions */}
            <div className="hidden md:flex items-center gap-2">
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button 
                    variant="ghost" 
                    size="icon"
                    className="btn-feature"
                    aria-label="Help Desk"
                    data-testid="button-help-desk"
                  >
                    <span className="logo-chip">
                      <img
                        src={helpDeskLogo}
                        alt=""
                        className="h-4 w-4 object-contain"
                        data-testid="img-helpdesk-logo"
                      />
                    </span>
                  </Button>
                </TooltipTrigger>
                <TooltipContent>
                  <p>Help Desk</p>
                </TooltipContent>
              </Tooltip>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button 
                    variant={systemDateActive ? "destructive" : "ghost"}
                    size="icon"
                    onClick={handleSystemDateClick}
                    className={`${systemDateActive ? '' : 'btn-feature'}`}
                    data-testid="button-system-date"
                    aria-label={`Change System Date - Currently Set as: ${formatSystemDate(currentSystemDate)}`}
                    aria-pressed={systemDateActive}
                  >
                    <Calendar className={`h-4 w-4 ${systemDateActive ? 'text-destructive-foreground' : ''}`} />
                  </Button>
                </TooltipTrigger>
                <TooltipContent>
                  <p>Change System Date - Currently Set as: {formatSystemDate(currentSystemDate)}</p>
                </TooltipContent>
              </Tooltip>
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

            {/* Language Selector */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button 
                  variant="ghost" 
                  size="icon"
                  className="h-8 w-8"
                  aria-label="Select language"
                  data-testid="button-language-selector"
                >
                  {(() => {
                    const currentLang = languages.find(lang => lang.code === selectedLanguage);
                    const FlagComponent = currentLang?.Flag || US;
                    return (
                      <div className="h-5 w-5 rounded-sm overflow-hidden border border-border/50 shadow-sm">
                        <FlagComponent className="h-full w-full object-cover" style={{ objectFit: 'cover' }} />
                      </div>
                    );
                  })()}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48">
                <DropdownMenuLabel className="text-xs text-muted-foreground">
                  Select Language
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                {languages.map((language) => {
                  const FlagComponent = language.Flag;
                  return (
                    <DropdownMenuItem 
                      key={language.code}
                      onClick={() => setSelectedLanguage(language.code)}
                      className="px-3 py-2 rounded-lg hover-elevate active-elevate-2 flex items-center gap-3"
                      data-testid={`menu-language-${language.code}`}
                    >
                      <div className="h-5 w-7 shrink-0 rounded-sm overflow-hidden border border-border/50 shadow-sm">
                        <FlagComponent className="h-full w-full object-cover" style={{ objectFit: 'cover' }} />
                      </div>
                      <span>{language.name}</span>
                      {selectedLanguage === language.code && (
                        <div className="ml-auto h-1.5 w-1.5 rounded-full bg-primary" />
                      )}
                    </DropdownMenuItem>
                  );
                })}
              </DropdownMenuContent>
            </DropdownMenu>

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
                    onClick={handleSystemDateClick}
                    data-testid="mobile-menu-date"
                  >
                    <Calendar className={`h-4 w-4 mr-2 ${systemDateActive ? 'text-destructive' : 'text-muted-foreground'}`} />
                    Change System Date
                    {systemDateActive && <span className="ml-auto text-xs text-muted-foreground">Active</span>}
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

      <Dialog open={systemDateDialogOpen} onOpenChange={handleDialogOpenChange}>
        <DialogContent className="sm:max-w-[425px]" data-testid="dialog-system-date">
          <DialogHeader>
            <DialogTitle>Change System Date</DialogTitle>
            <DialogDescription>
              Select a date to use as the system date. Current date: {formatSystemDate(currentSystemDate)}
            </DialogDescription>
          </DialogHeader>
          <div className="flex justify-center py-4">
            <CalendarComponent
              mode="single"
              selected={tempSelectedDate}
              onSelect={setTempSelectedDate}
              className="rounded-md border"
              data-testid="calendar-date-picker"
            />
          </div>
          <DialogFooter>
            <Button 
              variant="outline" 
              onClick={handleDateCancel}
              data-testid="button-cancel-date"
            >
              Cancel
            </Button>
            <Button 
              onClick={handleDateConfirm}
              disabled={!tempSelectedDate}
              data-testid="button-confirm-date"
            >
              Confirm
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </nav>
  );
}
