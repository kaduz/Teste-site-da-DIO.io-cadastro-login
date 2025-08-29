import styled from "styled-components";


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
export const Wrapper = styled.div`
        max-width: 300px;
        border: 3px solid #2c2544;
  box-shadow: 7px 7px 12px 4px rgba(0, 0, 0, 0.5);
  border-radius: 12px;
  padding: 30px;
`


export const Column = styled.div`
    flex: 1;

`

export const Row = styled.div`
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
    margin-top: 20px;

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

export const TitleLogin = styled.p`
font-family: 'Open sans';
font-style: normal;
font-weight: 700;
font-size: 32px;
width: 320px;
margin-bottom: 20px;
line-height: 44px;

`

export const SubTitleLogin = styled.p`
font-family: 'Open sans';
font-style: normal;
font-weight: 700;
font-size: 18px;
margin-bottom: 35px;
line-height: 25px;

`


export const CadRow = styled.hr`
   border: 3;
   opacity: 0.2; 
`


export const EsqueciText = styled.p`
font-family: 'Open sans';
font-style: normal;
font-weight: 700;
font-size: 14px;
line-height: 19px;
color: #e5e844;

`

export const CriarText = styled.a`
font-family: 'Open sans';
font-style: normal;
font-weight: 700;
font-size: 14px;
line-height: 19px;
text-decoration: none;
color: #e23dd7;

`




