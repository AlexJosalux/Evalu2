import React, { useEffect, useState } from 'react';
import { Alert, View } from 'react-native';
import { Avatar, Button, Divider, FAB, IconButton, Modal, Portal, Text, TextInput } from 'react-native-paper';
import { styles } from '../theme/appStyles';
import { signOut, updateProfile } from 'firebase/auth';
import { auth, dbRealtime } from '../config/firebaseConfig';
import { FlatList } from 'react-native-gesture-handler';
import { CommentComponent } from '../components/CommentComponent';
import { NewCommentComponent } from '../components/NewCommentComponent';
import { onValue, ref } from 'firebase/database';
import { CommonActions, useNavigation } from '@react-navigation/native';

// interfaz para la información del usuario autenticado
interface User {
  name: string;
  photo: string;
}

// interfaz para los datos de los comentarios
export interface Comment {
  id: string;
  email: string;
  text: string;
}

export const HomeScreen = () => {
  const [user, setUser] = useState<User>({ name: '', photo: '' });
  const [userAuth, setUserAuth] = useState<any>(null);

  // estado para modal de perfil
  const [showModal, setShowModal] = useState<boolean>(false);

  // estado para comentarios
  const [comments, setComments] = useState<Comment[]>([]);

  // estado para modal de nuevo comentario
  const [showModalComment, setShowModalComment] = useState<boolean>(false);

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((currentUser: { displayName: any; photoURL: any; }) => {
      if (currentUser) {
        setUserAuth(currentUser);
        setUser({
          name: currentUser.displayName ?? '',
          photo: currentUser.photoURL ?? '',
        });
      }
    });
    getAllComments();
    return unsubscribe;
  }, []);

  const navigation = useNavigation();

  // actualizar estado del usuario
  const handleInputChange = (key: string, value: string) => {
    setUser({ ...user, [key]: value });
  };

  // actualizar perfil
  const handleUpdateUser = async () => {
    await updateProfile(userAuth!, {
      displayName: user.name,
      photoURL: userAuth?.photoURL ?? '',
    });
    setShowModal(false);
    Alert.alert('Perfil', 'Perfil actualizado correctamente');
  };

  // obtener comentarios
  const getAllComments = () => {
    const dbRef = ref(dbRealtime, 'comments');
    onValue(dbRef, (snapshot) => {
      const data = snapshot.val();
      if (!data) {
        setComments([]);
        return;
      }
      const listComments: Comment[] = Object.keys(data).map((key) => ({
        id: key,
        ...data[key],
      }));
      setComments(listComments);
    });
  };

  // cerrar sesión
  const handleSignOut = async () => {
    await signOut(auth);
    navigation.dispatch(CommonActions.reset({ index: 0, routes: [{ name: 'Login' }] }));
    setShowModal(false);
  };

  return (
    <>
      <View style={styles.containerHome}>
        <View style={styles.headerHome}>
          {userAuth?.photoURL ? (
            <Avatar.Image size={60} source={{ uri: userAuth.photoURL }} />
          ) : (
            <Avatar.Text size={60} label="AR" />
          )}
          <View>
            <Text variant="bodySmall">Bienvenido</Text>
            <Text variant="labelLarge">{userAuth?.displayName}</Text>
          </View>
          <View style={styles.icon}>
            <IconButton icon="account-cog" size={30} mode="contained" onPress={() => setShowModal(true)} />
          </View>
        </View>

        <View>
          <FlatList
            data={comments}
            renderItem={({ item }) => <CommentComponent comment={item} />}
            keyExtractor={(item) => item.id}
          />
        </View>

        <Portal>
          <Modal visible={showModal} onDismiss={() => setShowModal(false)} contentContainerStyle={styles.modal}>
            <View style={styles.headerModal}>
              <Text variant="headlineMedium">Mi Perfil</Text>
              <View style={styles.icon}>
                <IconButton icon="close-circle" size={25} onPress={() => setShowModal(false)} />
              </View>
            </View>
            <Divider bold />

            <TextInput
              mode="outlined"
              label="Nombre"
              value={user.name}
              onChangeText={(value) => handleInputChange('name', value)}
            />
            <TextInput mode="outlined" label="Correo Electrónico" value={userAuth?.email!} disabled />
            <Button mode="contained" onPress={handleUpdateUser}>
              Actualizar
            </Button>
            <View style={styles.iconSingOut}>
              <IconButton icon="logout" mode="contained" size={30} onPress={handleSignOut} />
            </View>
          </Modal>
        </Portal>
      </View>

      <FAB icon="plus" style={styles.fab} onPress={() => setShowModalComment(true)} />
      <NewCommentComponent visible={showModalComment} hideModal={() => setShowModalComment(false)} />
    </>
  );
};