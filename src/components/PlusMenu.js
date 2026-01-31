export default function PlusMenu({ close }) {
  return (
    <div className="overlay" onClick={close}>
      <div className="plus-menu" onClick={(e) => e.stopPropagation()}>
        <h2>What do you want to do?</h2>

        <button className="menu-btn">🔍 Find a Friend</button>
        <button className="menu-btn">🚀 Make a Server</button>

        <button className="close-btn" onClick={close}>
          Cancel
        </button>
      </div>
    </div>
  );
}
    