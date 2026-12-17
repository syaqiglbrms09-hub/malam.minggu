export default function Toast({ message }) {
  if (!message) return null;

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[60] bg-white text-black px-5 py-3 rounded-full font-semibold text-[13px] shadow-2xl whitespace-nowrap max-w-[90vw] overflow-hidden text-ellipsis">
      {message}
    </div>
  );
}
