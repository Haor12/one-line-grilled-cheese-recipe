const entry = "Spread mayo (or soft butter) on the outsides of two sourdough slices, fill with grated sharp cheddar plus a slice of American cheese, then cook low and slow in a dry skillet 3-4 minutes per side, pressing gently, until deeply golden and the cheese pulls in strings.";
if (entry.includes("\n")) throw new Error("entry must be one line");
console.log(entry);
