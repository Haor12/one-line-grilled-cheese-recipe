const entry = "Butter two sourdough slices outside, fill with grated cheddar and mozzarella plus a thin smear of mustard, toast in a dry pan on low 3 min per side pressing gently until crisp and fully melted, rest 1 min, cut diagonally.";
if (entry.includes("\n")) throw new Error("must be one line");
console.log(entry);
