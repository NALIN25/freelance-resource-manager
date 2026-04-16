import { useMemo, useState } from "react";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

export function TagInput({
  label,
  value = [],
  suggestions = [],
  placeholder = "Add item",
  onChange,
  error
}) {
  const [draft, setDraft] = useState("");
  const listId = `${label.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-suggestions`;

  const uniqueSuggestions = useMemo(
    () => [...new Set([...suggestions, ...value].filter(Boolean))],
    [suggestions, value]
  );

  const addTag = (rawValue) => {
    const nextValue = rawValue.trim();
    if (!nextValue) {
      return;
    }

    const exists = value.some((item) => item.toLowerCase() === nextValue.toLowerCase());
    if (!exists) {
      onChange([...value, nextValue]);
    }
    setDraft("");
  };

  const removeTag = (tag) => {
    onChange(value.filter((item) => item !== tag));
  };

  return (
    <div className="grid gap-2">
      <span className="text-sm font-medium">{label}</span>
      <div className="rounded-3xl border border-white/35 bg-white/45 p-3 backdrop-blur-xl">
        <div className="flex flex-wrap gap-2">
          {value.map((tag) => (
            <Badge key={tag} variant="default" className="gap-1 rounded-full bg-primary/10 px-3 py-1 text-primary">
              {tag}
              <button type="button" onClick={() => removeTag(tag)} className="rounded-full p-0.5 hover:bg-primary/10">
                <X className="h-3 w-3" />
              </button>
            </Badge>
          ))}
        </div>
        <div className="mt-3 flex gap-2">
          <Input
            list={listId}
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === ",") {
                event.preventDefault();
                addTag(draft);
              }
            }}
            placeholder={placeholder}
          />
          <Button type="button" onClick={() => addTag(draft)}>
            Add
          </Button>
        </div>
        <datalist id={listId}>
          {uniqueSuggestions.map((item) => (
            <option key={item} value={item} />
          ))}
        </datalist>
      </div>
      {error ? <p className="text-xs text-red-600">{error}</p> : null}
    </div>
  );
}
