/// <reference path="../pb_data/types.d.ts" />

migrate(
  (app) => {
    // ── connected_accounts ──────────────────────────────────────────
    const connectedAccounts = new Collection({
      name: "connected_accounts",
      type: "base",
      schema: [
        { name: "user", type: "relation", required: true, options: { collectionId: "_pb_users_auth_", maxSelect: 1 } },
        { name: "provider", type: "select", required: true, options: { values: ["gmail", "outlook", "yahoo", "imap"] } },
        { name: "email_address", type: "text", required: true },
        { name: "display_name", type: "text" },
        { name: "color_tag", type: "text" },
        { name: "access_token", type: "text" },
        { name: "refresh_token", type: "text" },
        { name: "token_expiry", type: "date" },
        { name: "imap_host", type: "text" },
        { name: "imap_port", type: "number" },
        { name: "smtp_host", type: "text" },
        { name: "smtp_port", type: "number" },
        { name: "is_active", type: "bool", options: { default: true } },
        { name: "synced_at", type: "date" },
      ],
      listRule: '@request.auth.id = user',
      viewRule: '@request.auth.id = user',
      createRule: '@request.auth.id != ""',
      updateRule: '@request.auth.id = user',
      deleteRule: '@request.auth.id = user',
    });
    app.save(connectedAccounts);

    // ── emails ──────────────────────────────────────────────────────
    const emails = new Collection({
      name: "emails",
      type: "base",
      schema: [
        { name: "user", type: "relation", required: true, options: { collectionId: "_pb_users_auth_", maxSelect: 1 } },
        { name: "account_id", type: "relation", required: true, options: { collectionId: connectedAccounts.id, maxSelect: 1 } },
        { name: "message_id", type: "text" },
        { name: "thread_id", type: "text" },
        { name: "from_address", type: "text" },
        { name: "from_name", type: "text" },
        { name: "to_addresses", type: "json" },
        { name: "cc_addresses", type: "json" },
        { name: "subject", type: "text" },
        { name: "body_html", type: "text" },
        { name: "body_text", type: "text" },
        { name: "snippet", type: "text" },
        { name: "has_attachments", type: "bool" },
        { name: "is_read", type: "bool" },
        { name: "is_starred", type: "bool" },
        { name: "is_archived", type: "bool" },
        { name: "labels", type: "json" },
        { name: "received_at", type: "date" },
        { name: "synced_at", type: "date" },
      ],
      listRule: '@request.auth.id = user',
      viewRule: '@request.auth.id = user',
      createRule: null, // Server-side only
      updateRule: '@request.auth.id = user',
      deleteRule: '@request.auth.id = user',
      indexes: [
        "CREATE INDEX idx_emails_user ON emails (user)",
        "CREATE INDEX idx_emails_account ON emails (account_id)",
        "CREATE INDEX idx_emails_received ON emails (received_at DESC)",
        "CREATE INDEX idx_emails_message ON emails (message_id, account_id)",
      ],
    });
    app.save(emails);

    // ── email_attachments ───────────────────────────────────────────
    const attachments = new Collection({
      name: "email_attachments",
      type: "base",
      schema: [
        { name: "email_id", type: "relation", required: true, options: { collectionId: emails.id, maxSelect: 1 } },
        { name: "filename", type: "text", required: true },
        { name: "content_type", type: "text" },
        { name: "size_bytes", type: "number" },
        { name: "storage_path", type: "text" },
      ],
      listRule: '@request.auth.id != ""',
      viewRule: '@request.auth.id != ""',
      createRule: null,
      updateRule: null,
      deleteRule: null,
    });
    app.save(attachments);

    // ── scheduled_emails ────────────────────────────────────────────
    const scheduledEmails = new Collection({
      name: "scheduled_emails",
      type: "base",
      schema: [
        { name: "user", type: "relation", required: true, options: { collectionId: "_pb_users_auth_", maxSelect: 1 } },
        { name: "account_id", type: "relation", required: true, options: { collectionId: connectedAccounts.id, maxSelect: 1 } },
        { name: "to_addresses", type: "json", required: true },
        { name: "subject", type: "text", required: true },
        { name: "body_html", type: "text" },
        { name: "send_at", type: "date", required: true },
        { name: "sent", type: "bool", options: { default: false } },
        { name: "sent_at", type: "date" },
        { name: "error", type: "text" },
      ],
      listRule: '@request.auth.id = user',
      viewRule: '@request.auth.id = user',
      createRule: '@request.auth.id != ""',
      updateRule: '@request.auth.id = user',
      deleteRule: '@request.auth.id = user',
    });
    app.save(scheduledEmails);

    // ── templates ───────────────────────────────────────────────────
    const templates = new Collection({
      name: "templates",
      type: "base",
      schema: [
        { name: "user", type: "relation", required: true, options: { collectionId: "_pb_users_auth_", maxSelect: 1 } },
        { name: "name", type: "text", required: true },
        { name: "subject_template", type: "text" },
        { name: "body_template", type: "text" },
        { name: "variables", type: "json" },
      ],
      listRule: '@request.auth.id = user',
      viewRule: '@request.auth.id = user',
      createRule: '@request.auth.id != ""',
      updateRule: '@request.auth.id = user',
      deleteRule: '@request.auth.id = user',
    });
    app.save(templates);
  },
  (app) => {
    // Rollback
    app.delete(app.findCollectionByNameOrId("templates"));
    app.delete(app.findCollectionByNameOrId("scheduled_emails"));
    app.delete(app.findCollectionByNameOrId("email_attachments"));
    app.delete(app.findCollectionByNameOrId("emails"));
    app.delete(app.findCollectionByNameOrId("connected_accounts"));
  },
);
