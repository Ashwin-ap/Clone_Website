import CustomerLogo from "./CustomerLogo";

type Props = {
  names: string[];
  dark?: boolean;
  className?: string;
};

export default function LogoStrip({ names, dark = false, className = "" }: Props) {
  return (
    <div
      className={`flex flex-wrap items-center justify-center gap-x-10 gap-y-6 md:justify-between ${
        dark ? "text-white/70" : "text-ink/60"
      } ${className}`}
    >
      {names.map((n) => (
        <div key={n} className="flex items-center">
          <CustomerLogo name={n} />
        </div>
      ))}
    </div>
  );
}
