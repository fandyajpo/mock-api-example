"use client";
import { useGetUser, useRemoveUser } from "@/feature/user/query";
import { User } from "@/types/User";
import Link from "next/link";

const ListUser = () => {
  const { data, isPending: pendingGet } = useGetUser();
  const { mutate } = useRemoveUser();

  if (pendingGet) {
    return <p>Loading...</p>;
  }

  return (
    <div className="p-8 space-y-2">
      {data?.data?.map((item: User, key: string) => {
        return (
          <div key={key} className="flex items-center gap-8">
            <p className="w-44">{item.name}</p>
            <Link href={`/${item.id}`} className={`bg-blue-500 p-2`}>
              Update
            </Link>
            <button
              onClick={() => mutate(item.id)}
              type="button"
              className={`bg-red-500 p-2`}
            >
              Delete
            </button>
          </div>
        );
      })}
    </div>
  );
};

export default ListUser;
