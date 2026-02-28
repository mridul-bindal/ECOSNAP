export default function Button({ text, onClick }) {
  return (
    <button
      className="w-full bg-black text-white py-2 rounded-lg hover:bg-gray-800 transition"
      onClick={onClick}
    >
      {text}
    </button>
  );
}