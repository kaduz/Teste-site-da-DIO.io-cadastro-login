import styled from "styled-components";


export const Container = styled.div`
        width: 100%;
        max-width: 80vw;
        height: 64px;
        margin: 0;
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 0 16px;


`

export const Row = styled.div`
    display: flex;
    flex-direction: row;
    align-items: center;

`


export const Wrapper = styled.div`
        background-color: #151515;
        width: 100%;
        height: 47px;
        display: flex;
        justify-content: center;
        align-items: center;


`

export const BuscarInputContainer = styled.div`
        width: 175px;
        height: 30px;
        background: #2d2d37;
        border-radius: 8px;
        padding: 2px 8px;
        margin: 0 12px;
        display: flex;
        align-items: center;

`

export const Menu = styled.a`
        font-family: 'Open Sans';
        font-style: normal;
        font-size: 12px;
        line-height: 25px;
        color: #fff;
        margin-right: 12px;
        text-decoration: none;

`

export const MenuRight = styled.a`
        font-family: 'Open Sans';
        font-style: normal;
        font-size: 20px;
        line-height: 25px;
        color: #fff;
        margin-right: 12px;
        text-decoration: none;

`
export const HeaderBar = styled.div`
        position: sticky;
       top: 0;
        z-index: 1000;
        background: #0f0c1e;
        border-bottom: 1px solid #2c2544;
        backdrop-filter: saturate(180%) blur(8px);
`

export const UserPicture = styled.img`
        width: 32px;
        height: 32px;
        border-radius: 22px;
        border: 2px solid #fff;

`

export const Input = styled.input`
        background: transparent;
        flex: 1;
        border: 0;
        color: #fff;
        outline: none;

`

