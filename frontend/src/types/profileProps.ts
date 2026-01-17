export interface ProfileProps {
  id: number;
  name: string;
  isStudent: boolean;
  onToggleStatus: (id: number) => void;
}
