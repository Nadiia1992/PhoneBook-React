
interface EditButtonProps {
    onEdit: () => void;
}

export default function EditButton({ onEdit }: EditButtonProps) {
    return (
        <button onClick={onEdit}>
            Редагувати
        </button>
    );
}
