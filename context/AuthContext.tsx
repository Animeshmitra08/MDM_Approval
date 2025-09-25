// AuthContext.tsx (in your root directory)
import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export interface MaterialData {
  id: string;
  matCode: string;
  refCode: string;
  plant: string;
  plantId: string;
  department: string;
  departmentId: string;
  storageLocation: string;
  industrySector: string;
  materialType: string;
  materialGroup: string;
  materialSubgroup: string;
  uom: string;
  oldMaterialNumber: string;
  externalMaterialGroup: string;
  internalMaterialGroup: string;
  purchaseGroup: string;
  grProcessingTime: string;
  mrpType: string;
  plannedDeliveryTime: string;
  schedulingMarginKey: string;
  safetyStock: string;
  minimumSafetyStock: string;
  maximumSafetyStock: string;
  reOrderPoint: string;
  procurementType: string;
  availabilityCheck: string;
  profitCenter: string;
  periodIndicatorShelfLife: string;
  minimumShelfLife: string;
  totalShelfLife: string;
  attachImage: string;
  make: string;
  model: string;
  partNumber: string;
  longText: string;
  materialShortDescription: string;
  materialLongDescription: string;
  inspectionSetup: string;
  inspectionType: string;
  inspectionTypeStatus: string;
  qmControlKey: string;
  certificateType: string;
  purchasingKeyValue: string;
  storageBin: string;
  physicalInvIndCycleCount: string;
  ccIndicatorFixed: string;
  valuationClass: string;
  valuationCategory: string;
  valuationType: string;
  priceControl: string;
  price: string;
  mdmReview: string;
  changeRequestTo: number;
  mdmRemark: string;
  userStatus: number;
  reqType: string;
  reason: string;
  reqMode: string;
  technicalStatus: number;
  mdmApproverStatus: number;
  financeStatus: number;
  mdmTeamStatus: number;
  enteredBy: string;
  enteredOn: string;
  updatedBy: string;
  updatedOn: string;
  isdeleted: number;
  materialNumberGenerated: number;
  approveStatus: number;
  approvalLevel: number;
  approveBy: string;
  approveDate: string;
  approveRemark: string;
  createdBy: string;
  approveByom: string;
  omapprovedDate: string;
  omapproveRemark: string;
  rejectedBy: string;
  rejectedDate: string;
  rejectedRemark: string;
  omApprovername: string;
  rejectedByname: string;
  technicalBy: string;
  financeBy: string;
  mdmApprBy: string;
  mdmBy: string;
  techUpdated: string;
  finUpdated: string;
  mdmApprUpdated: string;
  mdmUpdated: string;
  sapMatCode: string;
  sapPostedOn: string;
  exteneded: number;
  iscorrect: number;
  mode: string;
  referedByname: string;
  referedBy: string;
  referedOn: string;
  referedRemark: string;
}

interface UserApprover {
  id: number;
  emailId: string;
  userId: string;
  plantId: string;
  deptId: number | null;
  roleId: number;
  hodId: number | null;
  omid: string | null;
  creationDate: string | null;
  modificationDate: string | null;
  createdBy: string | null;
  modificationBy: string | null;
  isDelete: boolean | null;
}

interface User {
  id: string;
  name: string;
  email: string;
  roleId: number;
  approvalLevel: number;
  isActive: number;
  userApprovers: UserApprover[];
  refreshToken: string;
  tokenExpireTimes: string;
  token: string;
}


export interface Role {
  id: number;
  role: string;
  description: string | null;
}

interface AuthContextType {
  isLoggedIn: boolean;
  isLoading: boolean;
  user: User | null;
  roles: Role[];
  login: (userData: User, token: string, roles: Role[]) => Promise<void>;
  logout: () => Promise<void>;
}


const AuthContext = createContext<AuthContextType>({} as AuthContextType);

export function useAuth(): AuthContextType {
  return useContext(AuthContext);
}

interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [user, setUser] = useState<User | null>(null);
  const [roles, setRoles] = useState<Role[]>([]);

  useEffect(() => {
    checkAuthStatus();
  }, []);

  const checkAuthStatus = async (): Promise<void> => {
    try {
      const token = await AsyncStorage.getItem('authToken');
      const userData = await AsyncStorage.getItem('userData');
      const savedRoles = await AsyncStorage.getItem('roles');

      if (token && userData) {
        setIsLoggedIn(true);
        setUser(JSON.parse(userData) as User);
        if (savedRoles) {
          setRoles(JSON.parse(savedRoles) as Role[]);
        }
      } else {
        setIsLoggedIn(false);
        setUser(null);
        setRoles([]);
      }
    } catch (error) {
      console.error('Error checking auth status:', error);
      setIsLoggedIn(false);
      setUser(null);
      setRoles([]);
    } finally {
      setIsLoading(false);
    }
  };

  const login = async (userData: User, token: string, roles: Role[]): Promise<void> => {
    try {
      await AsyncStorage.setItem('authToken', token);
      await AsyncStorage.setItem('userData', JSON.stringify(userData));
      await AsyncStorage.setItem('roles', JSON.stringify(roles));

      setUser(userData);
      setRoles(roles);
      setIsLoggedIn(true);
    } catch (error) {
      console.error('Error saving auth data:', error);
      throw error;
    }
  };

  const logout = async (): Promise<void> => {
    try {
      await AsyncStorage.removeItem('authToken');
      await AsyncStorage.removeItem('userData');
      await AsyncStorage.removeItem('roles');
      setUser(null);
      setRoles([]);
      setIsLoggedIn(false);
    } catch (error) {
      console.error('Error logging out:', error);
    }
  };

  const value: AuthContextType = {
    isLoggedIn,
    isLoading,
    user,
    roles,
    login,
    logout,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}