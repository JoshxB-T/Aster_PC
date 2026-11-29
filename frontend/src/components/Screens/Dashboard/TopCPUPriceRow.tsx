import {
    View,
    Text,
    StyleSheet,
} from 'react-native';

export default function TopCPUPriceRow({ }) {
    return (
        <View>
            <Text style={styles.title}>Top 10 CPU Price</Text>
        

        </View>
    );
}

const styles = StyleSheet.create({
    title: {
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: 8,
    },
});