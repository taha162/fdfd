import { Card } from "@/components/ui/card";
import { requireAdmin } from "@/features/admin/auth";
import { ConfirmSubmitButton } from "@/features/admin/confirm-submit-button";
import {
  deleteMessage,
  setMessageRead,
} from "@/features/admin/messages/actions";
import { AdminPageHeader, EmptyState } from "@/features/admin/ui";

export default async function AdminMessagesPage() {
  const { supabase } = await requireAdmin();

  const { data: messages, error } = await supabase
    .from("contact_messages")
    .select("id, name, email, subject, message, created_at, read_at")
    .order("created_at", { ascending: false })
    .limit(200);

  if (error) throw new Error(`Failed to load messages: ${error.message}`);

  return (
    <>
      <AdminPageHeader
        title="Messages"
        description="Contact form submissions — newest first."
      />

      {messages.length === 0 ? (
        <EmptyState>
          No messages yet. Submissions from the contact form appear here.
        </EmptyState>
      ) : (
        <ul className="space-y-4">
          {messages.map((message) => (
            <li key={message.id}>
              <Card className="p-5">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="flex items-center gap-2 font-medium text-ink">
                      {!message.read_at ? (
                        <span
                          aria-label="Unread"
                          className="h-2 w-2 rounded-full bg-accent"
                        />
                      ) : null}
                      <span className="truncate">{message.subject}</span>
                    </p>
                    <p className="mt-1 text-xs text-ink-muted">
                      {message.name} ·{" "}
                      <a
                        href={`mailto:${message.email}`}
                        className="hover:text-ink"
                      >
                        {message.email}
                      </a>{" "}
                      ·{" "}
                      <time dateTime={message.created_at}>
                        {message.created_at.slice(0, 16).replace("T", " ")}
                      </time>
                    </p>
                  </div>

                  <div className="flex shrink-0 items-center gap-1">
                    <form action={setMessageRead}>
                      <input type="hidden" name="id" value={message.id} />
                      <input
                        type="hidden"
                        name="read"
                        value={message.read_at ? "false" : "true"}
                      />
                      <button
                        type="submit"
                        className="rounded-md px-2.5 py-1.5 text-sm text-ink-secondary transition-colors hover:bg-surface-2 hover:text-ink"
                      >
                        {message.read_at ? "Mark unread" : "Mark read"}
                      </button>
                    </form>
                    <form action={deleteMessage}>
                      <input type="hidden" name="id" value={message.id} />
                      <ConfirmSubmitButton confirmMessage="Delete this message permanently?">
                        Delete
                      </ConfirmSubmitButton>
                    </form>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed whitespace-pre-wrap text-ink-secondary">
                  {message.message}
                </p>
              </Card>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
