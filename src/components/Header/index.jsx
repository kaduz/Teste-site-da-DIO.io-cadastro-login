import React from 'react'
import logo from '../../assets/logo-dio.png';
import {Button} from '../Button';
import { 
    Container,
    Row,
    //Column,
    Wrapper,
    BuscarInputContainer,
    Menu,
    MenuRight,
    //UserPicture,
    Input,
    UserPicture,
    HeaderBar,

} from './styles';

const  Header = ({autenticado}) => {
  return (
    <HeaderBar>
      <Wrapper>
        <Container>
          <Row>
            <MenuRight href="/"><img href="/" src={logo} width={'90px'} alt="Logo da Dio" title="DIO.io" /></MenuRight>
              {autenticado ? (
                <>
              <BuscarInputContainer>
                  <Input placeholder='Buscar...'/>
              </BuscarInputContainer>
              <Menu>Live Code</Menu>
              <Menu>GLOBAL</Menu>
              </>
              ) : null}

          </Row>
          <Row>
            {autenticado ? ( 
            <UserPicture src="https://avatars.githubusercontent.com/u/63884341?s=400&u=4e80672c0a00000683b0397abdaf90aa0e383c42&v=4"/>
            ) : (
            <>
              <Button title="Entrar" />
              <Button title="Cadastrar" />
              </>
            )}

          </Row>
        </Container>
      </Wrapper>
    </HeaderBar>
  )
}

export {Header}