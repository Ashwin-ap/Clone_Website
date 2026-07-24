import Button from "../ui/Button";
import TwoToneHeading from "../ui/TwoToneHeading";
import Stat from "../ui/Stat";
import { infrastructure as c } from "@/lib/content";
import {
  SystemsDiagram,
  ScaleWave,
  NoCodeMock,
  DirectoryGrid,
  CodeEditorMock,
} from "../mocks/DeveloperMocks";

const mockFor: Record<string, React.ReactNode> = {
  nocode: <NoCodeMock />,
  directory: <DirectoryGrid />,
  code: <CodeEditorMock />,
};

export default function Infrastructure() {
  return (
    <section id="developers" className="section relative overflow-hidden bg-ink-alt">
      <div className="container-page relative">
        {/* Lead */}
        <div className="max-w-[820px]">
          <TwoToneHeading lead={c.headingLead} muted={c.headingMuted} dark />
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="#" variant="primary">
              {c.ctas.docs}
            </Button>
            <Button href="#" variant="secondaryDark" chevron={false}>
              {c.ctas.github}
            </Button>
          </div>
        </div>

        {/* Connect to existing systems */}
        <div className="mt-20 border-t border-white/10 pt-16">
          <h3 className="max-w-[720px] text-h3 font-normal">
            <span className="text-white">{c.connect.title}</span>{" "}
            <span className="text-muted-dark">{c.connectMuted}</span>
          </h3>
          <div className="mt-10">
            <SystemsDiagram />
          </div>
        </div>

        {/* Scale with confidence */}
        <div className="relative mt-16 border-t border-white/10 pt-16">
          <ScaleWave className="absolute -right-10 -top-24 h-[360px] w-[60%]" />
          <h3 className="relative max-w-[640px] text-h3 font-normal">
            <span className="text-white">{c.scale.title}</span>{" "}
            <span className="text-muted-dark">{c.scaleMuted}</span>
          </h3>
          <div className="relative mt-16 grid grid-cols-1 gap-10 md:grid-cols-3">
            {c.scale.stats.map((s) => (
              <Stat key={s.label} value={s.value} label={<span className="text-muted-dark">{s.label}</span>} gradient />
            ))}
          </div>
        </div>

        {/* Choose an integration path */}
        <div className="mt-16 border-t border-white/10 pt-16">
          <h3 className="max-w-[720px] text-h3 font-normal">
            <span className="text-white">{c.paths.title}</span>{" "}
            <span className="text-muted-dark">{c.pathsMuted}</span>
          </h3>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {c.paths.cards.map((card) => (
              <div key={card.title} className="flex flex-col">
                <div className="mb-5 h-[260px] overflow-hidden rounded-lg bg-[#141a45] ring-1 ring-white/10">
                  <div className="flex h-full items-center">{mockFor[card.mock]}</div>
                </div>
                <p className="text-body">
                  <span className="font-medium text-white">{card.title}</span>{" "}
                  <span className="text-muted-dark">{card.body}</span>
                </p>
                <div className="mt-4">
                  <Button href="#" variant="ghost">
                    {card.cta}
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
