interface Props {
    onSearch: (city: string) => void;
    loading: boolean;
  }
  
  export default function SearchBar({ onSearch, loading }: Props) {
    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      const form = e.currentTarget;
      const input = form.elements.namedItem('city') as HTMLInputElement;
      if (input.value.trim()) {
        onSearch(input.value.trim());
      }
    };
  
    return (
      <form onSubmit={handleSubmit} className="flex gap-2 w-full max-w-md">
        <input
          name="city"
          type="text"
          placeholder="Ievadi pilsētu... (piem. Riga)"
          className="flex-1 px-4 py-2 rounded-xl border border-white/30 bg-white/20 text-white placeholder-white/60 outline-none focus:ring-2 focus:ring-white/50"
        />
        <button
          type="submit"
          disabled={loading}
          className="px-5 py-2 bg-white text-blue-600 font-semibold rounded-xl hover:bg-blue-50 disabled:opacity-50 transition"
        >
          {loading ? 'Meklē...' : 'Meklēt'}
        </button>
      </form>
    );
  }