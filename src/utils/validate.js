export function validate(day, month, year) {
  const errors = { day: "", month: "", year: "" };
  const d = Number(day);
  const m = Number(month);
  const y = Number(year);

  if (!day) errors.day = "This field is required";
  else if (d < 1 || d > 31) errors.day = "Must be a valid day";

  if (!month) errors.month = "This field is required";
  else if (m < 1 || m > 12) errors.month = "Must be a valid month";

  if (!year) errors.year = "This field is required";
  else if (y > new Date().getFullYear()) errors.year = "Must be in the past";

  // Only check the full date if the fields passed the basic checks
  if (!errors.day && !errors.month && !errors.year) {
    const date = new Date(y, m - 1, d);
    const isReal =
      date.getFullYear() === y &&
      date.getMonth() === m - 1 &&
      date.getDate() === d;

    if (!isReal) errors.day = "Must be a valid date";
    else if (date > new Date()) errors.year = "Must be in the past";
  }

  return errors;
}
