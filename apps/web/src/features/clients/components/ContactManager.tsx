"use client";

import { useState, useTransition } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { createContactAction, deleteContactAction } from "../actions/contact";

interface Contact {
  id: string;
  name: string;
  email: string;
  role: string;
  phone: string | null;
}

interface ContactManagerProps {
  clientId: string;
  initialContacts: Contact[];
}

export default function ContactManager({ clientId, initialContacts }: ContactManagerProps) {
  const [contacts, setContacts] = useState<Contact[]>(initialContacts);
  const [showAddForm, setShowAddForm] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("");
  const [phone, setPhone] = useState("");
  const [isPending, startTransition] = useTransition();

  const handleAddContact = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !role) {
      toast.error("Please fill in Name, Email, and Role");
      return;
    }

    startTransition(async () => {
      const res = await createContactAction({
        clientId,
        name,
        email,
        role,
        phone: phone || undefined,
      });

      if (res.success && res.contact) {
        setContacts((prev) => [...prev, res.contact as Contact]);
        setName("");
        setEmail("");
        setRole("");
        setPhone("");
        setShowAddForm(false);
        toast.success("Stakeholder contact added successfully");
      } else {
        toast.error(res.error || "Failed to add contact");
      }
    });
  };

  const handleDeleteContact = async (contactId: string) => {
    if (!confirm("Are you sure you want to remove this contact?")) return;

    startTransition(async () => {
      const res = await deleteContactAction(contactId, clientId);
      if (res.success) {
        setContacts((prev) => prev.filter((c) => c.id !== contactId));
        toast.success("Contact removed");
      } else {
        toast.error(res.error || "Failed to remove contact");
      }
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between border-border border-b pb-4">
        <div>
          <h2 className="font-semibold text-foreground text-lg">Stakeholder Contacts</h2>
          <p className="text-muted-foreground text-xs">
            Primary points of contact for deliverables and billing approvals.
          </p>
        </div>
        {!showAddForm && (
          <Button type="button" size="sm" onClick={() => setShowAddForm(true)}>
            + Add Contact
          </Button>
        )}
      </div>

      {showAddForm && (
        <form
          onSubmit={handleAddContact}
          className="animate-fade-in space-y-4 rounded-lg border border-border bg-muted/40 p-4 duration-200"
        >
          <h3 className="font-medium text-foreground text-sm">New Stakeholder Detail</h3>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="contact-name" className="text-xs">
                Full Name
              </Label>
              <Input
                id="contact-name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Jane Smith"
                className="bg-background"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="contact-email" className="text-xs">
                Email Address
              </Label>
              <Input
                id="contact-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="e.g. jane@company.com"
                className="bg-background"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="contact-role" className="text-xs">
                Role Title
              </Label>
              <Input
                id="contact-role"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                placeholder="e.g. VP Marketing"
                className="bg-background"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="contact-phone" className="text-xs">
                Phone Number (Optional)
              </Label>
              <Input
                id="contact-phone"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="e.g. +1 555 123 4567"
                className="bg-background"
              />
            </div>
          </div>
          <div className="flex items-center justify-end gap-3 pt-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setShowAddForm(false)}
              disabled={isPending}
            >
              Cancel
            </Button>
            <Button type="submit" size="sm" disabled={isPending}>
              {isPending ? "Adding..." : "Add Stakeholder"}
            </Button>
          </div>
        </form>
      )}

      {contacts.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-lg border border-border border-dashed py-8 text-center">
          <p className="font-sans text-muted-foreground text-sm">
            No stakeholder contacts added yet.
          </p>
          <p className="font-sans text-[11px] text-muted-foreground">
            Click "+ Add Contact" to register your first profile.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {contacts.map((contact) => (
            <div
              key={contact.id}
              className="group relative flex items-start justify-between rounded-lg border border-border bg-card p-4 shadow-sm transition-colors hover:border-accent/30"
            >
              <div className="space-y-1">
                <p className="font-medium text-foreground text-sm">{contact.name}</p>
                <p className="font-mono text-[11px] text-muted-foreground">{contact.role}</p>
                <div className="space-y-0.5 pt-2 text-muted-foreground text-xs">
                  <p className="truncate">📧 {contact.email}</p>
                  {contact.phone && <p>📞 {contact.phone}</p>}
                </div>
              </div>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => handleDeleteContact(contact.id)}
                disabled={isPending}
                className="h-7 w-7 p-0 text-muted-foreground transition-opacity hover:text-destructive group-hover:opacity-100 md:opacity-0"
                aria-label={`Delete ${contact.name}`}
              >
                🗑️
              </Button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
