import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { smoothTransition } from "@/lib/motion";
import confetti from "canvas-confetti";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { DREAMS, type Dream } from "@/data/dreams";
import { useStoriesStore } from "@/store/stories";
import { CheckCircle2 } from "lucide-react";

const schema = z.object({
  name: z.string().max(60).optional(),
  city: z.string().min(2, "City is required").max(60),
  state: z.string().min(2, "State is required").max(60),
  dream: z.enum(DREAMS as [Dream, ...Dream[]]),
  story: z
    .string()
    .min(20, "Please share a few more words")
    .max(250, "Please keep it under 250 characters"),
  anonymous: z.boolean(),
});

type FormValues = z.infer<typeof schema>;

export function ShareStoryModal({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const submitStory = useStoriesStore((s) => s.submitStory);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: "",
      city: "",
      state: "",
      dream: "Engineer",
      story: "",
      anonymous: false,
    },
  });

  const storyValue = form.watch("story") ?? "";
  const anonymous = form.watch("anonymous");

  const submit = async (values: FormValues) => {
    setSubmitError(null);

    try {
      await submitStory({
        name: values.anonymous ? "Anonymous" : values.name?.trim() || "Anonymous",
        city: values.city.trim(),
        state: values.state.trim(),
        dream: values.dream,
        story: values.story.trim(),
        anonymous: values.anonymous,
      });
      confetti({
        particleCount: 120,
        spread: 80,
        origin: { y: 0.6 },
        colors: ["#FF9933", "#138808", "#0F172A", "#FAF7F2"],
      });
      setSuccess(true);
      setTimeout(() => {
        setSuccess(false);
        form.reset();
        onOpenChange(false);

        requestAnimationFrame(() => {
          document.getElementById("featured-story")?.scrollIntoView({
            behavior: "smooth",
            block: "center",
          });
        });
      }, 1800);
    } catch (error) {
      setSubmitError(
        error instanceof Error
          ? error.message
          : "We could not submit your story. Please try again.",
      );
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg rounded-3xl">
        <AnimatePresence mode="wait">
          {success ? (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 20 }}
              className="py-8 text-center"
            >
              <div className="mx-auto mb-4 grid h-16 w-16 place-items-center rounded-full bg-india-green/15 text-india-green">
                <CheckCircle2 className="h-8 w-8" />
              </div>
              <h3 className="font-display text-2xl">Thank you.</h3>
              <p className="mt-2 text-sm text-muted-foreground">Your story is now on the wall.</p>
            </motion.div>
          ) : (
            <motion.div
              key="form"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
            >
              <DialogHeader>
                <DialogTitle className="font-display text-2xl">Share your story</DialogTitle>
                <DialogDescription>
                  Why does a fair education system matter to you?
                </DialogDescription>
              </DialogHeader>

              <form onSubmit={form.handleSubmit(submit)} className="mt-4 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <Label htmlFor="name">Name (optional)</Label>
                    <Input
                      id="name"
                      placeholder="Your name"
                      disabled={anonymous}
                      {...form.register("name")}
                    />
                  </div>
                  <div>
                    <Label htmlFor="city">City</Label>
                    <Input id="city" placeholder="e.g. Patna" {...form.register("city")} />
                    {form.formState.errors.city && (
                      <p className="mt-1 text-xs text-destructive">
                        {form.formState.errors.city.message}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <Label htmlFor="state">State</Label>
                    <Input id="state" placeholder="e.g. Bihar" {...form.register("state")} />
                    {form.formState.errors.state && (
                      <p className="mt-1 text-xs text-destructive">
                        {form.formState.errors.state.message}
                      </p>
                    )}
                  </div>
                  <div>
                    <Label>Dream</Label>
                    <Select
                      defaultValue={form.getValues("dream")}
                      onValueChange={(v) => form.setValue("dream", v as Dream)}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {DREAMS.map((d) => (
                          <SelectItem key={d} value={d}>
                            {d}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div>
                  <div className="flex items-baseline justify-between">
                    <Label htmlFor="story">Why does a fair education system matter to you?</Label>
                    <span className="text-xs tabular-nums text-muted-foreground">
                      {storyValue.length}/250
                    </span>
                  </div>
                  <Textarea
                    id="story"
                    maxLength={250}
                    rows={4}
                    placeholder="Share in a few honest sentences…"
                    {...form.register("story")}
                  />
                  {form.formState.errors.story && (
                    <p className="mt-1 text-xs text-destructive">
                      {form.formState.errors.story.message}
                    </p>
                  )}
                </div>

                <div className="flex items-center justify-between rounded-2xl border border-border/60 bg-muted/40 px-4 py-3">
                  <div>
                    <p className="text-sm font-medium">Post anonymously</p>
                    <p className="text-xs text-muted-foreground">Hide your name from the wall.</p>
                  </div>
                  <Switch
                    checked={anonymous}
                    onCheckedChange={(v) => form.setValue("anonymous", v)}
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full rounded-full bg-primary shadow-elegant"
                  disabled={form.formState.isSubmitting}
                >
                  Submit
                </Button>
              </form>
            </motion.div>
          )}
        </AnimatePresence>
      </DialogContent>
    </Dialog>
  );
}
