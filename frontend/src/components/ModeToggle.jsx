import { useDispatch, useSelector } from 'react-redux';
import { setMode } from '../store/uiSlice';

export default function ModeToggle() {
  const dispatch = useDispatch();
  const mode = useSelector((s) => s.ui.mode);
  const status = useSelector((s) => s.interaction.status);

  return (
    <div className="mode-toggle-row">
      <div className="mode-toggle">
        <button
          className={mode === 'structured' ? 'active' : ''}
          onClick={() => dispatch(setMode('structured'))}
        >
          📋 Structured Form
        </button>
        <button
          className={mode === 'conversational' ? 'active' : ''}
          onClick={() => dispatch(setMode('conversational'))}
        >
          💬 Conversational Log
        </button>
      </div>

      <span className={`status-pill ${status}`}>
        {status === 'logged' ? '✓ Logged' : '● Draft'}
      </span>
    </div>
  );
}
