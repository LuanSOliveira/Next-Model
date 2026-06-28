import { IUserEntity } from '@/shared/interfaces';
import { formModeType } from '@/shared/types';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface UserStoreState {
  mode: formModeType;
  selectedUser: IUserEntity | undefined;

  setMode: (mode: formModeType) => void;
  setSelectedUser: (user: IUserEntity) => void;
  reset: () => void;
}

export const initialUser: IUserEntity | undefined = undefined;

export const useSelectedUserStore = create<UserStoreState>()(
  persist(
    (set) => ({
      mode: 'create',
      selectedUser: initialUser,

      setMode: (mode) => set({ mode }),

      setSelectedUser: (user) => set({ selectedUser: user }),

      reset: () =>
        set({
          mode: 'create',
          selectedUser: initialUser,
        }),
    }),
    {
      name: 'selected-user-storage',
    },
  ),
);
