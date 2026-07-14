import Header from "./components/Header";
import StructuredForm from "./components/StructuredForm";
import ChatInterface from "./components/ChatInterface";

export default function App() {
  return (
    <div className="app-shell">
      <Header />

      <div className="main-grid">

        <div className="form-section">
          <StructuredForm />
        </div>

        <div className="chat-section">
          <ChatInterface />
        </div>

      </div>
    </div>
  );
}