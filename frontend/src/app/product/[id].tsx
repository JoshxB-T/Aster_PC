import { useEffect, useState } from 'react';
import {
    ActivityIndicator,
    Text,
    View,
} from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Stack, useLocalSearchParams } from 'expo-router';

import { getProduct } from '../../../api/productService';
import type { ProductDetails } from '../../../api/types';
import ProductDetailsView from '../../components/Screens/Inventory/ProductDetails';

export default function ProductDetailsScreen() {
    const { id } = useLocalSearchParams<{ id: string }>();

    const [product, setProduct] = useState<ProductDetails | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        async function loadProduct() {
            try {
                setLoading(true);
                setError(null);

                const response = await getProduct(id);

                setProduct(response);
            } catch (err) {
                console.error("Failed to load product:", err);
                setError("Unable to load product.");
            } finally {
                setLoading(false);
            }
        }

        if (id) {
            loadProduct();
        }
    }, [id]);

    return (
        <>
            <Stack.Screen
                options={{
                    title: 'Component Details',
                    headerTransparent: false,
                    headerBlurEffect: undefined,
                    headerStyle: {
                        backgroundColor: '#FFFFFFF'
                    },
                    headerTintColor: '#000000'
                }}
            />

            <SafeAreaProvider style={{ flex: 1, }}>
                {loading ? (
                    <View>
                        <ActivityIndicator />
                        <Text>Loading product...</Text>
                    </View>
                ) : error || !product ? (
                    <View>
                        <Text>{error ?? "Product not found."}</Text>
                    </View>
                ) : (
                    <View style={{ flex: 1, }}>
                        <ProductDetailsView product={product}/>
                    </View>
                )}
            </SafeAreaProvider>
        </>
    );
}
