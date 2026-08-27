import EceBackground from "@/components/EceBackground";
import PremiumForm from "@/components/PremiumForm";

function App() {
  return (
    <div className="ece-static relative min-h-screen w-full overflow-hidden">
      <EceBackground />

      <main className="relative z-10 flex min-h-screen items-start justify-center px-4 pb-16 pt-24 sm:pt-32">
        <PremiumForm />
      </main>
    </div>
  );
}

export default App;
