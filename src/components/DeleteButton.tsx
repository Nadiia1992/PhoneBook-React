
import Swal from 'sweetalert2';

interface DeleteButtonProps {
    onDelete: () => void;
}

export default function DeleteButton({ onDelete }: DeleteButtonProps) {

    const handleDelete = () => {
        Swal.fire({
            title: 'Ви впевнені?',
            text: 'Ви дійсно хочете видалити цього абонента?',
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#d33',
            cancelButtonColor: '#3085d6',
            confirmButtonText: 'Так, видалити',
            cancelButtonText: 'Скасувати'
        }).then((result) => {
            if (result.isConfirmed) {
                onDelete();

                Swal.fire({
                    title: 'Видалено!',
                    text: 'Абонента успішно видалено.',
                    icon: 'success',
                    confirmButtonColor: '#4b9ce2'
                });
            }
        });
    };

    return (
        <button
            className="delete-button"
            onClick={handleDelete}
        >
            Видалити
        </button>
    );
}
