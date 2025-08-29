// components/Input/index.jsx
import React from "react";
import { Controller} from "react-hook-form";
import { ErrorText, IconContainer, InputContainer, InputText } from "./styles";

export function Input({ leftIcon, name, control, errorMessage, defaultValue = "", ...rest }) {
  // tenta pegar do context se não vier por props
if (!name) { console.error("Input precisa do prop 'name'."); return null; }
  if (!control) { console.error("Input precisa do prop 'control' vindo do useForm()."); return null; }

  const hasError = Boolean(errorMessage);
  return (
    <>
      <InputContainer  $error={hasError}>
        {leftIcon ? <IconContainer>{leftIcon}</IconContainer> : null}
        <Controller
          name={name}
          control={control}
          defaultValue={defaultValue}
          render={({ field }) => <InputText {...field} {...rest} />}
        />
      </InputContainer>
      {errorMessage ? <ErrorText>{errorMessage}</ErrorText> : null}
    </>
  );
}
export default Input;