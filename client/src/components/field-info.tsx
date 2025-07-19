import type { AnyFieldApi } from "@tanstack/react-form";

export default function FieldInfo({ field }: { field: AnyFieldApi }) {
  return (
    <>
      {field.state.meta.isTouched && !field.state.meta.isValid ? (
        <p className="text-[0.8rem] font-medium text-destructive">
          {field.state.meta.errors[0]["message"]}

          {field.state.meta.errors.forEach(e=> console.log(e))}
        </p>
      ) : null}
      {field.state.meta.isValidating ? "Validating..." : null}
    </>
  );
}
