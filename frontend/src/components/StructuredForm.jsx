import { useDispatch, useSelector } from "react-redux";
import { setField } from "../store/interactionSlice";

export default function StructuredForm() {
  const dispatch = useDispatch();
  const interaction = useSelector((state) => state.interaction);

  const updateField = (field, value) => {
    dispatch(
      setField({
        field,
        value,
      })
    );
  };

  const styles = {
    form: {
      background: "#fff",
      borderRadius: "10px",
      padding: "25px",
      border: "1px solid #ddd",
      fontFamily: "Arial, sans-serif",
    },

    title: {
      fontSize: "34px",
      fontWeight: "700",
      marginBottom: "25px",
      color: "#1f2937",
    },

    row: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: "20px",
      marginBottom: "20px",
    },

    field: {
      display: "flex",
      flexDirection: "column",
      marginBottom: "18px",
    },

    label: {
      marginBottom: "8px",
      fontWeight: "600",
      color: "#4b5563",
      fontSize: "14px",
    },

    input: {
      padding: "12px",
      border: "1px solid #d1d5db",
      borderRadius: "8px",
      fontSize: "15px",
      outline: "none",
    },

    textarea: {
      padding: "12px",
      border: "1px solid #d1d5db",
      borderRadius: "8px",
      fontSize: "15px",
      resize: "vertical",
      outline: "none",
    },

    voiceBtn: {
      background: "none",
      border: "none",
      color: "#2563eb",
      cursor: "pointer",
      marginBottom: "25px",
      fontSize: "15px",
      textAlign: "left",
      padding: 0,
    },

    materialRow: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      border: "1px solid #d1d5db",
      borderRadius: "8px",
      padding: "10px 12px",
    },

    smallBtn: {
      border: "1px solid #cbd5e1",
      background: "#fff",
      borderRadius: "6px",
      padding: "6px 12px",
      cursor: "pointer",
    },

    sentimentContainer: {
      margin: "25px 0",
    },

    radioRow: {
      display: "flex",
      gap: "30px",
      flexWrap: "wrap",
    },

    sentimentOption: {
      display: "flex",
      alignItems: "center",
      gap: "8px",
      cursor: "pointer",
    },

    emoji: {
      fontSize: "18px",
    },

    aiBox: {
      marginTop: "25px",
      background: "#f9fafb",
      border: "1px solid #e5e7eb",
      borderRadius: "8px",
      padding: "15px",
    },

    list: {
      marginTop: "10px",
      paddingLeft: "18px",
      color: "#2563eb",
    },
  };

  return (
    <div style={styles.form}>
      <h2 style={styles.title}>Interaction Details</h2>

      <div style={styles.row}>
        <div style={styles.field}>
          <label style={styles.label}>HCP Name</label>

          <input
            style={styles.input}
            value={interaction.hcpName || ""}
            onChange={(e) =>
              updateField("hcpName", e.target.value)
            }
          />
        </div>

        <div style={styles.field}>
          <label style={styles.label}>
            Interaction Type
          </label>

          <select
            style={styles.input}
            value={interaction.interactionType}
            onChange={(e) =>
              updateField(
                "interactionType",
                e.target.value
              )
            }
          >
            <option>Meeting</option>
            <option>Call</option>
            <option>Email</option>
          </select>
        </div>
      </div>

      <div style={styles.row}>
        <div style={styles.field}>
          <label style={styles.label}>Date</label>

          <input
            type="date"
            style={styles.input}
            value={interaction.date}
            onChange={(e) =>
              updateField("date", e.target.value)
            }
          />
        </div>

        <div style={styles.field}>
          <label style={styles.label}>Time</label>

          <input
            type="time"
            style={styles.input}
            value={interaction.time || ""}
            onChange={(e) =>
              updateField("time", e.target.value)
            }
          />
        </div>
      </div>

      <div style={styles.field}>
        <label style={styles.label}>Attendees</label>

        <input
          style={styles.input}
          value={interaction.attendees || ""}
          onChange={(e) =>
            updateField("attendees", e.target.value)
          }
        />
      </div>

      <div style={styles.field}>
        <label style={styles.label}>
          Topics Discussed
        </label>

        <textarea
          rows={4}
          style={styles.textarea}
          value={interaction.topicsDiscussed || ""}
          onChange={(e) =>
            updateField(
              "topicsDiscussed",
              e.target.value
            )
          }
        />
      </div>
            <button style={styles.voiceBtn}>
        🎤 Summarize from Voice Note (Requires Consent)
      </button>

      <div style={styles.field}>
        <label style={styles.label}>Materials Shared</label>

        <div style={styles.materialRow}>
          <span>
            {Array.isArray(interaction.productsDiscussed) &&
            interaction.productsDiscussed.length > 0
              ? interaction.productsDiscussed.join(", ")
              : "No materials added."}
          </span>

          <button
            type="button"
            style={styles.smallBtn}
          >
            🔍 Search/Add
          </button>
        </div>
      </div>

      <div style={styles.field}>
        <label style={styles.label}>Samples Distributed</label>

        <input
          type="number"
          style={styles.input}
          value={interaction.samplesDistributed}
          onChange={(e) =>
            updateField(
              "samplesDistributed",
              Number(e.target.value)
            )
          }
        />
      </div>

      <div style={styles.sentimentContainer}>
        <label style={styles.label}>
          Observed / Inferred HCP Sentiment
        </label>

        <div style={styles.radioRow}>

          <label style={styles.sentimentOption}>
            <input
              type="radio"
              checked={interaction.sentiment === "Positive"}
              onChange={() =>
                updateField("sentiment", "Positive")
              }
            />
            😊 Positive
          </label>

          <label style={styles.sentimentOption}>
            <input
              type="radio"
              checked={interaction.sentiment === "Neutral"}
              onChange={() =>
                updateField("sentiment", "Neutral")
              }
            />
            😐 Neutral
          </label>

          <label style={styles.sentimentOption}>
            <input
              type="radio"
              checked={interaction.sentiment === "Negative"}
              onChange={() =>
                updateField("sentiment", "Negative")
              }
            />
            ☹️ Negative
          </label>

        </div>
      </div>

      <div style={styles.field}>
        <label style={styles.label}>Outcomes</label>

        <textarea
          rows={3}
          style={styles.textarea}
          value={interaction.outcomes || ""}
          onChange={(e) =>
            updateField("outcomes", e.target.value)
          }
        />
      </div>

      <div style={styles.field}>
        <label style={styles.label}>Follow-up Action</label>

        <textarea
          rows={3}
          style={styles.textarea}
          value={interaction.followUpAction || ""}
          onChange={(e) =>
            updateField(
              "followUpAction",
              e.target.value
            )
          }
        />
      </div>

      <div style={styles.field}>
        <label style={styles.label}>Follow-up Date</label>

        <input
          type="date"
          style={styles.input}
          value={interaction.followUpDate || ""}
          onChange={(e) =>
            updateField(
              "followUpDate",
              e.target.value
            )
          }
        />
      </div>

      <div style={styles.field}>
        <label style={styles.label}>Notes</label>

        <textarea
          rows={4}
          style={styles.textarea}
          value={interaction.notes || ""}
          onChange={(e) =>
            updateField("notes", e.target.value)
          }
        />
      </div>

      <div style={styles.aiBox}>
        <strong>AI Suggested Follow-ups</strong>

        <ul style={styles.list}>
          <li>Schedule follow-up meeting in 2 weeks</li>
          <li>Send product brochure</li>
          <li>Share latest clinical trial PDF</li>
          <li>Arrange product demonstration</li>
        </ul>
      </div>

    </div>
  );
}