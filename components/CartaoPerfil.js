// Feito por Luiza de Assis Marinho
import {View, Text, StyleSheet, Alert, TouchableOpacity} from 'react-native';

const CartaoPerfil = ({nome, profissao, cidade, email}) => {
    const enviarEmail = () => { 
        Alert.alert(
        'E-mail enviado para: ' + {email},
        );
    }
    return(
        <View style = {styles.container}>
            <Text style = {styles.container}>{nome}</Text>
            <Text style = {styles.info}>{profissao}</Text>
            <Text style = {styles.info}>{cidade}</Text>
            <Text style = {styles.info}>{email}</Text>

            <TouchableOpacity
                onPress = {enviarEmail}
            >
                <Text>Entrar em ContatoL</Text>
            </TouchableOpacity>
        </View>
    )
}

const styles = StyleSheet.create({
    container:{
        flex: 1,
        backGroundColor: '#cfcfcfff',
        borderRadius: 20,
    },
    title:{
        fontSize: 16,
        fontWeight: 'bold'
    },
    info:{
        fontSize: 13,
        color: '#929292'
    }
})