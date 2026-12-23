import { site } from "../lib/site";
import { BookingButton } from "./BookingButton";

// Les deux gestes qui comptent, toujours dans le même ordre : devis, puis téléphone.
export function Boutons({ source, className = "" }: { source: string; className?: string }) {
  return (
    <div className={`flex flex-col items-center justify-center gap-2 sm:flex-row sm:gap-5 ${className}`}>
      <BookingButton source={source} action="form" className="!py-4 !text-lg sm:!px-8">
        Demander un devis gratuit
      </BookingButton>
      <BookingButton source={source} action="phone" variant="link" className="!text-lg">
        Appeler le {site.phoneDisplay}&nbsp;›
      </BookingButton>
    </div>
  );
}
