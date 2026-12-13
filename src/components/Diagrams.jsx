// Colourful SVG diagrams used inside the topic notes.
// Each diagram is keyed by the name used in src/data/content.json ({ "d": "<key>" } segments).

const PAL = {
  blue: '#3056d3',
  orange: '#e8590c',
  teal: '#0c8599',
  pink: '#d6336c',
  violet: '#7048e8',
  green: '#2b8a3e',
  gold: '#e0a800',
  red: '#e03131',
  sky: '#1c7ed6',
  slate: '#495057',
};
const AXIS = '#8a8f96';

const Marker = ({ id, color }) => (
  <marker id={id} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
    <path d="M0 0L10 5L0 10z" fill={color} />
  </marker>
);

const Box = ({ x, y, w, h, color, opacity = 0.16, stroke = 1.5 }) => (
  <rect x={x} y={y} width={w} height={h} rx="10" fill={color} fillOpacity={opacity} stroke={color} strokeWidth={stroke} />
);

const Label = ({ x, y, children, kind = '', anchor = 'middle', size = 13 }) => (
  <text x={x} y={y} textAnchor={anchor} className={kind} fontSize={size}>
    {children}
  </text>
);

const Title = ({ children }) => (
  <Label x={24} y={34} kind="t" anchor="start" size={16}>
    {children}
  </Label>
);

function Selection() {
  const W = 160;
  return (
    <svg viewBox="0 0 760 296" role="img" aria-label="Appraisal results show whether selection chose well">
      <defs>
        <Marker id="sel-a" color={AXIS} />
        <Marker id="sel-b" color={PAL.orange} />
      </defs>
      <Title>Appraisal results show whether selection chose well</Title>
      <g fill="none" stroke={AXIS} strokeWidth="1.5">
        <path d="M184 130H206" markerEnd="url(#sel-a)" />
        <path d="M368 130H390" markerEnd="url(#sel-a)" />
        <path d="M552 130H574" markerEnd="url(#sel-a)" />
        <path d="M656 158V222" markerEnd="url(#sel-a)" />
        <path d="M656 190H472V222" markerEnd="url(#sel-a)" />
      </g>
      <path d="M656 102V82H288V102" fill="none" stroke={PAL.orange} strokeWidth="2" strokeDasharray="6 4" markerEnd="url(#sel-b)" />
      <Label x={472} y={74} kind="q" size={12}>feedback validates and improves selection tools</Label>

      <Box x={24} y={102} w={W} h={56} color={PAL.violet} />
      <Label x={104} y={126} kind="t">Job analysis</Label>
      <Label x={104} y={144} kind="q" size={12}>defines the job</Label>

      <Box x={208} y={102} w={W} h={56} color={PAL.sky} />
      <Label x={288} y={126} kind="t">Selection</Label>
      <Label x={288} y={144} kind="q" size={12}>predicts success</Label>

      <Box x={392} y={102} w={W} h={56} color={PAL.teal} />
      <Label x={472} y={126} kind="t">Employee works</Label>
      <Label x={472} y={144} kind="q" size={12}>on the job</Label>

      <Box x={576} y={102} w={W} h={56} color={PAL.blue} opacity={0.25} stroke={2.5} />
      <Label x={656} y={126} kind="t">Appraisal</Label>
      <Label x={656} y={144} kind="q" size={12}>measures results</Label>

      <Box x={392} y={222} w={W} h={48} color={PAL.green} />
      <Label x={472} y={250}>Training needs</Label>
      <Box x={576} y={222} w={W} h={48} color={PAL.gold} />
      <Label x={656} y={250}>Pay and promotion</Label>
    </svg>
  );
}

