import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ShoppingCart, User, Menu, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import ThemeToggle from "@/components/ThemeToggle";

interface HeaderProps {
  cartCount?: number;
  onMenuClick?: () => void;
  onCartClick?: () => void;
  onProfileClick?: () => void;
}

export default function Header({ cartCount = 0, onMenuClick, onCartClick, onProfileClick }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between gap-4">
          <div className="flex items-center gap-6">
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={onMenuClick}
              data-testid="button-menu"
            >
              <Menu className="w-5 h-5" />
            </Button>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-primary to-chart-3 rounded-xl flex items-center justify-center text-primary-foreground font-bold shadow-lg shadow-primary/25">
                O
              </div>
              <div className="hidden sm:block">
                <span className="font-bold text-2xl bg-gradient-to-r from-primary to-chart-3 bg-clip-text text-transparent">OmniServe</span>
                <div className="text-[10px] text-muted-foreground -mt-1">Your Life, Simplified</div>
              </div>
            </div>
          </div>

          <div className="hidden lg:flex flex-1 max-w-md mx-8">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search services..."
                className="pl-10 bg-muted/50 border-0 h-11"
                data-testid="input-search"
              />
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-2">
            <Button variant="ghost" className="text-sm" data-testid="nav-services">Services</Button>
            <Button variant="ghost" className="text-sm" data-testid="nav-orders">My Orders</Button>
            <Button variant="ghost" className="text-sm" data-testid="nav-about">About</Button>
          </nav>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Button
              variant="ghost"
              size="icon"
              className="relative"
              onClick={onCartClick}
              data-testid="button-cart"
            >
              <ShoppingCart className="w-5 h-5" />
              {cartCount > 0 && (
                <Badge 
                  className="absolute -top-1 -right-1 w-5 h-5 flex items-center justify-center p-0 text-xs bg-primary animate-pulse"
                  data-testid="badge-cart-count"
                >
                  {cartCount}
                </Badge>
              )}
            </Button>
            <Button
              size="icon"
              onClick={onProfileClick}
              data-testid="button-profile"
              className="bg-gradient-to-br from-primary to-chart-3"
            >
              <User className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
