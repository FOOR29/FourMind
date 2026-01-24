import ChatBot from "../components/ChatBot";
import Background from "../components/Background";

export default function Home() {
  return (
    <Background>
      <main className="min-h-screen flex items-center justify-center">
        <ChatBot />
      </main>
    </Background>
  );
}
