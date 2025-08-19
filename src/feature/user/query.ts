import { useQuery, useMutation } from "@tanstack/react-query";
import { apiInstance } from "@/lib/axios";
import { User } from "@/types/User";
import { queryClient } from "@/provider/TanstackProvider";
import { useParams } from "next/navigation";
import { useRouter } from "next/navigation";
export const useGetUser = () => {
  const queryKey = ["USER"];

  const queryFn = async () => {
    return await apiInstance.get("/user");
  };

  return useQuery({ queryKey, queryFn });
};

export const useCreateUser = () => {
  const mutationKey = ["CREATE_USER"];

  const mutationFn = async (data: User) => {
    return await apiInstance.post("/user", data, {
      headers: {
        "Content-Type": "application/json",
      },
    });
  };

  return useMutation({
    mutationKey,
    mutationFn,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["USER"] }),
  });
};

export const useRemoveUser = () => {
  const mutationKey = ["DELETE_USER"];

  const mutationFn = async (id: string) => {
    return await apiInstance.delete(`/user/${id}`, {
      headers: {
        "Content-Type": "application/json",
      },
    });
  };

  return useMutation({
    mutationKey,
    mutationFn,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["USER"] }),
  });
};

export const useGetUserById = () => {
  const params = useParams();
  const queryKey = ["USER_BY_ID", { UserId: params.userId }];

  const queryFn = async () => {
    return await apiInstance.get(`/user/${params.userId}`);
  };

  return useQuery({ queryKey, queryFn, enabled: !!params.userId });
};

export const useUpdateUser = () => {
  const router = useRouter();
  const params = useParams();
  const mutationKey = ["UPDATE_USER"];

  const mutationFn = async (data: User) => {
    return await apiInstance.put(`/user/${data.id}`, data, {
      headers: {
        "Content-Type": "application/json",
      },
    });
  };

  return useMutation({
    mutationKey,
    mutationFn,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["USER_BY_ID", { UserId: params.userId }],
      });
      queryClient.invalidateQueries({ queryKey: ["USER"] });

      router.replace("/");
    },
  });
};
