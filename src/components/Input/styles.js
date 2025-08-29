import styled from 'styled-components';


export const InputContainer = styled.label`
  width: 95%;
  height: 48px;
  padding: 0 12px;
  display: flex;
  align-items: center;
  gap: 10px;
                   /* fundo do campo */
  border: 1px none ${p => (p.$error ? "#ff4d6d" : "#2c2544")};
  border-radius: 10px;

  transition: border-color .15s ease, box-shadow .15s ease, background .15s ease;

  &:focus-within {
    border-color: #821be2;                /* roxo do Figma */
    box-shadow: none;
    background: #2e2547;                  /* leve realce no foco */
  }

  &:disabled,
  &[aria-disabled="true"] {
    opacity: .6;
    cursor: not-allowed;
  }
`


export const IconContainer = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 20px;
  height: 20px;
  color: #9b62cfff; 

`

export const InputText = styled.input`
    background-color: transparent;
    color: #ffff;
    border: 0;
    height: 30px;
    outline: none;

  &:focus{
    outline: none;
    box-shadow: none;
  }

    &::placeholder{
        font-size:20px;
        opacity: 1;
        padding: 5px;

    }
`

export const ErrorText = styled.p`
    color: #ff0000;
    font-size: 15px;
    margin: 5px 0;
`


