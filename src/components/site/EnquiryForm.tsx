import { useState, type FormEvent } from "react";
import { useServerFn } from "@tanstack/react-start";
import { ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { enquirySchema, INTERESTS, type Interest } from "@/lib/enquiry";
import { submitEnquiry } from "@/lib/enquiry.functions";

export function EnquiryForm({ interest }: { interest?: Interest }) {
  const send = useServerFn(submitEnquiry);
  const [pending, setPending] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");
  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const parsed = enquirySchema.safeParse(Object.fromEntries(new FormData(form)));
    if (!parsed.success) { setError(parsed.error.issues[0]?.message ?? "Please check your details."); return; }
    setPending(true); setError("");
    try {
      const result = await send({ data: parsed.data });
      if (result.success) { setSuccess(true); form.reset(); }
      else setError("Your enquiry could not be saved. Please try again or contact us on WhatsApp.");
    } catch { setError("Your enquiry could not be saved. Please try again or contact us on WhatsApp."); }
    finally { setPending(false); }
  }
  if (success) return <div role="status" className="border-l-4 border-eco bg-muted p-8"><CheckCircle2 className="mb-4 size-10 text-eco" /><h3 className="text-2xl font-bold">Thank you for your enquiry.</h3><p className="mt-3 text-muted-foreground">Your details have been received. Our team will contact you to discuss your training or consultancy needs.</p><Button variant="outline" className="mt-6" onClick={() => setSuccess(false)}>Send another enquiry</Button></div>;
  return <form id="enroll" onSubmit={onSubmit} className="space-y-5 scroll-mt-28">
    <div className="grid gap-5 sm:grid-cols-2">
      {([{ name: "first_name", label: "First name", type: "text", max: 80 }, { name: "last_name", label: "Last name", type: "text", max: 80 }, { name: "phone", label: "Phone / WhatsApp", type: "tel", max: 25 }, { name: "email", label: "Email address", type: "email", max: 255 }] as const).map(f => <label key={f.name} className="block text-sm font-semibold">{f.label} <span className="text-destructive">*</span><Input className="mt-2 h-12 bg-card" name={f.name} type={f.type} required maxLength={f.max} autoComplete={f.name === "first_name" ? "given-name" : f.name === "last_name" ? "family-name" : f.type} /></label>)}
    </div>
    <label className="block text-sm font-semibold">Organization <span className="font-normal text-muted-foreground">(optional)</span><Input name="organization" maxLength={150} className="mt-2 h-12 bg-card" autoComplete="organization" /></label>
    <label className="block text-sm font-semibold">Area of interest <span className="text-destructive">*</span><select name="interest" required defaultValue={interest ?? ""} className="mt-2 h-12 w-full rounded-md border border-input bg-card px-3 text-sm"><option value="" disabled>Select a program or service</option>{INTERESTS.map(i => <option key={i}>{i}</option>)}</select></label>
    <label className="block text-sm font-semibold">Message <span className="font-normal text-muted-foreground">(optional)</span><Textarea name="message" maxLength={2000} className="mt-2 min-h-28 bg-card" /></label>
    {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
    <Button type="submit" variant="cta" size="lg" disabled={pending} className="h-12">{pending ? <Loader2 className="animate-spin" /> : <ArrowRight />} {pending ? "Sending…" : "Submit Enquiry"}</Button>
    <p className="text-xs text-muted-foreground">Your contact details will only be used to respond to your enquiry.</p>
  </form>;
}