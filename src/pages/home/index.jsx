import { Link } from 'react-router-dom';
import bannerImage from '../../assets/banner.png';
import { Button } from '../../components/Button';
import { Header } from '../../components/Header';
import { useNavigate } from "react-router-dom";

import {Container, TextContent, Title, TitleHighLight} from './styles';
const Home = () => {
    const navigate= useNavigate();
    return (<>
    <Header />
        <Container>
                <div>
                    <Title>
                        <TitleHighLight>
                            Implemente
                             <br />
                        </TitleHighLight>
                    O seu Futuro global agora!
                    </Title>
                    <TextContent>
                        Domine as tecnologias utilizadas pelas empresas mais inovadoras do mundo 
                        e encare seu novo desafio profissional, evoluindo em comunidade com os melhores experts!
                    </TextContent>
                    <Button type="button" title ="Começar agora" variant='secondary' onClick={() => navigate("/Cadastro")}  href="../cad"/>
                </div>
                <div>
                    <img src={bannerImage} alt="Imagem principal"/>
                </div>
        </Container>
    </>)
}

export {Home}