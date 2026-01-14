import  AsyncStorage  from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

export const useStore = create(
  persist(
    (set) => ({
      favoritos: [],
      imagenPerfil: null,
      toggleFavorito: (usuarioID) =>
        set((state) => {
          const existe = state.favoritos.includes(usuarioID);
          return {
            favoritos: existe
              ? state.favoritos.filter((id) => id !== usuarioID)
              : [...state.favoritos, usuarioID],
          };
        }),
        setImagenPerfil: (uri) => set({ imagenPerfil: uri }),
    }),
    {
      name: "user-storage",
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
