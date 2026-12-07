import { Link } from "@tanstack/react-router";
import { ArrowRight, Heart, LogOut, UserCheck } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { useAuth } from "@/context/auth-context";

type AccountDrawerProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function AccountDrawer({ open, onOpenChange }: AccountDrawerProps) {
  const { user, isAuthenticated, wishlistIds, loginWithDemo, logout } = useAuth();
  const close = () => onOpenChange(false);

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="right"
        className="w-full max-w-md border-l border-border bg-background p-0 sm:max-w-md"
      >
        <div className="flex h-full flex-col justify-between p-6 pt-12">
          <div>
            <SheetHeader className="text-left">
              <p className="text-xs text-earth">
                {isAuthenticated ? "Signed-in concept session" : "Customer account preview"}
              </p>
              <SheetTitle className="mt-1 font-display text-2xl font-semibold text-ink">
                {isAuthenticated && user ? user.fullName : "Ossaryn Account"}
              </SheetTitle>
              <SheetDescription className="text-sm text-muted-foreground">
                {isAuthenticated && user
                  ? user.email
                  : "Sign in, create a concept profile, or inspect your saved wishlist items."}
              </SheetDescription>
            </SheetHeader>

            {isAuthenticated ? (
              <nav
                aria-label="Account drawer links"
                className="mt-8 grid gap-1 border-t border-border pt-6"
              >
                <Link
                  to="/account"
                  onClick={close}
                  className="flex min-h-11 items-center justify-between border-b border-border py-2.5 font-display text-sm font-medium text-ink transition-colors hover:text-forest"
                >
                  <span>Account overview</span>
                  <ArrowRight className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
                </Link>
                <Link
                  to="/account"
                  search={{ tab: "wishlist" }}
                  onClick={close}
                  className="flex min-h-11 items-center justify-between border-b border-border py-2.5 font-display text-sm font-medium text-ink transition-colors hover:text-forest"
                >
                  <span>
                    Wishlist{" "}
                    <span className="font-sans text-xs tabular-nums text-muted-foreground">
                      ({wishlistIds.length})
                    </span>
                  </span>
                  <Heart className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
                </Link>
                <Link
                  to="/account"
                  search={{ tab: "orders" }}
                  onClick={close}
                  className="flex min-h-11 items-center justify-between border-b border-border py-2.5 font-display text-sm font-medium text-ink transition-colors hover:text-forest"
                >
                  <span>Illustrative order history</span>
                  <ArrowRight className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
                </Link>
                <Link
                  to="/account"
                  search={{ tab: "addresses" }}
                  onClick={close}
                  className="flex min-h-11 items-center justify-between border-b border-border py-2.5 font-display text-sm font-medium text-ink transition-colors hover:text-forest"
                >
                  <span>Saved addresses</span>
                  <ArrowRight className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
                </Link>
                <Link
                  to="/account"
                  search={{ tab: "settings" }}
                  onClick={close}
                  className="flex min-h-11 items-center justify-between py-2.5 font-display text-sm font-medium text-ink transition-colors hover:text-forest"
                >
                  <span>Account settings</span>
                  <ArrowRight className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
                </Link>
              </nav>
            ) : (
              <div className="mt-8 space-y-4 border-t border-border pt-6">
                <Button
                  asChild
                  className="h-11 w-full justify-between rounded-sm px-4 font-display text-sm font-medium shadow-none"
                >
                  <Link to="/login" onClick={close}>
                    <span>Sign in</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </Button>

                <Button
                  asChild
                  variant="outline"
                  className="h-11 w-full justify-between rounded-sm border-border bg-transparent px-4 font-display text-sm font-medium text-ink shadow-none hover:bg-stone-wash"
                >
                  <Link to="/register" onClick={close}>
                    <span>Create concept account</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </Button>

                <div className="border-t border-border pt-4 space-y-2">
                  <button
                    type="button"
                    onClick={() => {
                      loginWithDemo();
                    }}
                    className="flex min-h-10 w-full items-center gap-2 text-left font-display text-xs font-medium text-forest transition-colors hover:text-ink"
                  >
                    <UserCheck className="h-4 w-4" aria-hidden="true" />
                    <span>Preview demo account immediately</span>
                  </button>

                  <Link
                    to="/account"
                    search={{ tab: "wishlist" }}
                    onClick={close}
                    className="flex min-h-10 items-center justify-between text-xs text-muted-foreground transition-colors hover:text-ink"
                  >
                    <span>View saved wishlist</span>
                    <span className="tabular-nums">({wishlistIds.length})</span>
                  </Link>
                </div>
              </div>
            )}
          </div>

          <div className="border-t border-border pt-5">
            {isAuthenticated ? (
              <Button
                type="button"
                variant="outline"
                className="h-11 w-full rounded-sm border-border bg-transparent font-display text-sm font-medium text-ink shadow-none hover:bg-stone-wash"
                onClick={() => {
                  logout();
                  close();
                }}
              >
                <LogOut className="mr-2 h-4 w-4" aria-hidden="true" />
                <span>Sign out</span>
              </Button>
            ) : (
              <p className="text-xs leading-5 text-muted-foreground">
                Concept portfolio demonstration only. No passwords are saved in browser storage.
              </p>
            )}
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
