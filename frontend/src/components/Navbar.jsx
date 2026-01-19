export default function Navbar({ title }) {
  return (
    <div className="w-full bg-indigo-700 px-10 py-5 flex justify-between items-center shadow-lg">
      <h1 className="text-3xl font-extrabold text-white tracking-wide">
        EduPulse AI
      </h1>

      <span className="text-lg font-semibold text-indigo-100">
        {title}
      </span>
    </div>
  );
}
