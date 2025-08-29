import styled from "styled-components";
import { Link } from "react-router-dom";

export const Container = styled.div`
    width: 80%;
    max-width: 80%;
    margin: 0 auto;
    margin-top: 120px;


    display: flex;
    flex-direction: row;
    justify-content: space-between;
    align-items: center;

`

export const Title = styled.h2`
    font-family: 'Open Sans';
    font-style: normal;
    font-weight: 700;
    font-size: 32px;
    width: 320px;
    margin-bottom: 20px;
    line-height: 44px;
   
`

export const Wrapper = styled.div`
  width: 100%;
  max-width: 1120px;
  display: grid;
  grid-template-columns: 1fr 420px;
  gap: 32px;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
  }
`

export const Card = styled.div`
  border: 3px solid #2c2544;
  box-shadow: 7px 7px 12px 4px rgba(0, 0, 0, 0.5);
  border-radius: 12px;
  padding: 30px;
`;

export const TitleCad = styled.h2`
    width: 70%;
    margin: 0 0 6px;
    font-family: 'Open Sans';
    font-size: 24px;
    color: #fff;
    display: flex;
    flex-direction: row;
    justify-content: center;

`


export const Titlemsg = styled.p`
    width: 70%;
    margin: 0 12px 6px;
    font-family: 'Open Sans';
    font-size: 15px;
    color: #6e6b6bff;
    display: flex;
    justify-content: center;

`

export const CadRow = styled.hr`
   border: 3;
   opacity: 0.2; 
`

export const TermText = styled.p`
    width: 90%;
    margin: 17px 12px 6px;
    font-family: 'Open Sans';
    font-size: 18px;
    color: #fff;
    display: flex;
    flex-direction: row;
    justify-content: center;

`

export const InLineLink = styled.a`
  color: #29d38f;
  font-weight: 600;
  font-family: 'Open Sans';
  text-decoration: none;
  margin-left: 10px;
  flex-direction: row;


  &:hover { text-decoration: underline; }
  &:focus-visible { outline: 2px solid #821be2; outline-offset: 2px; }

`

export const LineLogin = styled.p`
  font-weight: 300;
    font-family: 'Open Sans';
  color: #c1b9b9ff;
  text-decoration: none;
  margin-left: 10px;
  flex-direction: row;

`


