"use server";

import { createHash } from "node:crypto";

import { headers } from "next/headers";

import { isSupabaseConfigured } from "@/lib/env";
import { getSupabasePublicClient } from "@/lib/supabase/public-client";

import {
  contactFormSchema,
  type ContactResult,
  type ContactSubmission,
} from "./schema";

/** Stable error codes raised by the submit_contact_message RPC. */
const RPC_ERROR_MESSAGES: Record<string, string> = {
  rate_limited:
    "You've sent several messages recently — please try again in about an hour.",
  invalid_name: "Please enter your name.",
  invalid_email: "Enter a valid email address.",
  invalid_subject: "A short subject helps me reply faster.",
  invalid_message: "Tell me a little more — at least 10 characters.",
  invalid_request: "The request could not be processed. Please try again.",
};

const GENERIC_ERROR =
  "Something went wrong sending your message. Please try again, or email me directly.";

async function hashedClientIp(): Promise<string> {
  const requestHeaders = await headers();
  const forwarded = requestHeaders.get("x-forwarded-for");
  const ip =
    forwarded?.split(",")[0]?.trim() ||
    requestHeaders.get("x-real-ip") ||
    "unknown";
  const salt = process.env.CONTACT_IP_HASH_SALT ?? "";
  return createHash("sha256").update(`${salt}:${ip}`).digest("hex");
}

export async function submitContactMessage(
  submission: ContactSubmission,
): Promise<ContactResult> {
  const parsed = contactFormSchema.safeParse(submission);
  if (!parsed.success) {
    return {
      status: "error",
      message: "Please correct the highlighted fields and try again.",
    };
  }

  // Anti-spam: the hidden "company" field is never visible to humans, and a
  // sub-2-second fill time indicates automation. Both respond with a quiet
  // fake success so bots learn nothing.
  const filledHoneypot = Boolean(submission.company);
  const tooFast =
    typeof submission.startedAt === "number" &&
    Date.now() - submission.startedAt < 2000;
  if (filledHoneypot || tooFast) {
    return { status: "success" };
  }

  if (!isSupabaseConfigured) {
    return { status: "unconfigured" };
  }

  const { error } = await getSupabasePublicClient().rpc(
    "submit_contact_message",
    {
      p_name: parsed.data.name,
      p_email: parsed.data.email,
      p_subject: parsed.data.subject,
      p_message: parsed.data.message,
      p_ip_hash: await hashedClientIp(),
    },
  );

  if (error) {
    const knownCode = Object.keys(RPC_ERROR_MESSAGES).find((code) =>
      error.message.includes(code),
    );
    return {
      status: "error",
      message: knownCode ? RPC_ERROR_MESSAGES[knownCode] : GENERIC_ERROR,
    };
  }

  return { status: "success" };
}
