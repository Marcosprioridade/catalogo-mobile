import React, { useEffect, useState } from 'react';
import { View, Text, Image, StyleSheet, ActivityIndicator } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import api from '../../services/api';

export default function DetalhesProduto() {
  const { id } = useLocalSearchParams();
  const [produto, setProduto] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProduto = async () => {
      try {
        const response = await api.get(`/products/${id}`);
        setProduto(response.data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchProduto();
  }, [id]);

  if (loading) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  if (!produto) {
    return (
      <View style={styles.container}>
        <Text>Produto não encontrado.</Text>
      </View>
    );
  }

  const precoComDesconto = (produto.price - (produto.price * produto.discountPercentage / 100)).toFixed(2);

  return (
    <View style={styles.container}>
      <Image source={{ uri: produto.thumbnail }} style={styles.image} />
      <Text style={styles.name}>{produto.title}</Text>
      <Text style={styles.description}>{produto.description}</Text>
      <View style={{ flexDirection: 'row', alignItems: 'center', marginVertical: 10 }}>
        <Text style={styles.price}>R$ {precoComDesconto}</Text>
        <Text style={styles.oldPrice}>R$ {produto.price}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  loading: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  container: { flex: 1, padding: 20 },
  image: { width: '100%', height: 300, resizeMode: 'contain', marginBottom: 20 },
  name: { fontSize: 22, fontWeight: 'bold', marginBottom: 10, color: '#1e6091' },
  description: { fontSize: 16, marginBottom: 10, color: '#555' },
  price: { fontSize: 18, color: 'green', fontWeight: 'bold' },
  oldPrice: { fontSize: 16, color: '#888', textDecorationLine: 'line-through', marginLeft: 8 },
});