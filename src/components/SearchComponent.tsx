
interface SearchProps {
    search: string;
    setSearch: (value: string) => void;
}

export default function Search({ search, setSearch }: SearchProps) {
    return (
        <div className="question">
            <input
                type="text"
                placeholder="Пошук за прізвищем..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />
        </div>
    );
}