function Goals() {
  return (
    <svg viewBox="0 0 760 344" role="img" aria-label="Linking up skips the wait at each management level">
      <defs>
        <Marker id="goal-a" color={AXIS} />
      </defs>
      <Title>Linking up skips the wait at each management level</Title>
      <Label x={194} y={76} kind="t">Cascading</Label>
      <Label x={566} y={76} kind="t">Linking up</Label>
      <g fill="none" stroke={AXIS} strokeWidth="1.5">
        <path d="M194 140V158" markerEnd="url(#goal-a)" />
        <path d="M194 200V218" markerEnd="url(#goal-a)" />
        <path d="M194 260V278" markerEnd="url(#goal-a)" />
        <path d="M450 220L506 142" markerEnd="url(#goal-a)" />
        <path d="M566 220V142" markerEnd="url(#goal-a)" />
        <path d="M682 220L626 142" markerEnd="url(#goal-a)" />
      </g>
      <Box x={94} y={100} w={200} h={40} color={PAL.blue} opacity={0.3} />
      <Label x={194} y={124}>Organisation goals</Label>
      <Box x={94} y={160} w={200} h={40} color="#4c6ef5" opacity={0.22} />
      <Label x={194} y={184}>Division goals</Label>
      <Box x={94} y={220} w={200} h={40} color="#748ffc" opacity={0.18} />
      <Label x={194} y={244}>Department goals</Label>
      <Box x={94} y={280} w={200} h={40} color="#91a7ff" opacity={0.14} />
      <Label x={194} y={304}>Employee goals</Label>
      <Label x={194} y={336} kind="q" size={12}>each level waits for the one above</Label>

      <Box x={456} y={100} w={220} h={40} color={PAL.orange} opacity={0.25} stroke={2.5} />
      <Label x={566} y={124} kind="t">Organisation objectives</Label>
      <Box x={398} y={220} w={104} h={40} color={PAL.teal} />
      <Label x={450} y={244}>Sales team</Label>
      <Box x={514} y={220} w={104} h={40} color={PAL.pink} />
      <Label x={566} y={244}>IT team</Label>
      <Box x={630} y={220} w={104} h={40} color={PAL.green} />
      <Label x={682} y={244}>Employee</Label>
      <Label x={566} y={290} kind="q" size={12}>every unit links straight to the top, all at once</Label>
    </svg>
  );
}

function TotalComp() {
  const y = 156;
  const Kid = ({ cx, color, name, lines }) => (
    <g>
      <Box x={cx - 108} y={y} w={216} h={88} color={color} />
      <Label x={cx} y={y + 24} kind="t">{name}</Label>
      {lines.map((line, i) => (
        <Label key={line} x={cx} y={y + 46 + i * 16} kind="q" size={12}>{line}</Label>
      ))}
    </g>
  );
  return (
    <svg viewBox="0 0 760 268" role="img" aria-label="Total compensation is far more than the paycheque">
      <Title>Total compensation is far more than the paycheque</Title>
      <Box x={270} y={60} w={220} h={48} color={PAL.orange} opacity={0.28} stroke={2.5} />
      <Label x={380} y={89} kind="t" size={15}>Total compensation</Label>
      <g fill="none" stroke={AXIS} strokeWidth="1.5">
        <path d="M380 108V132" />
        <path d="M140 156V132H620V156" />
        <path d="M380 132V156" />
      </g>
      <Kid cx={140} color={PAL.gold} name="Direct financial" lines={['Base pay: wages and salaries', 'Variable pay: bonuses,', 'commissions, profit sharing']} />
      <Kid cx={380} color={PAL.teal} name="Indirect financial" lines={['Benefits: health, dental,', 'pensions, paid time off', 'legally required and voluntary']} />
      <Kid cx={620} color={PAL.pink} name="Non-financial" lines={['Recognition, job security', 'Growth and advancement', 'Flexible, safe workplace']} />
    </svg>
  );
}

