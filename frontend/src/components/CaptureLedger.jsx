import { useSelector } from 'react-redux';

const ROWS = [
  { key: 'interactionType', label: 'Type' },
  { key: 'channel', label: 'Channel' },
  { key: 'date', label: 'Date' },
  { key: 'productsDiscussed', label: 'Products Discussed', isList: true },
  { key: 'sentiment', label: 'HCP Sentiment' },
  { key: 'samplesDistributed', label: 'Samples Distributed' },
  { key: 'followUpAction', label: 'Follow-up Action' },
  { key: 'followUpDate', label: 'Follow-up Date' }
];

export default function CaptureLedger() {
  const interaction = useSelector((s) => s.interaction);

  const display = (row) => {
    const value = interaction[row.key];
    if (row.isList) return value && value.length ? value.join(', ') : null;
    if (value === '' || value === null || value === undefined) return null;
    if (row.key === 'samplesDistributed' && value === 0) return null;
    return String(value);
  };

  return (
    <div className="card ledger-sticky">
      <div className="card-header">
        <h3>Capture Ledger</h3>
        <span className="eyebrow">Live</span>
      </div>
      <div className="card-body" style={{ paddingTop: 4, paddingBottom: 4 }}>
        {ROWS.map((row) => {
          const val = display(row);
          const source = interaction.fieldSources[row.key];
          return (
            <div className="ledger-row" key={row.key}>
              <div className="ledger-key">{row.label}</div>
              <div>
                <div className={`ledger-val ${val ? '' : 'empty'}`}>
                  {val || 'Not yet captured'}
                </div>
                {val && source && (
                  <span className={`source-tag ${source}`}>
                    {source === 'ai' ? 'AI extracted' : 'Form entry'}
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
      <div className="ledger-footer">
        <span className="dot" />
        Updates live from both the form and the chat agent
      </div>
    </div>
  );
}
