import axios from "axios";
import { useEffect, useState} from "react";
import {
    Button,
    Image,
    Text,
    View,
} from "react-native";
import { styles } from "./styles";

interface Iconselho {
    slip_id: number;
    advice: string[];
}

export const Home = () => {

    const [valueApi, setValueApi] = useState<Iconselho>({});

    const RequestAPI = async () => {
        await axios.get(`https://api.adviceslip.com/advice`).then((resp) => {
        setValueApi(resp.data)
    })
    };

    useEffect(() => {
        RequestAPI()
    }, [])


    return(
    <View style={styles.container}>
        <Text style={styles.nome}>{valueApi?.slip?.advice} </Text>
        {/* <Image source={{uri: valueApi[0]?.advice[0]}} style={{height:'50%',width: '50%'}}/> */}
        <Button title="Ver conselho" onPress={RequestAPI}/>
    </View>
    );
};
