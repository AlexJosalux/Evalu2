import React, { useEffect, useState } from 'react';
import { View } from 'react-native';
import { Button, Divider, Text, TextInput } from 'react-native-paper';
import { styles } from '../theme/appStyles';
import { useNavigation, useRoute } from '@react-navigation/native';
import { ref, remove, update } from 'firebase/database';
import { dbRealtime, auth } from '../config/firebaseConfig';

// Interfaz para comentario
export interface Comment {
  id: string;
  email: string;
  text: string;
}

export const DetailScreen: React.FC = () => {
  const route = useRoute();
  //@ts-ignore
  const { comment } = route.params as { comment: Comment };

  const [formEdit, setFormEdit] = useState<Comment>({
    id: '',
    email: '',
    text: ''
  });

  useEffect(() => {
    setFormEdit(comment);
  }, []);

  const navigation = useNavigation();

  // actualizar estado del formulario
  const handleInputChange = (key: keyof Comment, value: string) => {
    setFormEdit({ ...formEdit, [key]: value });
  };

  // actualizar comentario
  const handleUpdateComment = async () => {
    if (auth.currentUser?.email !== formEdit.email) {
      alert('No puedes editar este comentario');
      return;
    }
    const dbRef = ref(dbRealtime, 'comments/' + formEdit.id);
    await update(dbRef, {
      text: formEdit.text
    });
    navigation.goBack();
  };

  // eliminar comentario
  const handleDeleteComment = async () => {
    if (auth.currentUser?.email !== formEdit.email) {
      alert('No puedes eliminar este comentario');
      return;
    }
    const dbRef = ref(dbRealtime, 'comments/' + formEdit.id);
    await remove(dbRef);
    navigation.goBack();
  };

  return (
    <View style={styles.containerDetail}>
      <View>
        <Text variant="headlineSmall">Correo: {formEdit.email}</Text>
        <Divider bold />
      </View>
      <View style={{ gap: 20 }}>
        <Text style={styles.textMessage}>Comentario</Text>
        <TextInput
          value={formEdit.text}
          multiline
          style={styles.inputMessage}
          onChangeText={(value) => handleInputChange('text', value)}
        />
      </View>

      {auth.currentUser?.email === formEdit.email && (
        <>
          <Button mode="contained" icon="message-draw" onPress={handleUpdateComment}>
            Actualizar
          </Button>
          <Button mode="contained" icon="message-bulleted-off" onPress={handleDeleteComment}>
            Eliminar
          </Button>
        </>
      )}
    </View>
  );
};