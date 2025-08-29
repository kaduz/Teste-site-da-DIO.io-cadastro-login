import React from 'react'
import {FiThumbsUp} from 'react-icons/fi';
import logo from '../../assets/Pranta.jpg';
//import {Button} from '../Button';
import { 
    CardContainer,
    ImageBackgorund,
    Content,
    UserInfo,
    UserPicture,
    PostInfo,
    HasInfo,
    
} from './styles';

const  Card = () => {
  return (
      <CardContainer>
            <ImageBackgorund src={logo} alt="Logo"/>
            <Content>
                <UserInfo>
                    <UserPicture src="https://avatars.githubusercontent.com/u/63884341?s=400&u=4e80672c0a00000683b0397abdaf90aa0e383c42&v=4" />
                    <div>
                        <h4>Macaco Albino</h4>
                        <p>Há muitos minutos</p>
                    </div>
                </UserInfo>
                <PostInfo>
                    <h4>Projeto Curso do Curso </h4>
                    <p>Projeto feito no bootcamp...<strong>Saiba Mais!</strong></p>
                </PostInfo>
                <HasInfo>
                    <h4>#HTML #CSS #JavaScript #phython #PHP</h4>
                    <p>
                        <FiThumbsUp/> 25
                    </p>
                </HasInfo>
            </Content>
      </CardContainer>
  )
}

export {Card}