import { useNavigate } from 'react-router-dom';
import { MdEmail, MdLock } from 'react-icons/md';
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

import { api } from '../../services/api';
import { Button } from '../../components/Button';
import { Header } from '../../components/Header';
import { Input } from '../../components/Input';


import {Container, Column, CriarText, CadRow, EsqueciText, Row, SubTitleLogin, Title, TitleLogin, Wrapper} from './styles';


const schema = yup.object({
    email: yup.string().email('email não e valido').required('Campo obrigtório'),
    password: yup.string().min(5, 'Minimo de 5 caracteres').required('Campo obrigatório'),
  }).required()



const Login = () => {
    const navigate = useNavigate();

    const { control, handleSubmit, formState: {errors} } = useForm({
        resolver:yupResolver(schema),
        mode:'onChange',

    });

    const onSubmit = async formData => {
        try{
            const { data } = await api.get(`users?email=${formData.email}&senha=${formData.password}`);
            if(data.length === 1){
                navigate('/feed');
            }else{
                alert('email ou senha invalido')
            }

        }catch{
            alert('Houve um erro, tente novamente!')
        }

    };


const handleClickSignIn = () => {
        navigate('/feed')
}

    return (<>
    <Header />
        <Container>
                <Column>
                    <Title>
                      A plataforma para você aprender com experts, dominar as principais tecnologias e entrar mais 
                        rapido ans empresas mais desejadas.
                    </Title>
                </Column>
                <Column>
                    <Wrapper> 
                        <TitleLogin> Faça seu cadastro</TitleLogin>
                        <SubTitleLogin> Faça seu login e make the change._</SubTitleLogin>
                        <form onSubmit={handleSubmit(onSubmit)}>
                            <Input name="email"  errorMessage={errors?.email?.message} control={control} placeholder="E-mail" type="email" leftIcon={<MdEmail color="#821be2ff"/>}/>
                            <CadRow/>
                            <Input name="password"   errorMessage={errors?.password?.message}  control={control} placeholder="senha" type="password" leftIcon={<MdLock color="#821be2ff"/>}/>
                            <CadRow/>
                            <br/><br/>
                            <Button title="Entrar" variant="secondary"  type="submit" />
                        </form>
                        <Row>
                            <EsqueciText>Esqueci minha senha</EsqueciText>
                            <CriarText href="/Cadastro">Criar Conta</CriarText>
                        </Row>
                    </Wrapper>
                </Column>
        </Container>
    </>)
}

export {Login}