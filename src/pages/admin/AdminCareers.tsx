import { useState } from "react";
import {
  useJobOpenings,
  useUpsertJobOpening,
  useDeleteJobOpening,
  type JobOpening,
} from "@/hooks/useJobOpenings";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Pencil, Trash2, Plus, Loader2, Briefcase } from "lucide-react";
import { toast } from "sonner";

const empty = {
  title: "",
  department: "",
  location: "Abuja, Nigeria",
  employment_type: "FULL_TIME",
  description: "",
  responsibilities: "",
  requirements: "",
  salary_range: "",
  application_email: "careers@centrepoint.com",
  active: true,
  closes_at: "",
};

export default function AdminCareers() {
  const { data: jobs, isLoading } = useJobOpenings(true);
  const upsert = useUpsertJobOpening();
  const remove = useDeleteJobOpening();
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<JobOpening | null>(null);
  const [form, setForm] = useState(empty);

  const openCreate = () => {
    setEditing(null);
    setForm(empty);
    setOpen(true);
  };

  const openEdit = (j: JobOpening) => {
    setEditing(j);
    setForm({
      title: j.title,
      department: j.department ?? "",
      location: j.location,
      employment_type: j.employment_type,
      description: j.description,
      responsibilities: (j.responsibilities ?? []).join("\n"),
      requirements: (j.requirements ?? []).join("\n"),
      salary_range: j.salary_range ?? "",
      application_email: j.application_email,
      active: j.active,
      closes_at: j.closes_at ? j.closes_at.slice(0, 10) : "",
    });
    setOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      title: form.title,
      department: form.department || null,
      location: form.location,
      employment_type: form.employment_type,
      description: form.description,
      responsibilities: form.responsibilities
        .split("\n")
        .map((s) => s.trim())
        .filter(Boolean),
      requirements: form.requirements
        .split("\n")
        .map((s) => s.trim())
        .filter(Boolean),
      salary_range: form.salary_range || null,
      application_email: form.application_email,
      active: form.active,
      closes_at: form.closes_at ? new Date(form.closes_at).toISOString() : null,
    };
    try {
      await upsert.mutateAsync(
        editing ? { id: editing.id, ...payload } : payload
      );
      toast.success(editing ? "Opening updated" : "Opening posted");
      setOpen(false);
    } catch (err: any) {
      toast.error(err.message ?? "Failed to save");
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this opening?")) return;
    try {
      await remove.mutateAsync(id);
      toast.success("Opening deleted");
    } catch (err: any) {
      toast.error(err.message ?? "Failed to delete");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-foreground">Careers</h1>
          <p className="text-sm text-muted-foreground">
            Manage job openings shown on the public Careers page.
          </p>
        </div>
        <Button onClick={openCreate}>
          <Plus className="h-4 w-4 mr-2" /> Add Opening
        </Button>
      </div>

      {isLoading ? (
        <div className="flex justify-center py-12">
          <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
        </div>
      ) : jobs && jobs.length > 0 ? (
        <div className="grid gap-4">
          {jobs.map((j) => (
            <Card key={j.id} className={!j.active ? "opacity-60" : ""}>
              <CardHeader className="flex-row items-start justify-between space-y-0">
                <div>
                  <div className="flex flex-wrap gap-2 mb-1">
                    {j.department && (
                      <Badge variant="secondary">{j.department}</Badge>
                    )}
                    <Badge variant="outline">{j.employment_type}</Badge>
                    {!j.active && <Badge variant="destructive">Hidden</Badge>}
                  </div>
                  <CardTitle className="text-base">{j.title}</CardTitle>
                  <p className="text-xs text-muted-foreground mt-1">
                    {j.location}
                  </p>
                </div>
                <div className="flex gap-1">
                  <Button size="icon" variant="ghost" onClick={() => openEdit(j)}>
                    <Pencil className="h-4 w-4" />
                  </Button>
                  <Button
                    size="icon"
                    variant="ghost"
                    onClick={() => handleDelete(j.id)}
                  >
                    <Trash2 className="h-4 w-4 text-destructive" />
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground line-clamp-2">
                  {j.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <Card>
          <CardContent className="text-center py-12">
            <Briefcase className="h-10 w-10 text-muted-foreground mx-auto mb-3" />
            <p className="text-muted-foreground">
              No openings yet. Click "Add Opening" to post one.
            </p>
          </CardContent>
        </Card>
      )}

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {editing ? "Edit Opening" : "New Opening"}
            </DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label>Job Title *</Label>
              <Input
                required
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
              />
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <Label>Department</Label>
                <Input
                  value={form.department}
                  onChange={(e) =>
                    setForm({ ...form, department: e.target.value })
                  }
                />
              </div>
              <div>
                <Label>Location</Label>
                <Input
                  value={form.location}
                  onChange={(e) =>
                    setForm({ ...form, location: e.target.value })
                  }
                />
              </div>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <Label>Employment Type</Label>
                <Select
                  value={form.employment_type}
                  onValueChange={(v) =>
                    setForm({ ...form, employment_type: v })
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="FULL_TIME">Full-time</SelectItem>
                    <SelectItem value="PART_TIME">Part-time</SelectItem>
                    <SelectItem value="CONTRACT">Contract</SelectItem>
                    <SelectItem value="INTERNSHIP">Internship</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Salary Range</Label>
                <Input
                  placeholder="e.g. ₦500k - ₦800k"
                  value={form.salary_range}
                  onChange={(e) =>
                    setForm({ ...form, salary_range: e.target.value })
                  }
                />
              </div>
            </div>
            <div>
              <Label>Description *</Label>
              <Textarea
                required
                rows={3}
                value={form.description}
                onChange={(e) =>
                  setForm({ ...form, description: e.target.value })
                }
              />
            </div>
            <div>
              <Label>Responsibilities (one per line)</Label>
              <Textarea
                rows={4}
                value={form.responsibilities}
                onChange={(e) =>
                  setForm({ ...form, responsibilities: e.target.value })
                }
              />
            </div>
            <div>
              <Label>Requirements (one per line)</Label>
              <Textarea
                rows={4}
                value={form.requirements}
                onChange={(e) =>
                  setForm({ ...form, requirements: e.target.value })
                }
              />
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <Label>Application Email</Label>
                <Input
                  type="email"
                  value={form.application_email}
                  onChange={(e) =>
                    setForm({ ...form, application_email: e.target.value })
                  }
                />
              </div>
              <div>
                <Label>Closes At</Label>
                <Input
                  type="date"
                  value={form.closes_at}
                  onChange={(e) =>
                    setForm({ ...form, closes_at: e.target.value })
                  }
                />
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Switch
                checked={form.active}
                onCheckedChange={(v) => setForm({ ...form, active: v })}
              />
              <Label>Active (visible on site)</Label>
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setOpen(false)}>
                Cancel
              </Button>
              <Button type="submit" disabled={upsert.isPending}>
                {upsert.isPending && (
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                )}
                Save
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
