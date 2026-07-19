import { create } from "zustand";
import { STORIES, type Story } from "@/data/stories";

interface StoriesState {
  stories: Story[];
  likedIds: Set<string>;
  addStory: (s: Omit<Story, "id" | "likes">) => void;
  toggleLike: (id: string) => void;
}

export const useStoriesStore = create<StoriesState>((set) => ({
  stories: STORIES,
  likedIds: new Set(),
  addStory: (s) =>
    set((state) => ({
      stories: [
        { ...s, id: `u-${Date.now()}`, likes: 1 },
        ...state.stories,
      ],
    })),
  toggleLike: (id) =>
    set((state) => {
      const liked = new Set(state.likedIds);
      const stories = state.stories.map((story) => {
        if (story.id !== id) return story;
        if (liked.has(id)) {
          liked.delete(id);
          return { ...story, likes: story.likes - 1 };
        }
        liked.add(id);
        return { ...story, likes: story.likes + 1 };
      });
      return { stories, likedIds: liked };
    }),
}));
