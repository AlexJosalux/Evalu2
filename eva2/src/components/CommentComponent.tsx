import React from 'react';
import { View } from 'react-native';
import { IconButton, Text } from 'react-native-paper';
import { styles } from '../theme/appStyles';
import { CommonActions, useNavigation } from '@react-navigation/native';

// Definir la interfaz para los props del componente Comment
export interface Comment {
  id: string;
  email: string;
  text: string;
}

interface Props {
  comment: Comment;
}

export const CommentComponent: React.FC<Props> = ({ comment }) => {
  const navigation = useNavigation();

  return (
    <View style={styles.containerMessage}>
      <View>
        <Text variant="labelLarge">Email: {comment.email}</Text>
        <Text variant="bodyMedium">Comentario: {comment.text}</Text>
      </View>
      <View style={styles.icon}>
        <IconButton
          icon="message-text-fast"
          size={30}
          onPress={() =>
            navigation.dispatch(
              CommonActions.navigate({
                name: 'Detail',
                params: { comment },
              })
            )
          }
        />
      </View>
    </View>
  );
};