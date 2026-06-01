import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { listAdmins, createAdmin, promoteAdmin, revokeAdmin } from "@/lib/admins.functions";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "Admin — Karen Mixed Arts Studios" },
      { name: "robots", content: "noindex,nofollow" },
    ],
  }),
  component: AdminPage,
});

type Tab = "blog" | "portfolio" | "settings" | "messages" | "subscribers" | "admins";

function AdminPage() {
  const { user, isAdmin, loading } = useAuth();
  const [tab, setTab] = useState<Tab>("settings");

  if (loading) {
    return <div className="container-art py-32 text-center text-muted-foreground">Loading…</div>;
  }
  if (!user) return <LoginCard />;
  if (!isAdmin)
    return (
      <div className="container-art py-32 text-center">
        <h1 className="font-display text-3xl text-ink">Not authorized</h1>
        <p className="mt-3 text-muted-foreground">Your account is signed in but is not an admin.</p>
        <button onClick={() => supabase.auth.signOut()} className="btn-primary mt-6">Sign out</button>
      </div>
    );

  return (
    <div className="container-art py-12">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-3xl font-bold text-ink">Studio Admin</h1>
          <p className="text-sm text-muted-foreground">Signed in as {user.email}</p>
        </div>
        <button onClick={() => supabase.auth.signOut()} className="rounded-md border border-border px-4 py-2 text-sm hover:bg-muted">Sign out</button>
      </div>

      <div className="mt-6 flex flex-wrap gap-2 border-b border-border">
        {(["settings", "blog", "portfolio", "messages", "subscribers", "admins"] as Tab[]).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-4 py-2 text-sm font-medium capitalize transition-colors ${tab === t ? "border-b-2 border-brown text-brown" : "text-muted-foreground hover:text-ink"}`}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="mt-8">
        {tab === "settings" && <SettingsPanel />}
        {tab === "blog" && <BlogPanel />}
        {tab === "portfolio" && <PortfolioPanel />}
        {tab === "messages" && <MessagesPanel />}
        {tab === "subscribers" && <SubscribersPanel />}
        {tab === "admins" && <AdminsPanel />}
      </div>
    </div>
  );
}

/* ---------- Auth ---------- */
function LoginCard() {
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setBusy(true);
    try {
      if (mode === "signup") {
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: { emailRedirectTo: `${window.location.origin}/admin` },
        });
        if (error) throw error;
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
      }
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="container-art flex min-h-[60vh] items-center justify-center py-16">
      <div className="w-full max-w-md rounded-2xl border border-border bg-white p-8 shadow-elegant">
        <h1 className="font-display text-2xl font-bold text-ink">Admin {mode === "signup" ? "Setup" : "Login"}</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          {mode === "signup" ? "First account becomes the admin." : "Sign in to manage the website."}
        </p>
        <form onSubmit={submit} className="mt-6 space-y-4">
          <div>
            <label htmlFor="email" className="text-sm font-medium text-ink">Email</label>
            <input id="email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="mt-1 w-full rounded-md border border-border px-3 py-2 text-sm focus:border-brown focus:outline-none" />
          </div>
          <div>
            <label htmlFor="password" className="text-sm font-medium text-ink">Password</label>
            <input id="password" type="password" required minLength={6} value={password} onChange={(e) => setPassword(e.target.value)} className="mt-1 w-full rounded-md border border-border px-3 py-2 text-sm focus:border-brown focus:outline-none" />
          </div>
          {error && <p className="text-sm text-red-600">{error}</p>}
          <button type="submit" disabled={busy} className="btn-primary w-full disabled:opacity-50">
            {busy ? "Please wait…" : mode === "signup" ? "Create admin account" : "Sign in"}
          </button>
        </form>
        <button onClick={() => { setMode(mode === "login" ? "signup" : "login"); setError(null); }} className="mt-4 text-sm text-brown hover:underline">
          {mode === "login" ? "First time? Create the admin account" : "Already have an account? Sign in"}
        </button>
      </div>
    </div>
  );
}

/* ---------- Image upload helper ---------- */
async function uploadImage(file: File): Promise<string | null> {
  const ext = file.name.split(".").pop() ?? "jpg";
  const path = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
  const { error } = await supabase.storage.from("site-images").upload(path, file);
  if (error) return null;
  const { data } = supabase.storage.from("site-images").getPublicUrl(path);
  return data.publicUrl;
}

/* ---------- Settings ---------- */
function SettingsPanel() {
  const qc = useQueryClient();
  const { data, isLoading } = useQuery({
    queryKey: ["admin_settings"],
    queryFn: async () => {
      const { data } = await supabase.from("site_settings").select("*").eq("id", 1).maybeSingle();
      return data;
    },
  });
  const [form, setForm] = useState<any>({});
  const [saved, setSaved] = useState(false);

  useEffect(() => { if (data) setForm(data); }, [data]);

  if (isLoading || !data) return <p>Loading…</p>;

  const save = async () => {
    setSaved(false);
    const { error } = await supabase.from("site_settings").update(form as any).eq("id", 1);
    if (!error) {
      setSaved(true);
      qc.invalidateQueries({ queryKey: ["site_settings"] });
      qc.invalidateQueries({ queryKey: ["admin_settings"] });
    }
  };

  const set = (k: string, v: string | boolean) => setForm((f: any) => ({ ...f, [k]: v }));

  return (
    <div className="max-w-2xl space-y-6">
      <label className="flex items-center gap-3 rounded-lg border border-border p-4">
        <input type="checkbox" checked={!!form.sticky_header} onChange={(e) => set("sticky_header", e.target.checked)} className="size-4" />
        <span className="font-medium text-ink">Sticky header (stays at top on scroll)</span>
      </label>

      <fieldset className="space-y-3">
        <legend className="font-semibold text-ink">Social media URLs</legend>
        {(["facebook_url", "instagram_url", "tiktok_url", "youtube_url", "linkedin_url"] as const).map((k) => (
          <div key={k}>
            <label className="text-sm font-medium text-ink capitalize">{k.replace("_url", "")}</label>
            <input value={(form[k] as string) ?? ""} onChange={(e) => set(k, e.target.value)} placeholder="https://…" className="mt-1 w-full rounded-md border border-border px-3 py-2 text-sm" />
          </div>
        ))}
      </fieldset>

      <fieldset className="space-y-3">
        <legend className="font-semibold text-ink">Contact info</legend>
        {(["contact_email", "contact_phone", "contact_address"] as const).map((k) => (
          <div key={k}>
            <label className="text-sm font-medium text-ink capitalize">{k.replace("contact_", "")}</label>
            <input value={(form[k] as string) ?? ""} onChange={(e) => set(k, e.target.value)} className="mt-1 w-full rounded-md border border-border px-3 py-2 text-sm" />
          </div>
        ))}
      </fieldset>

      <div className="flex items-center gap-3">
        <button onClick={save} className="btn-primary">Save settings</button>
        {saved && <span className="text-sm text-green-700">Saved.</span>}
      </div>
    </div>
  );
}

/* ---------- Blog ---------- */
interface BlogRow {
  id: string; slug: string; title: string; excerpt: string; category: string;
  author: string; content: string; image_url: string | null; read_time: string; published: boolean;
}
const emptyBlog: Omit<BlogRow, "id"> = { slug: "", title: "", excerpt: "", category: "General", author: "Studio Editorial", content: "", image_url: "", read_time: "5 min", published: true };

function BlogPanel() {
  const qc = useQueryClient();
  const { data: posts } = useQuery({
    queryKey: ["admin_blog"],
    queryFn: async () => {
      const { data } = await supabase.from("blog_posts").select("*").order("created_at", { ascending: false });
      return (data ?? []) as BlogRow[];
    },
  });
  const [editing, setEditing] = useState<Partial<BlogRow> | null>(null);

  const save = async () => {
    if (!editing) return;
    if (editing.id) {
      await supabase.from("blog_posts").update(editing).eq("id", editing.id);
    } else {
      await supabase.from("blog_posts").insert({ ...emptyBlog, ...editing });
    }
    setEditing(null);
    qc.invalidateQueries({ queryKey: ["admin_blog"] });
  };
  const remove = async (id: string) => {
    if (!confirm("Delete this post?")) return;
    await supabase.from("blog_posts").delete().eq("id", id);
    qc.invalidateQueries({ queryKey: ["admin_blog"] });
  };

  return (
    <div>
      <div className="mb-4 flex justify-between">
        <h2 className="font-display text-xl font-bold text-ink">Blog posts ({posts?.length ?? 0})</h2>
        <button onClick={() => setEditing({ ...emptyBlog })} className="btn-primary">+ New post</button>
      </div>
      <ul className="divide-y divide-border rounded-lg border border-border bg-white">
        {posts?.map((p) => (
          <li key={p.id} className="flex items-center justify-between gap-4 p-4">
            <div className="flex items-center gap-3">
              {p.image_url && <img src={p.image_url} alt="" className="size-12 rounded object-cover" />}
              <div>
                <div className="font-medium text-ink">{p.title}</div>
                <div className="text-xs text-muted-foreground">/{p.slug} · {p.category} {p.published ? "" : "· DRAFT"}</div>
              </div>
            </div>
            <div className="flex gap-2">
              <button onClick={() => setEditing(p)} className="rounded-md border border-border px-3 py-1 text-sm hover:bg-muted">Edit</button>
              <button onClick={() => remove(p.id)} className="rounded-md border border-red-300 px-3 py-1 text-sm text-red-700 hover:bg-red-50">Delete</button>
            </div>
          </li>
        ))}
        {(!posts || posts.length === 0) && <li className="p-6 text-center text-muted-foreground">No posts yet.</li>}
      </ul>

      {editing && (
        <EditorModal title={editing.id ? "Edit post" : "New post"} onClose={() => setEditing(null)} onSave={save}>
          <Field label="Title" value={editing.title ?? ""} onChange={(v) => setEditing({ ...editing, title: v })} />
          <Field label="Slug (url)" value={editing.slug ?? ""} onChange={(v) => setEditing({ ...editing, slug: v })} placeholder="my-post-slug" />
          <Field label="Category" value={editing.category ?? ""} onChange={(v) => setEditing({ ...editing, category: v })} />
          <Field label="Author" value={editing.author ?? ""} onChange={(v) => setEditing({ ...editing, author: v })} />
          <Field label="Read time" value={editing.read_time ?? ""} onChange={(v) => setEditing({ ...editing, read_time: v })} />
          <TextArea label="Excerpt" value={editing.excerpt ?? ""} onChange={(v) => setEditing({ ...editing, excerpt: v })} rows={2} />
          <TextArea label="Content (one paragraph per line)" value={editing.content ?? ""} onChange={(v) => setEditing({ ...editing, content: v })} rows={8} />
          <ImageField label="Cover image" value={editing.image_url ?? ""} onChange={(v) => setEditing({ ...editing, image_url: v })} />
          <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={editing.published ?? true} onChange={(e) => setEditing({ ...editing, published: e.target.checked })} />Published</label>
        </EditorModal>
      )}
    </div>
  );
}

/* ---------- Portfolio ---------- */
interface ProjRow {
  id: string; title: string; category: string; client: string; project_date: string;
  description: string; image_url: string | null; sort_order: number; published: boolean;
}
const emptyProj: Omit<ProjRow, "id"> = { title: "", category: "Glass Art", client: "", project_date: "", description: "", image_url: "", sort_order: 0, published: true };

function PortfolioPanel() {
  const qc = useQueryClient();
  const { data: items } = useQuery({
    queryKey: ["admin_portfolio"],
    queryFn: async () => {
      const { data } = await supabase.from("portfolio_projects").select("*").order("sort_order", { ascending: true }).order("created_at", { ascending: false });
      return (data ?? []) as ProjRow[];
    },
  });
  const [editing, setEditing] = useState<Partial<ProjRow> | null>(null);

  const save = async () => {
    if (!editing) return;
    if (editing.id) await supabase.from("portfolio_projects").update(editing).eq("id", editing.id);
    else await supabase.from("portfolio_projects").insert({ ...emptyProj, ...editing });
    setEditing(null);
    qc.invalidateQueries({ queryKey: ["admin_portfolio"] });
  };
  const remove = async (id: string) => {
    if (!confirm("Delete this project?")) return;
    await supabase.from("portfolio_projects").delete().eq("id", id);
    qc.invalidateQueries({ queryKey: ["admin_portfolio"] });
  };

  return (
    <div>
      <div className="mb-4 flex justify-between">
        <h2 className="font-display text-xl font-bold text-ink">Portfolio ({items?.length ?? 0})</h2>
        <button onClick={() => setEditing({ ...emptyProj })} className="btn-primary">+ New project</button>
      </div>
      <ul className="divide-y divide-border rounded-lg border border-border bg-white">
        {items?.map((p) => (
          <li key={p.id} className="flex items-center justify-between gap-4 p-4">
            <div className="flex items-center gap-3">
              {p.image_url && <img src={p.image_url} alt="" className="size-12 rounded object-cover" />}
              <div>
                <div className="font-medium text-ink">{p.title}</div>
                <div className="text-xs text-muted-foreground">{p.category} · {p.client} {p.published ? "" : "· DRAFT"}</div>
              </div>
            </div>
            <div className="flex gap-2">
              <button onClick={() => setEditing(p)} className="rounded-md border border-border px-3 py-1 text-sm hover:bg-muted">Edit</button>
              <button onClick={() => remove(p.id)} className="rounded-md border border-red-300 px-3 py-1 text-sm text-red-700 hover:bg-red-50">Delete</button>
            </div>
          </li>
        ))}
        {(!items || items.length === 0) && <li className="p-6 text-center text-muted-foreground">No projects yet.</li>}
      </ul>

      {editing && (
        <EditorModal title={editing.id ? "Edit project" : "New project"} onClose={() => setEditing(null)} onSave={save}>
          <Field label="Title" value={editing.title ?? ""} onChange={(v) => setEditing({ ...editing, title: v })} />
          <Field label="Category" value={editing.category ?? ""} onChange={(v) => setEditing({ ...editing, category: v })} />
          <Field label="Client" value={editing.client ?? ""} onChange={(v) => setEditing({ ...editing, client: v })} />
          <Field label="Date" value={editing.project_date ?? ""} onChange={(v) => setEditing({ ...editing, project_date: v })} placeholder="Mar 2026" />
          <Field label="Sort order" type="number" value={String(editing.sort_order ?? 0)} onChange={(v) => setEditing({ ...editing, sort_order: Number(v) || 0 })} />
          <TextArea label="Description" value={editing.description ?? ""} onChange={(v) => setEditing({ ...editing, description: v })} rows={3} />
          <ImageField label="Image" value={editing.image_url ?? ""} onChange={(v) => setEditing({ ...editing, image_url: v })} />
          <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={editing.published ?? true} onChange={(e) => setEditing({ ...editing, published: e.target.checked })} />Published</label>
        </EditorModal>
      )}
    </div>
  );
}

/* ---------- Messages & subscribers ---------- */
function MessagesPanel() {
  const qc = useQueryClient();
  const { data } = useQuery({
    queryKey: ["admin_messages"],
    queryFn: async () => {
      const { data } = await supabase.from("contact_messages").select("*").order("created_at", { ascending: false });
      return data ?? [];
    },
  });
  return (
    <div className="space-y-3">
      {data?.map((m: any) => (
        <div key={m.id} className="rounded-lg border border-border bg-white p-4">
          <div className="flex items-start justify-between">
            <div>
              <div className="font-semibold text-ink">{m.name} <span className="font-normal text-muted-foreground">&lt;{m.email}&gt;</span></div>
              <div className="text-xs text-muted-foreground">{new Date(m.created_at).toLocaleString()}</div>
              {m.subject && <div className="mt-1 text-sm font-medium">{m.subject}</div>}
            </div>
            <button onClick={async () => { await supabase.from("contact_messages").delete().eq("id", m.id); qc.invalidateQueries({ queryKey: ["admin_messages"] }); }} className="text-sm text-red-600 hover:underline">Delete</button>
          </div>
          <p className="mt-2 whitespace-pre-wrap text-sm">{m.message}</p>
        </div>
      ))}
      {(!data || data.length === 0) && <p className="text-muted-foreground">No messages yet.</p>}
    </div>
  );
}

function SubscribersPanel() {
  const qc = useQueryClient();
  const { data } = useQuery({
    queryKey: ["admin_subscribers"],
    queryFn: async () => {
      const { data } = await supabase.from("newsletter_subscribers").select("*").order("created_at", { ascending: false });
      return data ?? [];
    },
  });
  return (
    <ul className="divide-y divide-border rounded-lg border border-border bg-white">
      {data?.map((s: any) => (
        <li key={s.id} className="flex items-center justify-between p-3">
          <span>{s.email}</span>
          <div className="flex items-center gap-3">
            <span className="text-xs text-muted-foreground">{new Date(s.created_at).toLocaleDateString()}</span>
            <button onClick={async () => { await supabase.from("newsletter_subscribers").delete().eq("id", s.id); qc.invalidateQueries({ queryKey: ["admin_subscribers"] }); }} className="text-sm text-red-600 hover:underline">Remove</button>
          </div>
        </li>
      ))}
      {(!data || data.length === 0) && <li className="p-6 text-center text-muted-foreground">No subscribers yet.</li>}
    </ul>
  );
}

/* ---------- Reusable form bits ---------- */
/* ---------- Admins ---------- */
function AdminsPanel() {
  const qc = useQueryClient();
  const { user } = useAuth();
  const list = useServerFn(listAdmins);
  const create = useServerFn(createAdmin);
  const promote = useServerFn(promoteAdmin);
  const revoke = useServerFn(revokeAdmin);

  const { data, isLoading, error } = useQuery({
    queryKey: ["admin_admins"],
    queryFn: () => list(),
  });

  const [mode, setMode] = useState<"create" | "promote">("create");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ kind: "ok" | "err"; text: string } | null>(null);

  const refresh = () => qc.invalidateQueries({ queryKey: ["admin_admins"] });

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMsg(null);
    setBusy(true);
    try {
      if (mode === "create") {
        await create({ data: { email, password } });
        setMsg({ kind: "ok", text: `Created admin ${email}` });
      } else {
        await promote({ data: { email } });
        setMsg({ kind: "ok", text: `Granted admin to ${email}` });
      }
      setEmail("");
      setPassword("");
      refresh();
    } catch (err) {
      setMsg({ kind: "err", text: (err as Error).message });
    } finally {
      setBusy(false);
    }
  };

  const onRevoke = async (user_id: string, label: string) => {
    if (!confirm(`Revoke admin access for ${label}?`)) return;
    try {
      await revoke({ data: { user_id } });
      refresh();
    } catch (err) {
      alert((err as Error).message);
    }
  };

  return (
    <div className="grid gap-8 md:grid-cols-2">
      <div>
        <h2 className="font-display text-xl font-bold text-ink">Current admins</h2>
        {isLoading && <p className="mt-3 text-muted-foreground">Loading…</p>}
        {error && <p className="mt-3 text-red-600">{(error as Error).message}</p>}
        <ul className="mt-4 divide-y divide-border rounded-lg border border-border bg-white">
          {data?.map((a) => {
            const isSelf = a.user_id === user?.id;
            return (
              <li key={a.user_id} className="flex items-center justify-between gap-3 p-3">
                <div>
                  <div className="font-medium text-ink">{a.email ?? "(unknown email)"}</div>
                  <div className="text-xs text-muted-foreground">
                    Since {new Date(a.created_at).toLocaleDateString()} {isSelf && "· you"}
                  </div>
                </div>
                <button
                  disabled={isSelf}
                  onClick={() => onRevoke(a.user_id, a.email ?? a.user_id)}
                  className="rounded-md border border-red-300 px-3 py-1 text-sm text-red-700 hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-40"
                  title={isSelf ? "You can't revoke yourself" : "Revoke admin"}
                >
                  Revoke
                </button>
              </li>
            );
          })}
          {data && data.length === 0 && (
            <li className="p-4 text-center text-muted-foreground">No admins yet.</li>
          )}
        </ul>
      </div>

      <div>
        <h2 className="font-display text-xl font-bold text-ink">Add an admin</h2>
        <div className="mt-3 flex gap-2 text-sm">
          <button
            onClick={() => { setMode("create"); setMsg(null); }}
            className={`rounded-md px-3 py-1 ${mode === "create" ? "bg-brown text-white" : "border border-border"}`}
          >
            Create new account
          </button>
          <button
            onClick={() => { setMode("promote"); setMsg(null); }}
            className={`rounded-md px-3 py-1 ${mode === "promote" ? "bg-brown text-white" : "border border-border"}`}
          >
            Promote existing user
          </button>
        </div>
        <form onSubmit={submit} className="mt-4 space-y-3 rounded-lg border border-border bg-white p-4">
          <div>
            <label className="text-sm font-medium text-ink">Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1 w-full rounded-md border border-border px-3 py-2 text-sm"
            />
          </div>
          {mode === "create" && (
            <div>
              <label className="text-sm font-medium text-ink">Temporary password</label>
              <input
                type="text"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="At least 6 characters"
                className="mt-1 w-full rounded-md border border-border px-3 py-2 text-sm"
              />
              <p className="mt-1 text-xs text-muted-foreground">
                Share this with the new admin so they can sign in at /admin.
              </p>
            </div>
          )}
          {msg && (
            <p className={`text-sm ${msg.kind === "ok" ? "text-green-700" : "text-red-600"}`}>
              {msg.text}
            </p>
          )}
          <button type="submit" disabled={busy} className="btn-primary w-full disabled:opacity-50">
            {busy ? "Working…" : mode === "create" ? "Create admin" : "Grant admin"}
          </button>
        </form>
      </div>
    </div>
  );
}

/* ---------- Reusable form bits ---------- */
function Field({ label, value, onChange, type = "text", placeholder }: { label: string; value: string; onChange: (v: string) => void; type?: string; placeholder?: string }) {
  return (
    <div>
      <label className="text-sm font-medium text-ink">{label}</label>
      <input type={type} value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} className="mt-1 w-full rounded-md border border-border px-3 py-2 text-sm focus:border-brown focus:outline-none" />
    </div>
  );
}
function TextArea({ label, value, onChange, rows = 4 }: { label: string; value: string; onChange: (v: string) => void; rows?: number }) {
  return (
    <div>
      <label className="text-sm font-medium text-ink">{label}</label>
      <textarea rows={rows} value={value} onChange={(e) => onChange(e.target.value)} className="mt-1 w-full rounded-md border border-border px-3 py-2 text-sm focus:border-brown focus:outline-none" />
    </div>
  );
}
function ImageField({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  const [uploading, setUploading] = useState(false);
  return (
    <div>
      <label className="text-sm font-medium text-ink">{label}</label>
      {value && <img src={value} alt="" className="mt-2 h-32 w-auto rounded border border-border object-cover" />}
      <div className="mt-2 flex items-center gap-2">
        <input
          type="file"
          accept="image/*"
          onChange={async (e) => {
            const f = e.target.files?.[0];
            if (!f) return;
            setUploading(true);
            const url = await uploadImage(f);
            setUploading(false);
            if (url) onChange(url);
            else alert("Upload failed");
          }}
          className="text-sm"
        />
        {uploading && <span className="text-xs text-muted-foreground">Uploading…</span>}
      </div>
      <input value={value} onChange={(e) => onChange(e.target.value)} placeholder="or paste image URL" className="mt-2 w-full rounded-md border border-border px-3 py-2 text-xs text-muted-foreground focus:border-brown focus:outline-none" />
    </div>
  );
}
function EditorModal({ title, onClose, onSave, children }: { title: string; onClose: () => void; onSave: () => void; children: React.ReactNode }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4" onClick={onClose}>
      <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 shadow-elegant" onClick={(e) => e.stopPropagation()}>
        <div className="mb-4 flex items-center justify-between">
          <h3 className="font-display text-xl font-bold text-ink">{title}</h3>
          <button onClick={onClose} className="text-2xl text-muted-foreground">×</button>
        </div>
        <div className="space-y-4">{children}</div>
        <div className="mt-6 flex justify-end gap-2">
          <button onClick={onClose} className="rounded-md border border-border px-4 py-2 text-sm">Cancel</button>
          <button onClick={onSave} className="btn-primary">Save</button>
        </div>
      </div>
    </div>
  );
}