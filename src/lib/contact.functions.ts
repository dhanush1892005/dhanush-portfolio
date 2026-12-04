import { createServerFn } from "@tanstack/react-start";
import { createClient } from "@supabase/supabase-js";

import type { Database } from "@/integrations/supabase/types";
import { contactSchema } from "./contact";

export type ContactResult = { ok: true } | { ok: false; error: string };

export const sendContactMessage = createServerFn({ method: "POST" })
  .inputValidator((data) => contactSchema.parse(data))
  .handler(async ({ data }): Promise<ContactResult> => {
    const url = process.env["SUPABASE_URL"];
    const key = process.env["SUPABASE_PUBLISHABLE_KEY"];
    if (!url || !key) {
      console.error("Contact form: backend configuration is missing");
      return { ok: false, error: "Messages can't be delivered right now. Please email me directly." };
    }

    // Visitors are not signed in: the insert-only policy on contact_messages lets them save a message.
    const supabasePublic = createClient<Database>(url, key, {
      auth: { storage: undefined, persistSession: false, autoRefreshToken: false },
      global: {
        fetch: (input, init) => {
          const headers = new Headers(init?.headers);
          if (key.startsWith("sb_") && headers.get("Authorization") === `Bearer ${key}`) {
            headers.delete("Authorization");
          }
          headers.set("apikey", key);
          return fetch(input, { ...init, headers });
        },
      },
    });

    const { error } = await supabasePublic.from("contact_messages").insert(data);
    if (error) {
      console.error("Contact form: saving the message failed", error);
      return { ok: false, error: "Your message couldn't be sent. Please try again or email me directly." };
    }
    return { ok: true };
  });
