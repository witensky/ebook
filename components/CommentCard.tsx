function initials(name: string) {
  return name
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

const COLORS = [
  { bg: "#EEF3FE", text: "#2A5CE6" },
  { bg: "#FFF1E8", text: "#E25518" },
  { bg: "#F0F2F6", text: "#5B6472" },
];

export default function CommentCard({
  name,
  time,
  comment,
  index,
}: {
  name: string;
  time: string;
  comment: string;
  index: number;
}) {
  const color = COLORS[index % COLORS.length];

  return (
    <div className="card-hover rounded-2xl border border-border bg-white p-6">
      <div className="flex items-center gap-3">
        <div
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-semibold"
          style={{ backgroundColor: color.bg, color: color.text }}
        >
          {initials(name)}
        </div>
        <div>
          <div className="text-sm font-semibold text-ink">{name}</div>
          <div className="text-xs text-mutedLight">Il y a {time}</div>
        </div>
      </div>
      <p className="mt-4 text-sm leading-relaxed text-muted">{comment}</p>
    </div>
  );
}
