import { useEffect, useState } from "react";
import apiConfig from "../sevices/apiConfig";
import type { IProfile } from "../types/ProfileType";

export const useProfile = () => {
  const [profile, setProfile] = useState<IProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiConfig
      .get("/profile/fe")
      .then((response) => {
        setProfile((response as unknown as { data: IProfile }).data);
      })
      .catch(() => {
        setProfile(null);
      })
      .finally(() => setLoading(false));
  }, []);

  return { profile, loading };
};