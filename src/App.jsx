import { useState } from "react";
import DateInput from "./components/DateInput";
import AnimatedNumber from "./components/AnimatedNumber";
import { validate } from "./utils/validate";
import { calculateAge } from "./utils/calculateAge";

const emptyAge = { years: "--", months: "--", days: "--" };

export default function App() {
  const [day, setDay] = useState("");
  const [month, setMonth] = useState("");
  const [year, setYear] = useState("");
  const [errors, setErrors] = useState({ day: "", month: "", year: "" });
  const [age, setAge] = useState(emptyAge);

  const handleSubmit = (e) => {
    e.preventDefault();
    const result = validate(day, month, year);
    setErrors(result);

    if (result.day || result.month || result.year) {
      setAge(emptyAge);
      return;
    }
    setAge(calculateAge(Number(day), Number(month), Number(year)));
  };

  return (
    <main className="card">
      <form onSubmit={handleSubmit} noValidate>
        <div className="fields">
          <DateInput
            label="DAY"
            placeholder="DD"
            value={day}
            onChange={setDay}
            error={errors.day}
          />
          <DateInput
            label="MONTH"
            placeholder="MM"
            value={month}
            onChange={setMonth}
            error={errors.month}
          />
          <DateInput
            label="YEAR"
            placeholder="YYYY"
            value={year}
            onChange={setYear}
            error={errors.year}
          />
        </div>

        <div className="divider">
          <button type="submit" aria-label="Calculate age">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="46"
              height="44"
              viewBox="0 0 46 44"
              aria-hidden="true"
            >
              <g fill="none" stroke="#FFF" strokeWidth="2">
                <path d="M1 22.019C8.333 21.686 23 25.616 23 44M23 44V0M45 22.019C37.667 21.686 23 25.616 23 44" />
              </g>
            </svg>
          </button>
        </div>
      </form>

      <section className="result">
        <p>
          <AnimatedNumber value={age.years} /> years
        </p>
        <p>
          <AnimatedNumber value={age.months} /> months
        </p>
        <p>
          <AnimatedNumber value={age.days} /> days
        </p>
      </section>
    </main>
  );
}