import type { Metadata } from 'next';

// Fjarhjálp: one big button. /hjalp/saekja serves the official RustDesk 1.4.9 exe under a file name that
// carries Daði's own server + key (RustDesk reads host/relay/key from its own file name), so the customer
// installs nothing and types nothing. She opens the file and reads him the two numbers.

export const metadata: Metadata = {
  title: 'Fjarhjálp – Tölvuhvíslarinn',
  description: 'Sæktu fjarhjálparforritið með einum smelli svo ég geti tengst tölvunni þinni og hjálpað þér.',
  robots: { index: false, follow: false },
};

const STEPS = [
  { title: 'Smelltu á stóra hnappinn', text: 'Forritið sækist strax. Þú þarft ekki að setja neitt upp.' },
  {
    title: 'Opnaðu skrána',
    text: 'Smelltu á skrána sem birtist efst eða neðst í vafranum. Ef Windows spyr hvort þú viljir keyra forritið, smelltu þá á „Já“ eða „Keyra“.',
  },
  {
    title: 'Lestu fyrir mig tölurnar',
    text: 'Í glugganum sérðu „ID“ og „Lykilorð“. Lestu þær fyrir mig í símann. Þá tengist ég og þú sérð mig vinna.',
  },
  {
    title: 'Þegar við erum búin',
    text: 'Lokaðu glugganum. Þá slitnar tengingin og ég kemst ekki aftur inn nema þú opnir forritið á ný.',
  },
];

export default function HjalpPage() {
  return (
    <div className="py-16 sm:py-24">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold text-warm-50 mb-5">Fjarhjálp</h1>
          <p className="text-xl text-warm-200 leading-relaxed">
            Smelltu á hnappinn og opnaðu skrána. Svo lestu fyrir mig tvær tölur og ég sé um restina.
          </p>
        </div>

        <div className="text-center mb-14">
          <a
            href="/hjalp/saekja"
            className="inline-flex items-center justify-center gap-3 rounded-2xl bg-primary-500 hover:bg-primary-400 text-white text-2xl sm:text-3xl font-bold px-10 py-7 shadow-lg focus:outline-none focus-visible:ring-4 focus-visible:ring-primary-300"
          >
            <svg aria-hidden="true" width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 3v12" />
              <path d="M7 10l5 5 5-5" />
              <path d="M5 21h14" />
            </svg>
            Sækja fjarhjálp
          </a>
          <p className="text-warm-300 mt-4">Fyrir Windows tölvur. Ekkert er sett upp á tölvunni.</p>
        </div>

        <ol className="grid gap-4 sm:grid-cols-2 mb-14">
          {STEPS.map((step, i) => (
            <li key={step.title} className="bg-warm-800/50 rounded-xl border border-warm-700/50 p-6">
              <div className="w-10 h-10 rounded-full bg-primary-500/15 text-primary-300 text-lg font-semibold flex items-center justify-center mb-3">
                {i + 1}
              </div>
              <h2 className="text-xl font-semibold text-warm-50 mb-2">{step.title}</h2>
              <p className="text-lg text-warm-200 leading-relaxed">{step.text}</p>
            </li>
          ))}
        </ol>

        <div className="bg-warm-800/30 rounded-xl border border-warm-700/50 p-6 sm:p-8 text-lg">
          <h2 className="text-xl font-semibold text-warm-50 mb-3">Er þetta öruggt?</h2>
          <p className="text-warm-200 leading-relaxed mb-3">
            Já. Forritið heitir RustDesk og tengist eingöngu mínum eigin netþjóni. Ég kemst aðeins inn ef þú lest fyrir mig
            lykilorðið, og það breytist í hvert sinn sem forritið er opnað.
          </p>
          <p className="text-warm-200 leading-relaxed">
            Gengur eitthvað illa? Hringdu í mig í{' '}
            <a href="tel:+3548486755" className="text-primary-400 hover:text-primary-300 font-medium">
              848 6755
            </a>
            .
          </p>
        </div>
      </div>
    </div>
  );
}
