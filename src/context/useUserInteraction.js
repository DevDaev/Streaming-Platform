import { useContext } from "react";
import { UserInteractionContext } from "./InteractionContext";

export function useUserInteraction() {
  const context = useContext(UserInteractionContext);
  if (!context) {
    throw new Error(
      "useUserInteraction must be used within UserInteractionProvider",
    );
  }
  return context;
}
