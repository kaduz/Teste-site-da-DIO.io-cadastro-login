import { Link } from 'react-router-dom';

import bannerImage from '../../assets/banner.png';
import { Button } from '../../components/Button';
import { Header } from '../../components/Header';
import { UserInfo } from '../../components/UserInfo';
import { Card } from '../../components/Card';



import {Container, Column, Title, TitleHighLight} from './styles';
const Feed = () => {
    return (<>
    <Header autenticado={true}/>
        <Container>
            <Column flex={3}>
            <Title>Feed</Title>
                <Card/>
                <Card/>
                <Card/>
                <Card/>
                <Card/>
                <Card/>
                <Card/>
            </Column>
                <Column flex={1}>
                <TitleHighLight># RANKING 5 TOP DA SEMANA</TitleHighLight>
                    <UserInfo percentual={35} nome="Kadu" image="https://avatars.githubusercontent.com/u/63884341?s=400&u=4e80672c0a00000683b0397abdaf90aa0e383c42&v=4"/>
                    <UserInfo percentual={30} nome="Kadu" image="https://avatars.githubusercontent.com/u/63884341?s=400&u=4e80672c0a00000683b0397abdaf90aa0e383c42&v=4"/>
                    <UserInfo percentual={90} nome="Kadu" image="https://avatars.githubusercontent.com/u/63884341?s=400&u=4e80672c0a00000683b0397abdaf90aa0e383c42&v=4"/>
                    <UserInfo percentual={62} nome="Kadu" image="https://avatars.githubusercontent.com/u/63884341?s=400&u=4e80672c0a00000683b0397abdaf90aa0e383c42&v=4"/>
                    <UserInfo percentual={87} nome="Kadu" image="https://avatars.githubusercontent.com/u/63884341?s=400&u=4e80672c0a00000683b0397abdaf90aa0e383c42&v=4"/>
                </Column>
        </Container>
    </>)
}

export {Feed}