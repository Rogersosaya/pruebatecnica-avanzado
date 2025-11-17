"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Amplify } from "aws-amplify";
import outputs from "@/amplify_outputs.json";
import { getCurrentUser, signOut } from "aws-amplify/auth";
import Casos from "./components/Casos";
import Button from "./components/Button";

Amplify.configure(outputs);

type CurrentUserInfo = {
  username: string;
  userId: string;
  email?: string;
};

export default function HomePage() {
  const router = useRouter();
  const [user, setUser] = useState<CurrentUserInfo | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkUser = async () => {
      try {
        const { username, userId, signInDetails } = await getCurrentUser();
        const email =
          signInDetails?.loginId && signInDetails.loginId.includes("@")
            ? signInDetails.loginId
            : undefined;

        // Persistimos la info mínima del usuario autenticado para mostrarla en la UI
        setUser({ username, userId, email });
      } catch {
        // Si no hay sesión vigente, redirige al flujo de login
        router.replace("/login");
      } finally {
        setLoading(false);
      }
    };

    checkUser();
  }, [router]);

  const handleSignOut = async () => {
    try {
      // Amplify cierra tanto la sesión local como la del User Pool
      await signOut();
    } finally {
      router.replace("/login");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
        <p className="text-slate-600 dark:text-slate-300 text-sm">
          Cargando sesión...
        </p>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      <header className="sticky top-0 z-50 bg-white/90 dark:bg-slate-900/90 backdrop-blur shadow-md">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
              Gestión de Casos
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              Administre sus casos de trabajo
            </p>
          </div>

          <div className="flex items-center gap-4">
            <div className="text-right md:block hidden">
              <p className="text-sm font-medium text-slate-900 dark:text-slate-100">
                {user.email ?? user.username}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                ID: {user.userId}
              </p>
            </div>
            <Button
              variant="secondary"
              onClick={handleSignOut}
              className="text-sm"
            >
              Cerrar sesión
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-6">
        <Casos />
      </main>
    </div>
  );
}
