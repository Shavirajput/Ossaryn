import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";

type AccountDrawerProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function AccountDrawer({ open, onOpenChange }: AccountDrawerProps) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="right"
        className="w-full max-w-md border-l border-border bg-background p-0 sm:max-w-md"
      >
        <div className="flex h-full flex-col justify-between p-6 pt-12">
          <div>
            <SheetHeader className="text-left">
              <p className="text-xs text-earth">Customer portal concept</p>
              <SheetTitle className="mt-1 font-display text-2xl font-semibold text-ink">
                Account preview
              </SheetTitle>
              <SheetDescription className="text-sm text-muted-foreground">
                Customer accounts and authentication are not connected in this homepage concept.
              </SheetDescription>
            </SheetHeader>

            <div className="mt-8 space-y-5 border-t border-border pt-6">
              <div>
                <h3 className="font-display text-sm font-semibold text-ink">
                  Order history &amp; lot records
                </h3>
                <p className="mt-1 text-sm leading-6 text-muted-foreground">
                  A live Ossaryn account would surface past orders alongside accessible product
                  directions and lot documentation.
                </p>
              </div>

              <div>
                <h3 className="font-display text-sm font-semibold text-ink">
                  Optional replenishment controls
                </h3>
                <p className="mt-1 text-sm leading-6 text-muted-foreground">
                  Any customer who opted into recurring delivery would be able to adjust cadence,
                  skip an upcoming date, or cancel directly with no phone call required.
                </p>
              </div>
            </div>
          </div>

          <div className="border-t border-border pt-5">
            <Button
              type="button"
              className="h-11 w-full rounded-sm font-display text-sm font-medium shadow-none"
              onClick={() => onOpenChange(false)}
            >
              Return to homepage
            </Button>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
