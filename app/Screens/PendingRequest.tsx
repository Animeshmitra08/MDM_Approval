import ActionDataCard from "@/Components/ActionCard";
import PendingDataCard from "@/Components/PendingDataCard";
import { MaterialData, useAuth } from "@/context/AuthContext";
import axios from "axios";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { View } from "react-native";
import { Text } from "react-native-paper";

const API_BASE = process.env.EXPO_PUBLIC_API_URL || "";

function PendingRequest() {
  const { user, roles } = useAuth();
  const router = useRouter();

  const [materialData, setMaterialData] = useState<MaterialData[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const allowedRoles = ["MDM REVIEWER", "HOD", "O&M HEAD", "MDM APPROVER"];
  const userRoleName = roles.find(r => r.id === user?.roleId)?.role ?? "";
  const canShowActionCard = allowedRoles.includes(userRoleName.toUpperCase());



  useEffect(() => {
    if (!user?.id) return;

    console.log(user.id);
    
    const toDate = new Date(); // today
    const fromDate = new Date();
    fromDate.setDate(toDate.getDate() - 10); // 10 days ago

    // Format dates as YYYY-MM-DD (or your API format)
    const formatDate = (date: Date) => date.toISOString().split('T')[0];

    const fromDateStr = formatDate(fromDate);
    const toDateStr = formatDate(toDate);

    

    const fetchMaterialData = async () => {
      try {
        setLoading(true);
        setError(null);

        const response = await axios.get(
          `${API_BASE}/MatTransView/GetMaterialStatusByUserId/${user.id}/${fromDateStr}/${toDateStr}`
         
        );        

        setMaterialData(response.data.data);
      } catch (err: any) {
        setError(err.message || "Failed to fetch material data");
      } finally {
        setLoading(false);
      }
    };

    fetchMaterialData();
  }, [user?.id]);
  

  const handleOpenPress = (item: any) => {
    console.log("Opening item:", item);
    router.push({
      pathname: "/Screens/MDMReviewer",
      params: { item: JSON.stringify(item) }
    });
  };

  if (loading)
    return (
      <View style={{ padding: 16 }}>
        <Text>Loading...</Text>
      </View>
    );

  if (error)
    return (
      <View style={{ padding: 16 }}>
        <Text>Error: {error}</Text>
      </View>
    );    

  return (
    <>
      {canShowActionCard ? (
        <ActionDataCard
          data={materialData}
          showActions={{ approve: true, refer: true, reject: true }}
          onAction={handleOpenPress}
          onPressOpen={()=> router.push("/Screens/TabScreen")}
        />
      ) : (
        <PendingDataCard
          data={materialData}
          onPress={() => router.push("/Screens/TabScreen")}
        />
      )}
    </>
  );
}

export default PendingRequest;