import { getCurrentUser, signOut } from "aws-amplify/auth";
import { redirect } from "next/navigation";
import Casos from "./components/Casos";

export default async function Page() {
 
    const { username, userId, signInDetails }= await getCurrentUser();
    // if (!user) redirect("/login");



  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      <header className="sticky top-0 z-50 bg-white dark:bg-slate-900 shadow-md">
        <div className="max-w-7xl mx-auto px-6 py-6 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
              Gestión de Casos
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              Administre sus casos de trabajo
            </p>
          </div>

          <div className="flex gap-3">
         
          </div>
        </div>
      </header>
      <Casos />
    </div>
  );
}
