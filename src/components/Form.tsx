"use client";

import { useForm } from "react-hook-form";
import { useCreateUser, useUpdateUser } from "@/feature/user/query";
import { User } from "@/types/User";

interface Props {
  method: "update" | "create";
  data?: User;
}

const Form = (props: Props) => {
  const { mutate: create, isPending: createPending } = useCreateUser();
  const { mutate: update, isPending: updatePending } = useUpdateUser();
  const methods = useForm<User>({
    disabled: createPending || updatePending,
    defaultValues:
      props.method === "update"
        ? props.data
        : {
            name: "",
          },
  });

  const onSubmit = (data: User) => {
    return props.method === "create" ? create(data) : update(data);
  };

  return (
    <>
      <form
        className="bg-white w-fit p-4"
        onSubmit={methods.handleSubmit(onSubmit)}
      >
        <p className="text-black">
          {props.method === "create" ? "Create User" : "Update User"}
        </p>
        <div className="flex gap-2">
          <input
            {...methods.register("name")}
            className="bg-blue-100 text-red-500 placeholder:text-red-500 p-2"
            placeholder="Name"
          />
          <button
            type="submit"
            className="bg-blue-100 text-red-500 placeholder:text-red-500 p-2"
          >
            {props.method === "create" ? "Create" : "Update"}
          </button>

          {createPending || updatePending ? (
            <p className="text-black">Posting</p>
          ) : null}
        </div>
      </form>
    </>
  );
};

export default Form;
