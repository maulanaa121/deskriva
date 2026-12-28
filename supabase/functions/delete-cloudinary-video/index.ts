
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  const jsonResponse = (data: unknown, status = 200) =>
    new Response(JSON.stringify(data), {
      status,
      headers: {
        ...corsHeaders,
        "Content-Type": "application/json",
      },
    });

  try {
    if (req.method !== "POST") {
      return jsonResponse({ error: "Method tidak diizinkan." }, 405);
    }

    const authHeader = req.headers.get("Authorization");

    if (!authHeader) {
      return jsonResponse({ error: "Token autentikasi tidak ditemukan." }, 401);
    }

    const supabase = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_ANON_KEY")!,
      {
        global: {
          headers: { Authorization: authHeader },
        },
      }
    );

    // Memastikan pengguna sudah login.
    const { data: { user }, error: authError } =
      await supabase.auth.getUser();

    if (authError || !user) {
      return jsonResponse({ error: "Sesi login tidak valid." }, 401);
    }

    // Memastikan pengguna adalah admin Deskriva.
    const { data: isAdmin, error: adminError } =
      await supabase.rpc("is_admin");

    if (adminError || !isAdmin) {
      return jsonResponse({ error: "Akses hanya untuk admin." }, 403);
    }

    const { public_id } = await req.json();

    if (
      typeof public_id !== "string" ||
      !public_id.startsWith("deskriva/videos/") ||
      public_id.length > 255
    ) {
      return jsonResponse({ error: "Public ID tidak valid." }, 400);
    }

    const cloudName = Deno.env.get("CLOUDINARY_CLOUD_NAME");
    const apiKey = Deno.env.get("CLOUDINARY_API_KEY");
    const apiSecret = Deno.env.get("CLOUDINARY_API_SECRET");

    if (!cloudName || !apiKey || !apiSecret) {
      throw new Error("Konfigurasi Cloudinary tidak lengkap.");
    }

    const timestamp = Math.floor(Date.now() / 1000).toString();

    const signatureParams = `public_id=${public_id}&timestamp=${timestamp}`;

    const encoder = new TextEncoder();
    const secretKey = await crypto.subtle.importKey(
      "raw",
      encoder.encode(apiSecret),
      { name: "HMAC", hash: "SHA-1" },
      false,
      ["sign"]
    );

    const signatureBuffer = await crypto.subtle.sign(
      "HMAC",
      secretKey,
      encoder.encode(signatureParams)
    );

    const signature = Array.from(new Uint8Array(signatureBuffer))
      .map((byte) => byte.toString(16).padStart(2, "0"))
      .join("");

    const formData = new FormData();
    formData.append("public_id", public_id);
    formData.append("api_key", apiKey);
    formData.append("timestamp", timestamp);
    formData.append("signature", signature);

    const cloudinaryResponse = await fetch(
      `https://api.cloudinary.com/v1_1/${cloudName}/video/destroy`,
      {
        method: "POST",
        body: formData,
      }
    );

    const result = await cloudinaryResponse.json();

    if (!cloudinaryResponse.ok || result.result !== "ok") {
      console.error("Cloudinary delete error:", result);

      return jsonResponse(
        { error: "Gagal menghapus video dari Cloudinary.", detail: result },
        502
      );
    }

    return jsonResponse({
      success: true,
      message: "Video berhasil dihapus dari Cloudinary.",
    });
  } catch (error) {
    console.error("Edge Function error:", error);

    return jsonResponse(
      { error: error instanceof Error ? error.message : "Terjadi kesalahan." },
      500
    );
  }
});
