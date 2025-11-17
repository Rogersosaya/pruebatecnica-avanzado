"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Amplify } from "aws-amplify";
import outputs from "@/amplify_outputs.json";
import { Authenticator } from "@aws-amplify/ui-react";
import { I18n } from "aws-amplify/utils";

import "@aws-amplify/ui-react/styles.css";
import { translations } from "@aws-amplify/ui";

// Inicializa Amplify en esta ruta para garantizar que Authenticator use la misma config
Amplify.configure(outputs);

I18n.putVocabulariesForLanguage("es", translations.es);
I18n.setLanguage("es");



function RedirectToApp() {
  const router = useRouter();

  useEffect(() => {
    // Amplify redirige aquí tras autenticarse; mandamos al dashboard principal
    router.replace("/");
  }, [router]);

  return null;
}

export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 px-4">
      <Authenticator className="amplify-authenticator">
        {() => <RedirectToApp />}
      </Authenticator>
    </div>
  );
}