function Benefits() {
  const Item = ({ x, y, color, children }) => (
    <g>
      <Box x={x + 16} y={y} w={308} h={36} color={color} opacity={0.14} stroke={1} />
      <Label x={x + 28} y={y + 23} anchor="start" size={12.5}>{children}</Label>
    </g>
  );
  const L = 24;
  const R = 396;
  return (
    <svg viewBox="0 0 760 424" role="img" aria-label="Benefits split into what the law requires and what employers choose">
      <Title>Benefits split into what the law requires and what employers choose</Title>
      <Box x={280} y={56} w={200} h={40} color={PAL.slate} opacity={0.12} stroke={2} />
      <Label x={380} y={81} kind="t">Employee benefits</Label>
      <g fill="none" stroke={AXIS} strokeWidth="1.5">
        <path d="M380 96V118" />
        <path d="M194 140V118H566V140" />
      </g>
      <Box x={L} y={140} w={340} h={260} color={PAL.blue} opacity={0.06} stroke={2} />
      <Label x={L + 16} y={162} kind="t" anchor="start">Legally required (mandatory)</Label>
      <Item x={L} y={172} color={PAL.blue}>CPP / QPP: pensions and disability</Item>
      <Item x={L} y={216} color={PAL.blue}>Employment Insurance: job loss, leaves</Item>
      <Item x={L} y={260} color={PAL.blue}>Workers' compensation: work injuries</Item>
      <Item x={L} y={304} color={PAL.blue}>Provincial health insurance</Item>
      <Item x={L} y={348} color={PAL.blue}>Minimum vacation and stat holidays</Item>

      <Box x={R} y={140} w={340} h={260} color={PAL.teal} opacity={0.06} stroke={2} />
      <Label x={R + 16} y={162} kind="t" anchor="start">Voluntary (employer's choice)</Label>
      <Item x={R} y={172} color={PAL.pink}>Insurance: health, dental, life</Item>
      <Item x={R} y={216} color={PAL.orange}>Income security: severance pay</Item>
      <Item x={R} y={260} color={PAL.gold}>Retirement: pensions, group RRSPs</Item>
      <Item x={R} y={304} color={PAL.green}>Paid time off: vacation, sick days</Item>
      <Item x={R} y={348} color={PAL.violet}>Employee services: EAP, wellness</Item>
    </svg>
  );
}

function Discipline() {
  const Step = ({ x, y, color, n, a, b, last }) => (
    <g>
      <Box x={x} y={y} w={128} h={64} color={color} opacity={last ? 0.3 : 0.2} stroke={last ? 2.5 : 1.5} />
      <Label x={x + 64} y={y + 20} kind="q" size={12}>{n}</Label>
      {b ? (
        <>
          <Label x={x + 64} y={y + 38} kind="t">{a}</Label>
          <Label x={x + 64} y={y + 54} kind="t">{b}</Label>
        </>
      ) : (
        <Label x={x + 64} y={y + 46} kind="t">{a}</Label>
      )}
    </g>
  );
  return (
    <svg viewBox="0 0 760 386" role="img" aria-label="Each repeat brings a heavier step; serious misconduct can skip to dismissal">
      <defs>
        <Marker id="disc-a" color={AXIS} />
        <Marker id="disc-r" color={PAL.red} />
      </defs>
      <Title>Each repeat brings a heavier step; serious misconduct can skip to dismissal</Title>
      <Step x={24} y={252} color="#fab005" n="Step 1" a="Verbal" b="warning" />
      <Step x={170} y={216} color="#fd7e14" n="Step 2" a="Written" b="warning" />
      <Step x={316} y={180} color="#f76707" n="Step 3" a="Short" b="suspension" />
      <Step x={462} y={144} color="#e8590c" n="Step 4" a="Longer" b="suspension" />
      <Step x={608} y={108} color="#e03131" n="Step 5" a="Dismissal" last />
      <Box x={24} y={64} w={240} h={48} color={PAL.red} opacity={0.1} stroke={2} />
      <Label x={144} y={84} kind="t">Serious misconduct</Label>
      <Label x={144} y={101} kind="q" size={12}>theft, fraud, violence</Label>
      <path d="M264 88H672V106" fill="none" stroke={PAL.red} strokeWidth="2" strokeDasharray="6 4" markerEnd="url(#disc-r)" />
      <Label x={468} y={80} kind="q" size={12}>may skip straight to dismissal</Label>
      <path d="M24 340H734" fill="none" stroke={AXIS} strokeWidth="1.5" markerEnd="url(#disc-a)" />
      <Label x={380} y={364} kind="q" size={12}>each repeat of the problem moves one step up, and every step is documented</Label>
    </svg>
  );
}

function Training() {
  const Phase = ({ cx, color, name, a, b }) => (
    <g>
      <Box x={cx - 80} y={70} w={160} h={72} color={color} opacity={0.2} stroke={2} />
      <Label x={cx} y={94} kind="t">{name}</Label>
      <Label x={cx} y={112} kind="q" size={12}>{a}</Label>
      <Label x={cx} y={128} kind="q" size={12}>{b}</Label>
    </g>
  );
  return (
    <svg viewBox="0 0 760 220" role="img" aria-label="Evaluation results feed the next needs assessment">
      <defs>
        <Marker id="tr-a" color={AXIS} />
        <Marker id="tr-v" color={PAL.violet} />
      </defs>
      <Title>Evaluation results feed the next needs assessment</Title>
      <g fill="none" stroke={AXIS} strokeWidth="1.5">
        <path d="M184 106H206" markerEnd="url(#tr-a)" />
        <path d="M368 106H390" markerEnd="url(#tr-a)" />
        <path d="M552 106H574" markerEnd="url(#tr-a)" />
      </g>
      <path d="M656 142V176H104V144" fill="none" stroke={PAL.violet} strokeWidth="2" strokeDasharray="6 4" markerEnd="url(#tr-v)" />
      <Label x={380} y={198} kind="q" size={12}>evaluation results reveal new training needs</Label>
      <Phase cx={104} color={PAL.violet} name="1. Needs" a="organisation, task" b="and person analysis" />
      <Phase cx={288} color={PAL.sky} name="2. Design" a="objectives, content," b="learning principles" />
      <Phase cx={472} color={PAL.teal} name="3. Implementation" a="on the job or" b="off the job" />
      <Phase cx={656} color={PAL.green} name="4. Evaluation" a="reaction, learning," b="behaviour, results" />
    </svg>
  );
}

function Whmis() {
  const Party = ({ y, color, name, a, b, opacity }) => (
    <g>
      <Box x={160} y={y} w={440} h={72} color={color} opacity={opacity || 0.16} stroke={2} />
      <Label x={380} y={y + 24} kind="t" size={14}>{name}</Label>
      <Label x={380} y={y + 44} kind="q" size={12}>{a}</Label>
      <Label x={380} y={y + 60} kind="q" size={12}>{b}</Label>
    </g>
  );
  return (
    <svg viewBox="0 0 760 392" role="img" aria-label="Hazard information flows from supplier to employer to worker">
      <defs>
        <Marker id="wh-a" color={AXIS} />
      </defs>
      <Title>Hazard information flows from supplier to employer to worker</Title>
      <g fill="none" stroke={AXIS} strokeWidth="1.5">
        <path d="M380 128V174" markerEnd="url(#wh-a)" />
        <path d="M380 248V294" markerEnd="url(#wh-a)" />
      </g>
      <Label x={392} y={156} kind="q" anchor="start" size={12}>product arrives with supplier label and SDS</Label>
      <Label x={392} y={276} kind="q" anchor="start" size={12}>education and training</Label>
      <Party y={56} color={PAL.gold} name="Supplier" a="classifies the hazardous product" b="writes the supplier label and safety data sheet" />
      <Party y={176} color={PAL.red} name="Employer" a="keeps labels and SDSs current, adds workplace labels" b="when products are decanted, trains every worker" opacity={0.22} />
      <Party y={296} color={PAL.green} name="Worker" a="attends training and reads labels and SDSs" b="uses protective equipment and safe procedures" />
    </svg>
  );
}

function Accidents() {
  const Factor = ({ y, color, name, detail }) => (
    <g>
      <Box x={24} y={y} w={300} h={56} color={color} opacity={0.18} stroke={2} />
      <Label x={40} y={y + 22} kind="t" anchor="start">{name}</Label>
      <Label x={40} y={y + 42} kind="q" anchor="start" size={12}>{detail}</Label>
    </g>
  );
  return (
    <svg viewBox="0 0 760 356" role="img" aria-label="Accidents come from several factors acting together">
      <defs>
        <Marker id="acc-a" color={AXIS} />
      </defs>
      <Title>Accidents come from several factors acting together</Title>
      <g fill="none" stroke={AXIS} strokeWidth="1.5">
        <path d="M324 88H400V196" />
        <path d="M324 160H400V196" />
        <path d="M324 232H400V196" />
        <path d="M324 304H400V196" />
        <path d="M400 196H474" markerEnd="url(#acc-a)" />
      </g>
      <Factor y={60} color={PAL.blue} name="The job itself" detail="dangerous equipment, poor maintenance" />
      <Factor y={132} color={PAL.violet} name="Work schedules" detail="long hours, night and rotating shifts" />
      <Factor y={204} color={PAL.orange} name="Psychological climate" detail="stress, pressure, weak safety culture" />
      <Factor y={276} color={PAL.teal} name="Personal factors" detail="inexperience, fatigue, lack of training" />
      <Box x={476} y={168} w={236} h={56} color={PAL.red} opacity={0.25} stroke={2.5} />
      <Label x={594} y={192} kind="t">Occupational accident</Label>
      <Label x={594} y={210} kind="q" size={12}>injury, illness or damage</Label>
    </svg>
  );
}

export const DIAGRAMS = {
  selection: Selection,
  goals: Goals,
  totalcomp: TotalComp,
  benefits: Benefits,
  discipline: Discipline,
  training: Training,
  whmis: Whmis,
  accidents: Accidents,
};

export const CAPTIONS = {
  selection: 'Selection and appraisal feedback loop',
  goals: 'Cascading vs. linking-up goal setting',
  totalcomp: 'The three parts of total compensation',
  benefits: 'Legally required vs. voluntary benefits',
  discipline: 'The progressive discipline staircase',
  training: 'The systematic training model',
  whmis: 'WHMIS duties of supplier, employer and worker',
  accidents: 'Four factors behind occupational accidents',
};
