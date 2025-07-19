import { hc, type InferRequestType, type InferResponseType } from "hono/client";
import { queryOptions } from "@tanstack/react-query";

import { type ApiRoutes, type ErrorResponse } from "@/shared/types";

const client = hc<ApiRoutes>("/", {
  fetch: (input: RequestInfo | URL, init?: RequestInit) =>
    fetch(input, {
      ...init,
      credentials: "include",
    }),
}).api;

type SignupResType = InferResponseType<typeof client.auth.signup.$post>;
type SignupReqType = InferRequestType<typeof client.auth.signup.$post>;

export const postSignup = async ({ form }: SignupReqType) => {
  try {
    const res = await client.auth.signup.$post({ form });
    if (res.ok) {
      const data: SignupResType = await res.json();
      return data;
    }
    const data = (await res.json()) as unknown as ErrorResponse;
    return data;
  } catch (e) {
    return {
      success: false,
      error: String(e),
      isFormError: false,
    } as ErrorResponse;
  }
};

type LoginResType = InferResponseType<typeof client.auth.login.$post>;
type LoginReqType = InferRequestType<typeof client.auth.login.$post>;
export const postLogin = async (arg: LoginReqType) => {
  try {
    const res = await client.auth.login.$post(arg);
    if (res.ok) {
      const data: LoginResType = await res.json();
      return data;
    }

    const data = (await res.json()) as unknown as ErrorResponse;
    return data;
  } catch (e) {
    return {
      success: false,
      error: String(e),
      isFormError: false,
    } as ErrorResponse;
  }
};

export const getUser = async () => {
  const res = await client.auth.user.$get();
  if (res.ok) {
    const data = await res.json();
    return data.data.username;
  }
  return null;
};
export const userQueryOptions = () =>
  queryOptions({
    queryKey: ["user"],
    queryFn: getUser,
    staleTime: Infinity,
  });
