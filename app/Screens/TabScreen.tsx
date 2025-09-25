import * as React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text, BottomNavigation} from 'react-native-paper';
import MDMReviewer from './MDMReviewer';
import FinanceScreen from './FinanceScreen';

const UsersRoute = () => (
  <View style={styles.scene}>
    <Text>Users Content</Text>
  </View>
);

const TechnicalRoute = () => (
  <View style={styles.scene}>
    <Text>Technical/Quality Content</Text>
  </View>
);

export default function App() {
  const [index, setIndex] = React.useState(0);

  const [routes] = React.useState([
    { key: 'users', title: 'Users', icon: 'account' },
    { key: 'technical', title: 'Technical', icon: 'tools' },
    { key: 'mdm', title: 'MDM Reviewer', icon: 'clipboard-check' },
    { key: 'finance', title: 'Finance', icon: 'cash' },
  ]);

  const renderScene = BottomNavigation.SceneMap({
    users: UsersRoute,
    technical: TechnicalRoute,
    mdm: MDMReviewer,
    finance: FinanceScreen,
  });

  return (
      <BottomNavigation
        navigationState={{ index, routes }}
        onIndexChange={setIndex}
        renderScene={renderScene}
        shifting={false} 
        sceneAnimationEnabled={false}
      />
  );
}

const styles = StyleSheet.create({
  scene: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
