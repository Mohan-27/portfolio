export default function AdminHeader({ title, description }) {
  return (
    <header className="h-20 border-b border-zinc-800 bg-black/80 backdrop-blur-xl flex items-center px-8 sticky top-0 z-40">
      <div>
        <h2 className="text-xl font-semibold">
          {title}
        </h2>

        {description && (
          <p className="text-sm text-gray-600 mt-1">
            {description}
          </p>
        )}
      </div>
    </header>
  );
}