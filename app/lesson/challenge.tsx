import { cn } from "@/lib/utils";

import { Card } from "./card";

type Option = { id: number; text: string; imageSrc?: string; audioSrc?: string; correct?: boolean };
type ChallengeType = "SELECT" | "ASSIST" | "MATCH" | "TRUE_FALSE" | "FILL";

type Props = {
  options: Option[];
  onSelect: (id: number) => void;
  status: "correct" | "wrong" | "none";
  selectedOption?: number;
  disabled?: boolean;
  type: ChallengeType;
};

export const Challenge = ({
  options,
  onSelect,
  status,
  selectedOption,
  disabled,
  type,
}: Props) => {
  const gridClass = type === "ASSIST"
    ? "grid-cols-1"
    : "grid-cols-2 lg:grid-cols-[repeat(auto-fit,minmax(0,1fr))]";

  return (
    <div className={cn("grid gap-2", gridClass)}>
      {options.map((option, i) => (
        <Card
          key={option.id}
          id={option.id}
          text={option.text}
          imageSrc={option.imageSrc ?? null}
          shortcut={`${i + 1}`}
          selected={selectedOption === option.id}
          onClick={() => onSelect(option.id)}
          status={status}
          audioSrc={option.audioSrc ?? null}
          disabled={disabled}
          type={type}
        />
      ))}
    </div>
  );
};
