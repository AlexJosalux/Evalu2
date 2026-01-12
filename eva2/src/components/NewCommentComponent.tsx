import React, { useState } from 'react';
import { Button, Divider, IconButton, Modal, Portal, Text, TextInput } from 'react-native-paper';
import { styles } from '../theme/appStyles';
import { Alert, View } from 'react-native';
import { push, ref, set } from 'firebase/database';
import { dbRealtime } from '../config/firebaseConfig';
import { auth } from '../config/firebaseConfig'; 

// Props del modal
interface Props {
  visible: boolean;
  hideModal: () => void;
}

// Interfaz para el formulario de comentario
interface FormComment {
  email: string;
  text: string;
}

export const NewCommentComponent = ({ visible, hideModal }: Props) => {
  const [formComment, setFormComment] = useState<FormComment>({
    email: auth.currentUser?.email ?? "", // se autocompleta con el usuario autenticado
    text: ""
  });

  // actualizar el estado del formulario
  const handleInputChange = (key: keyof FormComment, value: string) => {
    setFormComment({ ...formComment, [key]: value });
  };

  // guardar comentario en Firebase
  const handleSaveComment = async () => {
    if (formComment.text === "") {
      Alert.alert("Error", "El comentario no puede estar vacío");
      return;
    }

    const dbRef = ref(dbRealtime, "comments");
    const newCommentRef = push(dbRef);

    try {
      await set(newCommentRef, formComment);
      // limpiar el formulario
      setFormComment({
        email: auth.currentUser?.email ?? "",
        text: ""
      });
    } catch (error) {
      console.log(error);
    }

    hideModal(); // cerrar modal
  };

  return (
    <Portal>
      <Modal visible={visible} onDismiss={hideModal} contentContainerStyle={styles.modal}>
        <View style={styles.headerModal}>
          <Text variant="headlineMedium">Nuevo Comentario</Text>
          <View style={styles.icon}>
            <IconButton icon="close-circle" size={25} onPress={hideModal} />
          </View>
        </View>
        <Divider bold />
        <TextInput
          label="Correo"
          mode="outlined"
          value={formComment.email}
          disabled // el correo se autocompleta, no editable
        />
        <TextInput
          placeholder="Escribe tu comentario"
          mode="outlined"
          value={formComment.text}
          onChangeText={(value) => handleInputChange("text", value)}
          multiline
          numberOfLines={5}
          style={styles.inputMessage}
        />
        <Button mode="contained" onPress={handleSaveComment}>
          Publicar
        </Button>
      </Modal>
    </Portal>
  );
};