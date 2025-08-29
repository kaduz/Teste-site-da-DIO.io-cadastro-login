import React from "react";
import { useNavigate } from "react-router-dom";
import { MdEmail, MdLock } from "react-icons/md";
import { RiAccountCircleFill } from "react-icons/ri";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

// import { api } from '../../services/api';
import bannerImage from '../../assets/banner.png';
import { Button } from "../../components/Button";
import { Header } from "../../components/Header";
import  Input  from "../../components/Input";


import {
  Container, 
  Title, 
  Wrapper,
  TitleCad, 
  Card, 
  Titlemsg, 
  CadRow, 
  TermText,
  InLineLink,
  LineLogin,

  } from './styles';

const schema = yup.object({
email: yup.string().email("E-mail inválido").required("Campo obrigatório"),
nome: yup.string().min(3, "Minimo de 3 caracteres").required("Campo Obrigatorio"),
password: yup.string().min(3, "Minimo de 6 caracteres").required("Campo Obrigatorio"),

}).required();

const Cad =() => {

  const navigate = useNavigate();
  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting, isValid },
    reset,
  } = useForm({
    resolver: yupResolver(schema),
    mode: "onChange",
    defaultValues: { email: "", nome: "", password: "" },
  });

  const onSubmit = async ({ email, nome, password }) => {
    try {
      // exemplo com json-server:
      // await api.post('/users', { email: email.trim(), name: nome.trim(), senha: String(password).trim() });
      // navigate('/login');
      console.log({ email, nome, password }); // por enquanto só loga
      reset();
      navigate("/login");

    } catch (e) {
      console.error(e);
      alert("Erro ao criar conta. Tente novamente.");
    }

  };

  return (<>
    <Header/>
    <Container>
      <Wrapper>
        <Title>
           A plataforma para você<br/>
          aprender com experts,<br/>
          dominar as principais<br/>
          tecnologias e entrar<br/>
          mais rápido nas<br/>
          empresas mais<br/>
          desejadas.
        </Title>
        <div>

          <Card>
            <form onSubmit={handleSubmit(onsubmit)}>
              <TitleCad>Comece agora grátis</TitleCad>
              <Titlemsg>Crie sua conta e make the change._</Titlemsg>
              <br/>
                <Input type="text" name="nome" placeholder='Nome Completo' control={control} leftIcon={<RiAccountCircleFill color="#821be299" size={25}/>}  errorMessage={errors?.nome?.message}/>
                <CadRow/>
                 <Input type="email" name="email" placeholder='E-mail' control={control} leftIcon={<MdEmail color="#821be299" size={25}/>}  errorMessage={errors?.email?.message}/>
                <CadRow/>
                  <Input type="password" name="password" placeholder='Senha' control={control} leftIcon={<MdLock color="#821be299" size={25}/>}  errorMessage={errors?.password?.message}/>
                  <CadRow/>
                  <Input type="password" name="password" placeholder='Confirmar Senha' control={control} leftIcon={<MdLock color="#821be299" size={25}/>}  errorMessage={errors?.password?.message}/>
                <CadRow/>
              <br/><br/>
             <Button title="Entrar" variant="secondary"  type="submit"> Criar Conta</Button>
           </form>
          </Card>
          <div>
            <TermText>
            Ao clicar em "criar minha conta"
            declaro que aceito as politicas de privacidade e os <br/>
             Termos de Uso da DIO.  <input type="checkbox" id="check" name="termos" value="sim"/>
           </TermText>
            <LineLogin>JÁ TENHO CONTA.<InLineLink href="/Login"> Fazer Login</InLineLink></LineLogin>
          </div>
        </div>
          <div>
            <img src={bannerImage} alt="Imagem principal"/>
          </div>
      </Wrapper>
    </Container>
  </>)
}
export {Cad}