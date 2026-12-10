interface DeleteControlsProps {
  onDeleteAll: () => void;
  onKeepTop3: () => void;
  disabled: boolean;
}

const DeleteControls = ({ onDeleteAll, onKeepTop3, disabled }: DeleteControlsProps) => {
  return (
    <div className="flex flex-wrap gap-3 mt-4">
      <button
        type="button"
        onClick={onKeepTop3}
        disabled={disabled}
        className="flex-1 py-2 px-4 bg-amber-600 hover:bg-amber-500 disabled:opacity-40 text-white font-semibold rounded-xl transition cursor-pointer disabled:cursor-not-allowed"
      >
        Keep Top 3
      </button>
      <button
        type="button"
        onClick={onDeleteAll}
        disabled={disabled}
        className="flex-1 py-2 px-4 bg-rose-600 hover:bg-rose-500 disabled:opacity-40 text-white font-semibold rounded-xl transition cursor-pointer disabled:cursor-not-allowed"
      >
        Delete All
      </button>
    </div>
  );
};

export default DeleteControls;