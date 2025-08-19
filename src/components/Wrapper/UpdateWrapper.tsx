"use client";
import { useGetUserById } from "@/feature/user/query";
import Form from "../Form";

const UpdateWrapper = () => {
  const { data, isPending } = useGetUserById();

  if (isPending) return <p>Loading...</p>;

  return <Form method="update" data={data?.data} />;
};

export default UpdateWrapper;
