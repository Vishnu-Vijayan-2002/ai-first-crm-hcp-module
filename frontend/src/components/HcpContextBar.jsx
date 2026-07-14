import { useDispatch, useSelector } from 'react-redux';
import { mockHcps } from '../data/mockHcps';
import { setHcp, resetInteraction } from '../store/interactionSlice';

export default function HcpContextBar() {
  const dispatch = useDispatch();
  const hcpId = useSelector((s) => s.interaction.hcpId);
  const hcp = mockHcps.find((h) => h.id === hcpId) || mockHcps[0];

  return (
    <div className="hcp-bar">
      <div className="hcp-avatar">{hcp.initials}</div>
      <div className="hcp-meta">
        <h2>{hcp.name}</h2>
        <div className="sub">{hcp.specialty} · {hcp.tier}</div>
      </div>

      <div className="hcp-select">
        <select
          value={hcpId}
          onChange={(e) => {
            dispatch(setHcp(e.target.value));
            dispatch(resetInteraction());
          }}
        >
          {mockHcps.map((h) => (
            <option key={h.id} value={h.id}>{h.name}</option>
          ))}
        </select>
      </div>

      <div className="hcp-stat">
        Last interaction
        <strong>{hcp.lastInteraction}</strong>
      </div>
    </div>
  );
}
