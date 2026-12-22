import { BrainCog, QrCode } from "lucide-react";
import { organization } from "@/lib/organization";

const sample = {
  recipient: "Demisu Lema",
  course: "Cinematography",
  number: "LOGOS-2026-A33437D9",
  completed: "2026-11-16",
  issued: "2026-11-16",
};

const details = [
  { label: "CERTIFICATE NO.", value: sample.number, x: 100, anchor: "start" },
  { label: "COMPLETION DATE", value: sample.completed, x: 425, anchor: "middle" },
  { label: "ISSUE DATE", value: sample.issued, x: 609, anchor: "middle" },
] as const;

export function CertificatePreview() {
  return (
    <div className="w-full overflow-hidden rounded-3xl">
      <svg
        viewBox="0 0 1034 610"
        role="img"
        aria-label={`Example certificate of completion for ${sample.course}`}
        className="block h-auto w-full"
        fontFamily="Helvetica, Arial, sans-serif"
        textAnchor="middle"
      >
        <rect width="1034" height="610" fill="#e0ccb5" />

        {/* Corner bands */}
        <polygon points="0,35 58,0 151,0 0,91" fill="#6c9ed0" />
        <polygon points="0,0 58,0 0,35" fill="#5cacd2" />
        <polygon points="889,610 1034,524 1034,575 975,610" fill="#6c9ed0" />
        <polygon points="975,610 1034,575 1034,610" fill="#5cacd2" />

        {/* Side lines */}
        <path d="M26 0V610M1008 0V610" stroke="#6c9ed0" strokeWidth="3" />
        <path d="M36 0V610M998 0V610" stroke="#b9ab9b" strokeWidth="1.5" />

        {/* Logo */}
        <circle cx="517" cy="32" r="33" fill="#68a5ee" />
        <BrainCog x={495} y={10} width={44} height={44} color="#f3dfb4" strokeWidth={1.25} />

        {/* Heading */}
        <text x="517" y="103" fontSize="32" fontWeight="700" letterSpacing="3" fill="#7060e8">
          {organization.name.toUpperCase()}
        </text>
        <text x="517" y="137" fontSize="18" fontWeight="700" letterSpacing="3" fill="#d86c30">
          CERTIFICATE OF COMPLETION
        </text>
        <path d="M431 158H505M529 158H603" stroke="#d86c30" strokeWidth="1.5" />
        <path d="M517 153l5 5-5 5-5-5z" fill="#d86c30" />

        {/* Recipient */}
        <text x="517" y="199" fontSize="16" fontStyle="italic" fill="#675a5e">
          This certificate is proudly presented to
        </text>
        <text x="517" y="247" fontSize="40" fontWeight="700" fill="#35282f">
          {sample.recipient}
        </text>
        <path d="M273 275H762" stroke="#b9a892" strokeWidth="1.5" />

        {/* Program */}
        <text x="517" y="307" fontSize="16" fontStyle="italic" fill="#675a5e">
          for successfully completing the program
        </text>
        <text x="517" y="345" fontSize="24" fontWeight="700" fill="#7060e8">
          {sample.course}
        </text>

        {/* Details */}
        {details.map((item) => (
          <g key={item.label} textAnchor={item.anchor}>
            <text x={item.x} y="480" fontSize="10" fontWeight="700" letterSpacing="1" fill="#958783">
              {item.label}
            </text>
            <text x={item.x} y="499" fontSize="14" fontWeight="700" fill="#35282f">
              {item.value}
            </text>
          </g>
        ))}

        <text x="100" y="535" fontSize="11" textAnchor="start" fill="#7d706e">
          Scan the QR code to view the student portfolio.
        </text>

        {/* QR code (decorative) */}
        <rect x="833" y="453" width="108" height="108" fill="none" stroke="#b9a892" />
        <QrCode x={839} y={459} width={96} height={96} color="#000" strokeWidth={2} />

        <text x="517" y="605" fontSize="11" letterSpacing="1" fill="#958783">
          Official certificate
        </text>
      </svg>
    </div>
  );
}