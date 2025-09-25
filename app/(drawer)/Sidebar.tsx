import { createDrawerNavigator, DrawerContentScrollView, DrawerItemList } from '@react-navigation/drawer';
import React from 'react';
import { View, StyleSheet, Alert } from 'react-native';
import { Avatar, Button, Text } from 'react-native-paper';
import { useAuth } from '@/context/AuthContext';
import HomeScreen from '../Screens/HomeScreen';

const Drawer = createDrawerNavigator();

const CustomDrawerContent = (props: any) => {
  const { user, logout, roles } = useAuth();

  const roleName = roles.find(r => r.id === user?.roleId)?.role ?? 'Unknown';

  const handleLogout = (): void => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Logout',
          onPress: logout,
          style: 'destructive',
        },
      ]
    );
  };
  

  return (
    <DrawerContentScrollView {...props}>
      <View style={styles.userInfoSection}>
        <Avatar.Text 
          label={user?.name?.charAt(0).toUpperCase() ?? "U"} 
          size={48} 
          style={styles.avatar}
        />
        <View style={{ marginLeft: 12 }}>
          <Text variant="titleMedium">{user?.name}</Text>
          <Text variant="bodySmall" style={{ color: 'gray' }}>
            {roleName}
          </Text>
        </View>
      </View>

      <DrawerItemList {...props} />

      {/* Push logout button to bottom */}
      <View style={styles.logoutSection}>
        <Button 
          mode="contained-tonal" 
          onPress={handleLogout}
          icon="logout"
          style={styles.logoutButton}
        >
          Logout
        </Button>
      </View>
    </DrawerContentScrollView>
  );
};

const SideDrawer = () => {
  return (
    <Drawer.Navigator
      screenOptions={{
        headerShown: true,
      }}
      drawerContent={(props) => <CustomDrawerContent {...props} />}
    >
      <Drawer.Screen
        name="Home"
        component={HomeScreen}
        options={{
          drawerLabel: "Home",
          title: "Home",
        }}
      />
    </Drawer.Navigator>
  );
};

const styles = StyleSheet.create({
  userInfoSection: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#ccc',
  },
  avatar: {
    backgroundColor: '#667eea',
  },
  logoutSection: {
    marginTop: 'auto',
    padding: 16,
  },
  logoutButton: {
    borderRadius: 8,
  },
});

export default SideDrawer;