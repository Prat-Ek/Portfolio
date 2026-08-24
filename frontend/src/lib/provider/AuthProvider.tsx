import { useEffect, useState, type ReactNode } from "react";
import AuthContext from "../context/AuthContext";
import type { CredentialType, IUserDetail } from "../types/AuthType";
import Cookies from "js-cookie";
import apiConfig from "../sevices/apiConfig";
import { toast } from "sonner";


export default function AuthProvider({
    children }: Readonly<{ children: ReactNode }>) {
          const [loading, setLoading] = useState<boolean>(true);
    const [loggedInUser, setLoggedInUser] = useState<undefined | IUserDetail>();
          const [isAvailable, setIsAvailable] = useState<boolean | undefined>(
            undefined,
          );
          const userLogin = async (
            credentials: CredentialType,
          ): Promise<void | IUserDetail> => {
            try {
              const loginResponse = (await apiConfig.post(
                "/auth/login",
                credentials,
              )) as { data: { accessToken: string; refreshToken: string } };

              Cookies.set("auth_59", loginResponse.data.accessToken, {
                secure: true,
                sameSite: "Lax",
                expires: 1,
              });
              return await getLoggedInUser();
            } catch (exception) {
              console.log(exception);
              throw exception;
            }
          };
   const getLoggedInUser = async (): Promise<void | IUserDetail> => {
     try {
       const token = Cookies.get("auth_59");
       const response = (await apiConfig.get("/auth/me", {
         headers: {
           Authorization: "Bearer " + token,
         },
       })) as IUserDetail;
       console.log("Logged in user: ", response);
       setLoggedInUser(response);
       return response;
     } catch (exception) {
       console.log("GetloggedInUser: ", exception);
       throw exception;
     } finally {
       setLoading(false);
     }
   };
   const updateAvailability = (next: boolean): void => {
     const previous = isAvailable;
     setIsAvailable(next);
     apiConfig
       .patch(
         "/profile/availability",
         { isAvailable: next },
         { headers: { Authorization: "Bearer " + Cookies.get("auth_59") } },
       )
       .catch((exception) => {
         setIsAvailable(previous ?? true);
         const message = (
           exception as { response?: { data?: { message?: string } } }
         )?.response?.data?.message;
         toast.error(message ?? "Failed to update availability");
       });
   };

      useEffect(() => {
        getLoggedInUser();
        apiConfig
          .get("/profile/fe")
          .then((response) => {
            const data = response as { data: { isAvailable?: boolean } };
            setIsAvailable(data.data.isAvailable ?? true);
          })
          .catch(() => {
            setIsAvailable(true);
          });
      }, []);
  return (
    <>
      {loading ? (
        <>Loading...</>
      ) : (
        <AuthContext.Provider
          value={{
            loggedInUser: loggedInUser,
            isAvailable: isAvailable,
            login: userLogin,
            getLoggedInUser: getLoggedInUser,
            updateAvailability: updateAvailability,
          }}
        >
          {children}
        </AuthContext.Provider>
      )}
    </>
  );
}
