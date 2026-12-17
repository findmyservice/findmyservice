import { createClient } from "npm:@supabase/supabase-js@2";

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

  try {
    if (req.method !== "POST") {
      throw new Error("Method not allowed");
    }

    const authorization = req.headers.get("Authorization");

    if (!authorization?.startsWith("Bearer ")) {
      return Response.json(
        { error: "Authentication required." },
        { status: 401, headers: corsHeaders }
      );
    }

    const token = authorization.replace("Bearer ", "");

    const supabase = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!
    );

    // Verify the logged-in customer
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser(token);

    if (authError || !user) {
      return Response.json(
        { error: "Invalid authentication session." },
        { status: 401, headers: corsHeaders }
      );
    }

    const { requestId } = await req.json();

    if (!requestId) {
      throw new Error("Service request ID is required.");
    }

    // Retrieve the saved service request
    const { data: request, error: requestError } = await supabase
      .from("service_requests")
      .select("*")
      .eq("id", requestId)
      .eq("customer_id", user.id)
      .single();

    if (requestError || !request) {
      throw new Error("Service request not found or access denied.");
    }

    if (!request.provider_id) {
      throw new Error("No provider is associated with this request.");
    }

    // Retrieve provider details
    const { data: provider, error: providerError } = await supabase
      .from("providers")
      .select("id, full_name, phone")
      .eq("id", request.provider_id)
      .single();

    if (providerError || !provider) {
      throw new Error("Provider details not found.");
    }

    // Provider email is stored in profiles
    const { data: profile, error: profileError } = await supabase
      .from("profiles")
      .select("email")
      .eq("id", provider.id)
      .single();

    if (profileError || !profile?.email) {
      throw new Error("Provider email address not found.");
    }

    const resendKey = Deno.env.get("RESEND_API_KEY");

    if (!resendKey) {
      throw new Error("Resend API key is not configured.");
    }

    const escapeHtml = (value: unknown) =>
      String(value ?? "")
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#039;");

    const emailResponse = await fetch(
      "https://api.resend.com/emails",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: "Find My Service <onboarding@resend.dev>",
          to: [profile.email],
          subject: `New ${request.service} Service Request`,
          html: `
            <div style="font-family:Arial,sans-serif;padding:24px;">
              <h2>New Service Request</h2>

              <p>Hello ${escapeHtml(provider.full_name)},</p>

              <p>You have received a new service request through Find My Service.</p>

              <h3>Request Details</h3>

              <p><b>Customer:</b> ${escapeHtml(request.customer_name)}</p>
              <p><b>Service:</b> ${escapeHtml(request.service)}</p>
              <p><b>Customer Phone:</b> ${escapeHtml(request.phone)}</p>
              <p><b>Address:</b> ${escapeHtml(request.address)}</p>
              <p><b>Preferred Date:</b> ${escapeHtml(request.service_date)}</p>
              <p><b>Description:</b> ${escapeHtml(request.description || "Not provided")}</p>

              <p>Please log in to your Find My Service provider dashboard to manage this request.</p>
            </div>
          `,
        }),
      }
    );

    const emailResult = await emailResponse.json();

    if (!emailResponse.ok) {
      console.error("Resend error:", emailResult);

      throw new Error(
        emailResult.message || "Email notification failed."
      );
    }

    return Response.json(
      {
        success: true,
        message: "Provider email notification sent.",
        emailId: emailResult.id,
      },
      {
        status: 200,
        headers: corsHeaders,
      }
    );

  } catch (error) {
    console.error("Notification error:", error);

    return Response.json(
      {
        success: false,
        error: error.message || "Notification failed.",
      },
      {
        status: 500,
        headers: corsHeaders,
      }
    );
  }
});