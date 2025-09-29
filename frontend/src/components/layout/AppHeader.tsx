import { useState } from "react";
import { Search, Mic, Bell, ChevronDown, Settings, LogOut, Globe, Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useTranslation } from "react-i18next";
import { useTheme } from "@/hooks/useTheme";

interface AppHeaderProps {
  isScrolled?: boolean;
}

export const AppHeader = ({ isScrolled = false }: AppHeaderProps) => {
  const { t, i18n } = useTranslation();
  const { theme, toggleTheme } = useTheme();
  const [searchQuery, setSearchQuery] = useState("");
  const [notifications] = useState([
    { id: 1, message: "New compliance alert: Contract XYZ expires in 7 days", type: "warning" },
    { id: 2, message: "Document processing complete for Project ABC", type: "success" },
    { id: 3, message: "Monthly report generated successfully", type: "info" },
  ]);

  const unreadCount = notifications.filter(n => n.type === "warning").length;

  const languageOptions = [
    { value: "en", label: "English", flag: "EN" },
    { value: "hi", label: "हिन्दी", flag: "HI" },
    { value: "ml", label: "മലയാളം", flag: "ML" },
  ];

  const changeLanguage = (lang: string) => {
    i18n.changeLanguage(lang);
  };

  return (
    <header
      className={`border-b border-border bg-gradient-primary backdrop-blur-md transition-all duration-300 ${
        isScrolled ? "h-12 shadow-md" : "h-16 shadow-sm"
      }`}
    >
      <div className="flex h-full items-center justify-between px-6">
        {/* Left Section */}
        <div className="flex items-center gap-3 transition-all duration-300">
          <img
            src="https://images.fwdlife.in/2021/11/img_3346-1.jpg"
            alt="KMRL"
            className={`transition-all duration-300 ${isScrolled ? "w-8 rounded-md" : "w-12 rounded-lg"}`}
          />
          <div className="text-primary-foreground transition-all duration-300">
            <h1 className={`font-bold ${isScrolled ? "text-sm" : "text-lg"}`}>MetroMitr</h1>
            {!isScrolled && <p className="text-xs opacity-90">Doc-Manager</p>}
          </div>
        </div>

        {/* Center - Search */}
        <div className="flex-1 max-w-2xl mx-8">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              type="text"
              placeholder={t("search_placeholder")}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 pr-12 h-9 bg-background/95 border-0 focus:ring-2 focus:ring-accent transition-all"
            />
            <Button
              variant="ghost"
              size="sm"
              className="absolute right-2 top-1/2 -translate-y-1/2 h-6 w-6 p-0 hover:bg-accent/20"
            >
              <Mic className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-3">
          {/* Dark Mode Toggle */}
          <Button variant="ghost" size="sm" onClick={toggleTheme}>
            {theme === "light" ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
          </Button>

          {/* Language Switcher */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm" className="flex items-center gap-1">
                <Globe className="h-4 w-4" />
                <span className="hidden md:inline text-sm">{languageOptions.find(l => l.value === i18n.language)?.flag}</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>{t("language")}</DropdownMenuLabel>
              <DropdownMenuSeparator />
              {languageOptions.map(lang => (
                <DropdownMenuItem key={lang.value} onClick={() => changeLanguage(lang.value)}>
                  <span className="mr-2">{lang.flag}</span> {lang.label}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Notifications */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm" className="relative">
                <Bell className="h-5 w-5" />
                {unreadCount > 0 && (
                  <Badge
                    variant="destructive"
                    className="absolute -top-1 -right-1 h-4 w-4 flex items-center justify-center text-[10px] p-0"
                  >
                    {unreadCount}
                  </Badge>
                )}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-80">
              <DropdownMenuLabel>{t("notifications")}</DropdownMenuLabel>
              <DropdownMenuSeparator />
              {notifications.map((notification) => (
                <DropdownMenuItem key={notification.id} className="flex-col items-start p-3">
                  <Badge
                    variant={notification.type === "warning" ? "warning" : "secondary"}
                    className="text-xs"
                  >
                    {notification.type}
                  </Badge>
                  <p className="text-sm mt-1 text-muted-foreground">{notification.message}</p>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Profile */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="flex items-center gap-2">
                <Avatar className="h-8 w-8">
                  <AvatarImage src="https://lh3.googleusercontent.com/a/ACg8ocKfzlCoukrTOZQYV-9u7xKjL9dB2Gzcdp8j_Ewbpa4h_lCRNB4X=s360-c-no" alt="User" />
                  <AvatarFallback>JD</AvatarFallback>
                </Avatar>
                {!isScrolled && (
                  <div className="hidden md:block text-left">
                    <p className="text-sm font-medium">Kardam Patel</p>
                    <p className="text-xs opacity-80">Administrator</p>
                  </div>
                )}
                <ChevronDown className="h-3 w-3" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>My Account</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem>
                <Settings className="mr-2 h-4 w-4" />
                {t("settings")}
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem>
                <LogOut className="mr-2 h-4 w-4" />
                {t("logout")}
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
};
