import { create } from "zustand";
import { STORIES, type Story } from "@/data/stories";
import { createStory, fetchStories, type NewStory } from "@/lib/supabase/stories";

interface StoriesState {
  stories: Story[];
  loading: boolean;
  error: string | null;
  fetchStories: () => Promise<void>;
  submitStory: (story: NewStory) => Promise<Story>;
}

export const useStoriesStore = create<StoriesState>((set) => ({
  stories: STORIES,
  loading: false,
  error: null,
  fetchStories: async () => {
    set({ loading: true, error: null });

    try {
      const stories = await fetchStories();
      set({ stories, loading: false });
    } catch (error) {
      set({
        loading: false,
        error: error instanceof Error ? error.message : "Could not load stories.",
      });
    }
  },
  submitStory: async (story) => {
    const optimistic: Story = {
      ...story,
      id: `optimistic-${Date.now()}`,
      sharedAt: "Today",
    };

    set((state) => ({
      stories: [optimistic, ...state.stories],
      error: null,
    }));

    try {
      const created = await createStory(story);
      set((state) => ({
        stories: state.stories.map((s) => (s.id === optimistic.id ? created : s)),
      }));
      return created;
    } catch (error) {
      set((state) => ({
        stories: state.stories.filter((s) => s.id !== optimistic.id),
        error: error instanceof Error ? error.message : "Could not submit story.",
      }));
      throw error;
    }
  },
}));
