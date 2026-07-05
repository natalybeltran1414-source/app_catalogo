import React, { useState } from 'react';
import {
  SafeAreaView,
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  FlatList,
  Image,
  Alert,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';



export default function App() {
  const [nombre, setNombre] = useState('');
  const [precio, setPrecio] = useState('');
  const [imagen, setImagen] = useState('');

  const [productos, setProductos] = useState([
    {
      id: '1',
      nombre: 'Laptop HP',
      precio: '850',
      imagen:
        'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800',
    },
    {
      id: '2',
      nombre: 'Samsung Galaxy',
      precio: '650',
      imagen:
        'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800',
    },
  ]);

  const agregarProducto = () => {
    if (!nombre || !precio || !imagen) {
      Alert.alert('Error', 'Complete todos los campos');
      return;
    }

    const nuevoProducto = {
      id: Date.now().toString(),
      nombre,
      precio,
      imagen,
    };

    setProductos([nuevoProducto, ...productos]);

    setNombre('');
    setPrecio('');
    setImagen('');
  };

  const renderProducto = ({ item }) => (
    <View style={styles.card}>
      <Image
        source={{ uri: item.imagen }}
        style={styles.imagen}
      />

      <View style={styles.info}>
        <Text style={styles.nombre}>{item.nombre}</Text>
        <Text style={styles.precio}>${item.precio}</Text>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="auto" />

      <Text style={styles.titulo}>
        Catálogo de Productos
      </Text>

      <View style={styles.formulario}>
        <TextInput
          style={styles.input}
          placeholder="Nombre del producto"
          value={nombre}
          onChangeText={setNombre}
        />

        <TextInput
          style={styles.input}
          placeholder="Precio"
          keyboardType="numeric"
          value={precio}
          onChangeText={setPrecio}
        />

        <TextInput
          style={styles.input}
          placeholder="URL de la imagen"
          value={imagen}
          onChangeText={setImagen}
        />

        <TouchableOpacity
          style={styles.boton}
          onPress={agregarProducto}
        >
          <Text style={styles.textoBoton}>
            Agregar Producto
          </Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={productos}
        keyExtractor={(item) => item.id}
        renderItem={renderProducto}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F4F6',
    paddingTop: 40,
    paddingHorizontal: 15,
  },

  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
  },

  formulario: {
    backgroundColor: '#FFFFFF',
    padding: 15,
    borderRadius: 10,
    marginBottom: 20,
    elevation: 4,
  },

  input: {
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 8,
    padding: 12,
    marginBottom: 10,
    backgroundColor: '#FFF',
  },

  boton: {
    backgroundColor: '#2563EB',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
  },

  textoBoton: {
    color: '#FFF',
    fontWeight: 'bold',
    fontSize: 16,
  },

  card: {
    backgroundColor: '#FFF',
    borderRadius: 12,
    marginBottom: 15,
    overflow: 'hidden',
    elevation: 3,
  },

  imagen: {
    width: '100%',
    height: 180,
  },

  info: {
    padding: 15,
  },

  nombre: {
    fontSize: 18,
    fontWeight: 'bold',
  },

  precio: {
    marginTop: 5,
    fontSize: 18,
    color: 'green',
    fontWeight: 'bold',
  },
});
