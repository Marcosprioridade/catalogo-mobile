import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, Image, TouchableOpacity, StyleSheet, ActivityIndicator } from 'react-native';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import { useRouter } from 'expo-router';
import api from '../services/api';

const Tab = createMaterialTopTabNavigator();

function Lista({ categoria }: { categoria: string }) {
  const [produtos, setProdutos] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const fetchProdutos = async () => {
      try {
        const response = await api.get(`/products/category/${categoria}`);
        setProdutos(response.data.products);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchProdutos();
  }, [categoria]);

  if (loading) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <FlatList
      data={produtos}
      keyExtractor={(item) => item.id.toString()}
      renderItem={({ item }) => (
        <TouchableOpacity
          style={styles.card}
          onPress={() => router.push(`/detalhes/${item.id}`)}
        >
          <Image source={{ uri: item.thumbnail }} style={styles.image} />
          <Text style={styles.name}>{item.title}</Text>
          <Text style={styles.price}>R$ {item.price}</Text>
        </TouchableOpacity>
      )}
    />
  );
}

function MasculinoTabs() {
  return (
    <Tab.Navigator screenOptions={{ tabBarScrollEnabled: true }}>
      <Tab.Screen name="Camisas" children={() => <Lista categoria="mens-shirts" />} />
      <Tab.Screen name="Sapatos" children={() => <Lista categoria="mens-shoes" />} />
      <Tab.Screen name="Relógios" children={() => <Lista categoria="mens-watches" />} />
    </Tab.Navigator>
  );
}

function FemininoTabs() {
  return (
    <Tab.Navigator screenOptions={{ tabBarScrollEnabled: true }}>
      <Tab.Screen name="Bolsas" children={() => <Lista categoria="womens-bags" />} />
      <Tab.Screen name="Vestidos" children={() => <Lista categoria="womens-dresses" />} />
      <Tab.Screen name="Joias" children={() => <Lista categoria="womens-jewellery" />} />
      <Tab.Screen name="Sapatos" children={() => <Lista categoria="womens-shoes" />} />
      <Tab.Screen name="Relógios" children={() => <Lista categoria="womens-watches" />} />
    </Tab.Navigator>
  );
}

export default function ProdutosScreen() {
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarLabelStyle: { 
          fontSize: 16, 
          fontWeight: 'bold', 
          textTransform: 'uppercase', // deixa em maiúsculo
          color: '#1e6091' // azul destacado
        },
        tabBarIndicatorStyle: { backgroundColor: '#1e6091' },
      }}
    >
      <Tab.Screen name="Masculino" component={MasculinoTabs} />
      <Tab.Screen name="Feminino" component={FemininoTabs} />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  loading: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  card: { padding: 10, borderBottomWidth: 1, borderColor: '#ccc' },
  image: { width: '100%', height: 150, resizeMode: 'cover', borderRadius: 8 },
  name: { fontSize: 16, fontWeight: 'bold', marginTop: 5 },
  price: { fontSize: 14, color: 'green', marginTop: 2 },
});