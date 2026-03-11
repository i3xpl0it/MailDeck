import { useEffect, useState } from "react";
import { pb } from "@/lib/pocketbase";
import type { RecordModel } from "pocketbase";

export function useAuth() {
  const [user, setUser] = useState<RecordModel | null>(pb.authStore.record);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setUser(pb.authStore.record);
    setLoading(false);

    const unsubscribe = pb.authStore.onChange((_token, record) => {
      setUser(record);
    });

    return () => unsubscribe();
  }, []);

  const login = async (email: string, password: string) => {
    return pb.collection("users").authWithPassword(email, password);
  };

  const signup = async (email: string, password: string, name: string) => {
    await pb.collection("users").create({
      email,
      password,
      passwordConfirm: password,
      name,
    });
    return login(email, password);
  };

  const logout = () => {
    pb.authStore.clear();
  };

  return { user, loading, login, signup, logout };
}
