import LoginForm from "../../components/auth/LoginForm";
import Footer from "../../components/footer/Footer";
import Header from "../../components/header/Header";

export default function LoginPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#f4f7fb] text-[#0f172a]">
      <Header />
      <main className="flex flex-1 items-center justify-center px-4 py-16 md:px-6">
        <div className="w-full max-w-md">
          <div className="rounded-[1.8rem] border border-[#dfeaf6] bg-white p-8 shadow-[0_10px_25px_rgba(15,23,42,0.02)] md:p-10">
            <div className="mb-8 text-center">
              <span className="text-[1.9rem] font-extrabold tracking-[-0.06em] text-[#1f6feb]">
                DevPortfolio
              </span>
              <h1 className="mt-4 text-3xl font-bold tracking-tighter text-[#1d2433]">
                Welcome Back
              </h1>
              <p className="mt-2 text-sm text-[#5d6d7d]">
                Sign in to access your admin panel
              </p>
            </div>

            <LoginForm />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
