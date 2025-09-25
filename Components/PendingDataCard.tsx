// import { MaterialData, useAuth } from '@/context/AuthContext';
// import React, { useState } from 'react';
// import { View, StyleSheet, ScrollView } from 'react-native';
// import { 
//   Searchbar, 
//   Card, 
//   Chip, 
//   Text, 
//   Provider as PaperProvider, 
//   Portal, 
//   Modal, 
//   Button,
//   IconButton 
// } from 'react-native-paper';
// import axios from 'axios';


// // Simple Timeline component since react-native-timeline-flatlist might not be available
// const TimelineItem = ({ item, isLast, isActive }: any) => (
//   <View style={styles.timelineItem}>
//     <View style={styles.timelineLeft}>
//       <View style={[
//         styles.timelineCircle, 
//         { backgroundColor: item.circleColor }
//       ]} />
//       {!isLast && <View style={styles.timelineLine} />}
//     </View>
//     <View style={styles.timelineContent}>
//       <Text style={styles.timelineTitle}>{item.title}</Text>
//       <Text style={styles.timelineTime}>{item.time}</Text>
//       {item.description && (
//         <Text style={styles.timelineDescription}>{item.description}</Text>
//       )}
//     </View>
//   </View>
// );

// const Timeline = ({ data }: { data: any[] }) => (
//   <View style={styles.timeline}>
//     {data.map((item, index) => (
//       <TimelineItem 
//         key={index} 
//         item={item} 
//         isLast={index === data.length - 1}
//         isActive={index === 1}
//       />
//     ))}
//   </View>
// );

// interface PendingDataCardProps {
//   data: MaterialData[];
//   onPress: (item: any) => void;
// }

// const PendingDataCard: React.FC<PendingDataCardProps> = ({ data = [], onPress }) => {
//   const [searchQuery, setSearchQuery] = useState('');
//   const [visible, setVisible] = useState(false);
//   const [selectedItem, setSelectedItem] = useState<any>(null);

//   const [approvers, setApprovers] = useState<any[]>([]);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState<string | null>(null);
//   const [userList, setUserList] = useState<any[]>([]);


//   const Api_base = process.env.EXPO_PUBLIC_API_URL;

//   const { user, roles } = useAuth();

//   const showModal = async (item: any) => {
//     setSelectedItem(item);
//     setVisible(true);
//     setApprovers([]);
//     setUserList([]);
//     setError(null);

//     try {
//       setLoading(true);

//       // Run both requests in parallel
//       const [approversRes, usersRes] = await Promise.all([
//         axios.get(`${Api_base}/Users/GetApprovers/${item.plantId}`),
//         axios.get(`${Api_base}/Users/Users`)
//       ]);

//       // Extract approvers
//       const approversData =
//         approversRes.data?.success ? approversRes.data.data || [] : [];
//       setApprovers(approversData);

//       // Extract users
//       const usersData =
//         usersRes.data?.success ? usersRes.data.data || [] : [];
//       setUserList(usersData);

//     } catch (err: any) {
//       setError(err.message || "Failed to fetch approvers/users");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const hideModal = () => {
//     setVisible(false);
//     setApprovers([]);
//   };

//   // Filter data based on search query
//   const filteredData = (Array.isArray(data) ? data : []).filter(item => {
//     if (item && typeof item === 'object') {
//       return Object.values(item).some(value =>
//         value?.toString().toLowerCase().includes(searchQuery.toLowerCase())
//       );
//     }
//     return false;
//   });

//   const getPriorityChipColor = (priority: string): string => {
//     const colorMap: Record<string, string> = {
//       High: '#ef4444',
//       Medium: '#f59e0b',
//       Low: '#10b981',
//     };
//     return colorMap[priority] || '#6b7280';
//   };

//   const handleOpenPress = (item: any) => {
//     onPress(item);
//   };

//   function concatId(id: string): string {
//     if (!id) return "";
//     return id.length > 6 ? id.slice(-6) : id;
//   }
  
//   console.log(approvers);
  

//   return (
//     <PaperProvider>
//       <View style={styles.container}>
//         {/* Header */}
//         <View style={styles.header}>
//           <Text variant="headlineMedium" style={styles.title}>
//             Pending for Actions
//           </Text>
//           <View style={styles.searchContainer}>
//             <Searchbar
//               placeholder="Search requests..."
//               value={searchQuery}
//               onChangeText={setSearchQuery}
//               style={styles.searchbar}
//             />
//           </View>
//         </View>

//         {/* Cards List */}
//         <ScrollView showsVerticalScrollIndicator={false} style={styles.scrollView}>
//           {filteredData.length === 0 ? (
//             <Card style={styles.emptyCard}>
//               <Card.Content>
//                 <Text style={styles.emptyText}>
//                   {searchQuery ? 'No requests match your search' : 'No pending requests'}
//                 </Text>
//               </Card.Content>
//             </Card>
//           ) : (            
//             filteredData.map((item) => (
//               <Card key={item.id} style={styles.card} mode="elevated">
//                 <Card.Title
//                   title={item.matCode || item.id}
//                   titleStyle={styles.cardTitle}
//                   right={() => (
//                     <View style={styles.cardActions}>
//                       <Button
//                         mode="contained"
//                         compact
//                         onPress={() => handleOpenPress(item)}
//                         icon="folder-open"
//                         style={styles.openButton}
//                       >
//                         Open
//                       </Button>
//                       <Button
//                         mode="contained-tonal"
//                         compact
//                         onPress={() => showModal(item)}
//                         icon="information"
//                       >
//                         Status
//                       </Button>
//                     </View>
//                   )}
//                 />
//                 <Card.Content>
//                   <View style={styles.contentRow}>
//                     <Text style={styles.label}>Material Code:</Text>
//                     <Text style={styles.value}>{concatId(item.id) || 'N/A'}</Text>
//                   </View>

//                   <View style={styles.contentRow}>
//                     <Text style={styles.label}>Description:</Text>
//                     <Text style={styles.value} numberOfLines={2}>
//                       {item.materialShortDescription || item.materialLongDescription || 'N/A'}
//                     </Text>
//                   </View>

//                   <View style={styles.contentRow}>
//                     <Text style={styles.label}>Type:</Text>
//                     <Text style={styles.value}>{item.mode || 'N/A'}</Text>
//                   </View>

//                   <View style={styles.contentRow}>
//                     <Text style={styles.label}>Requested By:</Text>
//                     <Text style={styles.value}>{item.enteredBy || 'N/A'}</Text>
//                   </View>

//                   <View style={styles.contentRow}>
//                     <Text style={styles.label}>Request Date:</Text>
//                     <Text style={styles.value}>{item.enteredOn || 'N/A'}</Text>
//                   </View>
//                 </Card.Content>
//               </Card>
//             ))
//           )}
//         </ScrollView>

//         {/* Status Timeline Modal */}
//         <Portal>
//           <Modal 
//             visible={visible} 
//             onDismiss={hideModal} 
//             contentContainerStyle={styles.modal}
//           >
//             <View style={styles.modalHeader}>
//               <Text variant="titleLarge" style={styles.modalTitle}>
//                 {selectedItem?.matCode} - Status Timeline
//               </Text>
//               <IconButton
//                 icon="close"
//                 size={24}
//                 onPress={hideModal}
//               />
//             </View>

//             <ScrollView style={styles.modalContent}>
//               <Timeline
//                 data={buildTimeline(
//                   convertMaterialStatus(selectedItem, user, userList, approvers)
//                 )}
//               />
//             </ScrollView>

//             <Button 
//               mode="contained" 
//               style={styles.modalButton} 
//               onPress={hideModal}
//             >
//               Close
//             </Button>
//           </Modal>
//         </Portal>
//       </View>
//     </PaperProvider>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     padding: 16,
//     backgroundColor: '#f5f5f5'
//   },
//   header: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     marginBottom: 16,
//     flexWrap: 'wrap'
//   },
//   title: {
//     color: '#333',
//     fontWeight: '600',
//     marginBottom: 8
//   },
//   searchContainer: {
//     flex: 1,
//     // maxWidth: 350,
//     // marginLeft: 16,
//     minWidth: 250
//   },
//   searchbar: {
//     elevation: 2
//   },
//   scrollView: {
//     flex: 1
//   },
//   card: {
//     marginBottom: 16,
//     borderRadius: 12,
//     elevation: 3
//   },
//   cardTitle: {
//     fontWeight: '700',
//     color: '#1a365d',
//     fontSize: 16
//   },
//   cardActions: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     marginRight: 8
//   },
//   openButton: {
//     marginRight: 8
//   },
//   contentRow: {
//     marginBottom: 8
//   },
//   label: {
//     fontWeight: '600',
//     color: '#444',
//     fontSize: 14,
//     marginBottom: 2
//   },
//   value: {
//     color: '#111',
//     fontSize: 14,
//     lineHeight: 20
//   },
//   chip: {
//     alignSelf: 'flex-start',
//     marginTop: 4
//   },
//   chipText: {
//     color: '#ffffff',
//     fontWeight: '600'
//   },
//   emptyCard: {
//     marginTop: 32,
//     padding: 16
//   },
//   emptyText: {
//     textAlign: 'center',
//     color: '#666',
//     fontSize: 16
//   },
//   modal: {
//     backgroundColor: 'white',
//     margin: 20,
//     borderRadius: 12,
//     maxHeight: '80%'
//   },
//   modalHeader: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     padding: 20,
//     paddingBottom: 10
//   },
//   modalTitle: {
//     flex: 1,
//     fontWeight: '600'
//   },
//   modalContent: {
//     paddingHorizontal: 20,
//     maxHeight: 400
//   },
//   modalButton: {
//     margin: 20,
//     marginTop: 16
//   },
//   timeline: {
//     paddingVertical: 8
//   },
//   timelineItem: {
//     flexDirection: 'row',
//     marginBottom: 16
//   },
//   timelineLeft: {
//     alignItems: 'center',
//     marginRight: 16
//   },
//   timelineCircle: {
//     width: 16,
//     height: 16,
//     borderRadius: 8,
//     zIndex: 1
//   },
//   timelineLine: {
//     width: 2,
//     flex: 1,
//     backgroundColor: '#d1d5db',
//     marginTop: 4
//   },
//   timelineContent: {
//     flex: 1,
//     paddingBottom: 8
//   },
//   timelineTitle: {
//     fontWeight: '600',
//     fontSize: 16,
//     color: '#333',
//     marginBottom: 4
//   },
//   timelineTime: {
//     fontSize: 14,
//     color: '#666',
//     marginBottom: 4
//   },
//   timelineDescription: {
//     fontSize: 14,
//     color: '#888'
//   }
// });

// export default PendingDataCard;



// const STATUS_COLORS = {
//   success: '#22c55e',  // green
//   warning: '#f59e0b',  // orange
//   default: '#d1d5db',  // gray
//   error: '#ef4444',    // red (for rejection)
// };



// function buildTimeline(state: any) {
//   const { Stval, userstate, techstate, finance, mdmappr, mdmteam, approvestate, FinalStatus, clr, rejnm, rej, omclr, omrejnm, omrej } = state;

//   return [
//     {
//       title: "User Process",
//       description: Stval?.EnteredBy || "",
//       time: Stval?.EnteredOn || "",
//       circleColor: userstate === 1 ? "#22c55e" : "#d1d5db",
//     },
//     {
//       title: "Technical Process",
//       description: Stval?.TechnicalBy || "",
//       time: Stval?.TechUpdated || (userstate === 1 ? `Pending from: ${Stval?.EnteredOn}` : ""),
//       circleColor: techstate === 1 ? "#22c55e" : userstate === 1 ? "#f59e0b" : "#d1d5db",
//     },
//     {
//       title: "MDM TEAM Review",
//       description: Stval?.MdmBy || "",
//       time: Stval?.MdmUpdated || (techstate === 1 ? `Pending from: ${Stval?.TechUpdated}` : ""),
//       circleColor: mdmteam === 1 ? "#22c55e" : techstate === 1 ? "#f59e0b" : "#d1d5db",
//     },
//     {
//       title: "HOD Approval",
//       description: (approvestate === 3 || approvestate === 4) ? rejnm : Stval?.ApproveBy || "",
//       time: Stval?.ApproveDate || (approvestate === 3 || approvestate === 4 ? rej : mdmteam === 1 ? `Pending from: ${Stval?.MdmUpdated}` : ""),
//       circleColor: (approvestate >= 1 && approvestate <= 2) ? "#22c55e" : (approvestate === 3 || approvestate === 4) ? clr : mdmteam === 1 ? "#f59e0b" : "#d1d5db",
//     },
//     {
//       title: "O&M Head Approval",
//       description: (approvestate === 3 || approvestate === 4) ? omrejnm : Stval?.OmApprover || "",
//       time: Stval?.OmapprovedDate || (approvestate === 3 || approvestate === 4 ? omrej : approvestate === 1 ? `Pending from: ${Stval?.ApproveDate}` : ""),
//       circleColor: approvestate === 2 ? "#22c55e" : (approvestate === 3 || approvestate === 4) ? omclr : approvestate === 1 ? "#f59e0b" : "#d1d5db",
//     },
//     {
//       title: "Finance Process",
//       description: Stval?.FinanceBy || "",
//       time: Stval?.FinUpdated || (approvestate === 2 ? `Pending from: ${Stval?.OmapprovedDate}` : ""),
//       circleColor: finance === 1 ? "#22c55e" : approvestate === 2 ? "#f59e0b" : "#d1d5db",
//     },
//     {
//       title: "MDM Approval",
//       description: Stval?.MdmApprBy || "",
//       time: Stval?.MdmApprUpdated || (finance === 1 ? `Pending from: ${Stval?.FinUpdated}` : ""),
//       circleColor: mdmappr === 1 ? "#22c55e" : finance === 1 ? "#f59e0b" : "#d1d5db",
//     },
//     {
//       title: "Final Status",
//       description: "",
//       time: "",
//       circleColor: FinalStatus === 1 ? "#22c55e" : "#d1d5db",
//     },
//   ];
// }


// // Converts raw MaterialData (VwMaterialStatus equivalent) into UI state flags
// function convertMaterialStatus(dt: any, user: any, userList: any, plantApprovers: any[]): any {
//   const state: any = {};

//   state.Stval = dt;
//   state.userstate = dt.UserStatus;
//   state.techstate = dt.TechnicalStatus;
//   state.finance = dt.FinanceStatus;
//   state.mdmappr = dt.MdmApproverStatus;
//   state.mdmteam = dt.MdmTeamStatus;
//   state.ApprovalDate = dt.ApproveDate ? new Date(dt.ApproveDate) : null;
//   state.approvestate = dt.Approvalstatus;

//   // Final Status
//   state.FinalStatus =
//     state.userstate === 1 &&
//     state.techstate === 1 &&
//     state.finance === 1 &&
//     state.approvestate === 2 &&
//     state.mdmteam === 1 &&
//     state.mdmappr === 1
//       ? 1
//       : 0;

//   // Rejection / Referral logic
//   if (state.approvestate === 3) {
//     const hod = plantApprovers.find((a: any) => a.RoleId === 6);

//     if (!hod && dt.RejectedBy != null) {
//       state.omclr = '#ef4444'; // red
//       state.omrej = dt.RejectedDate;
//       state.omrejnm = dt.Rejectedbyname;
//       state.clr = '#22c55e'; // green
//       state.rej = null;
//       state.rejnm = '';
//     } else {
//       state.clr = '#ef4444'; // red
//       state.rej = dt.RejectedDate;
//       state.rejnm = dt.Rejectedbyname;
//       state.omclr = '#d1d5db';
//       state.omrej = null;
//       state.omrejnm = '';
//     }
//   } else if (state.approvestate === 4) {
//     const hod = userList.find(
//       (z: any) => z.UserId === dt.CreatedBy && z.PlantId === dt.PlantId
//     );

//     if (hod) {
//       if (hod.Omid === dt.ReferedBy) {
//         state.omclr = '#3b82f6'; // blue
//         state.omrej = dt.ReferedOn;
//         state.omrejnm = dt.ReferedByname;
//         state.clr = '#d1d5db';
//         state.rej = null;
//         state.rejnm = '';
//       } else {
//         state.clr = '#3b82f6'; // blue
//         state.rej = dt.ReferedOn;
//         state.rejnm = dt.ReferedByname;
//         state.omclr = '#d1d5db';
//         state.omrej = null;
//         state.omrejnm = '';
//       }
//     }
//   }

//   return state;
// }


import { MaterialData, useAuth } from '@/context/AuthContext';
import React, { useState, useMemo } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { 
  Searchbar, 
  Card, 
  Text, 
  Provider as PaperProvider, 
  Portal, 
  Modal, 
  Button,
  IconButton,
  ActivityIndicator,
  Divider
} from 'react-native-paper';
import axios from 'axios';

// Enhanced Timeline Types
interface TimelineStep {
  id: string;
  title: string;
  description?: string;
  time?: string;
  status: 'completed' | 'current' | 'pending' | 'rejected' | 'referred';
  icon?: string;
  details?: string;
}

interface TimelineItemProps {
  item: TimelineStep;
  isLast: boolean;
  index: number;
}

// Enhanced Timeline Item Component
const TimelineItem: React.FC<TimelineItemProps> = ({ item, isLast, index }) => {
  const getStatusColor = (status: TimelineStep['status']): string => {
    switch (status) {
      case 'completed': return '#22c55e';
      case 'current': return '#3b82f6';
      case 'pending': return '#d1d5db';
      case 'rejected': return '#ef4444';
      case 'referred': return '#f59e0b';
      default: return '#d1d5db';
    }
  };

  const getStatusIcon = (status: TimelineStep['status']): string => {
    switch (status) {
      case 'completed': return '✓';
      case 'current': return '●';
      case 'pending': return '○';
      case 'rejected': return '✕';
      case 'referred': return '↻';
      default: return '○';
    }
  };

  const getLineColor = (): string => {
    if (item.status === 'completed') return '#22c55e';
    if (item.status === 'current') return '#3b82f6';
    return '#e5e7eb';
  };

  return (
    <View style={styles.timelineItem}>
      <View style={styles.timelineLeft}>
        <View style={[
          styles.timelineCircle, 
          { 
            backgroundColor: item.status === 'pending' ? '#ffffff' : getStatusColor(item.status),
            borderColor: getStatusColor(item.status),
            borderWidth: item.status === 'pending' ? 2 : 0
          }
        ]}>
          <Text style={[
            styles.timelineIcon,
            { color: item.status === 'pending' ? getStatusColor(item.status) : '#ffffff' }
          ]}>
            {getStatusIcon(item.status)}
          </Text>
        </View>
        {!isLast && (
          <View style={[
            styles.timelineLine,
            { backgroundColor: getLineColor() }
          ]} />
        )}
      </View>
      
      <View style={[
        styles.timelineContent,
        item.status === 'current' && styles.currentStepContent
      ]}>
        <View style={styles.timelineHeader}>
          <Text style={[
            styles.timelineTitle,
            item.status === 'current' && styles.currentStepTitle
          ]}>
            {item.title}
          </Text>
          <Text style={[
            styles.stepNumber,
            { color: getStatusColor(item.status) }
          ]}>
            {index + 1}
          </Text>
        </View>
        
        {item.description && (
          <Text style={styles.timelineDescription}>{item.description}</Text>
        )}
        
        {item.time && (
          <Text style={[
            styles.timelineTime,
            item.status === 'current' && styles.currentStepTime
          ]}>
            {item.time}
          </Text>
        )}
        
        {item.details && (
          <Text style={styles.timelineDetails}>{item.details}</Text>
        )}
      </View>
    </View>
  );
};

// Enhanced Timeline Component
const Timeline: React.FC<{ data: TimelineStep[] }> = ({ data }) => {
  if (!data || data.length === 0) {
    return (
      <View style={styles.emptyTimeline}>
        <Text style={styles.emptyTimelineText}>No timeline data available</Text>
      </View>
    );
  }

  return (
    <View style={styles.timeline}>
      {data.map((item, index) => (
        <TimelineItem 
          key={item.id || index} 
          item={item} 
          isLast={index === data.length - 1}
          index={index}
        />
      ))}
    </View>
  );
};

interface PendingDataCardProps {
  data: MaterialData[];
  onPress: (item: any) => void;
}

const PendingDataCard: React.FC<PendingDataCardProps> = ({ data = [], onPress }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [visible, setVisible] = useState(false);
  const [selectedItem, setSelectedItem] = useState<any>(null);
  const [approvers, setApprovers] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [userList, setUserList] = useState<any[]>([]);

  const Api_base = process.env.EXPO_PUBLIC_API_URL;
  const { user } = useAuth();

  // Memoized filtered data for better performance
  const filteredData = useMemo(() => {
    return (Array.isArray(data) ? data : []).filter(item => {
      if (!item || typeof item !== 'object') return false;
      
      const searchLower = searchQuery.toLowerCase();
      return Object.values(item).some(value =>
        value?.toString().toLowerCase().includes(searchLower)
      );
    });
  }, [data, searchQuery]);

  // Enhanced timeline data generation
  const timelineData = useMemo(() => {
    if (!selectedItem) return [];
    
    const materialStatus = convertMaterialStatus(selectedItem, user, userList, approvers);
    return buildEnhancedTimeline(materialStatus);
  }, [selectedItem, user, userList, approvers]);

  const showModal = async (item: any) => {
    setSelectedItem(item);
    setVisible(true);
    setApprovers([]);
    setUserList([]);
    setError(null);

    try {
      setLoading(true);

      const [approversRes, usersRes] = await Promise.all([
        axios.get(`${Api_base}/Users/GetApprovers/${item.plantId}`),
        axios.get(`${Api_base}/Users/Users`)
      ]);

      setApprovers(approversRes.data?.success ? approversRes.data.data || [] : []);
      setUserList(usersRes.data?.success ? usersRes.data.data || [] : []);

    } catch (err: any) {
      console.error('Error fetching data:', err);
      setError(err.message || "Failed to fetch data");
    } finally {
      setLoading(false);
    }
  };

  const hideModal = () => {
    setVisible(false);
    setSelectedItem(null);
    setApprovers([]);
    setUserList([]);
    setError(null);
  };

  const handleOpenPress = (item: any) => {
    onPress(item);
  };

  const concatId = (id: string): string => {
    if (!id) return "";
    return id.length > 6 ? id.slice(-6) : id;
  };

  return (
    <PaperProvider>
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <Text variant="headlineMedium" style={styles.title}>
            Pending for Actions
          </Text>
          <View style={styles.searchContainer}>
            <Searchbar
              placeholder="Search requests..."
              value={searchQuery}
              onChangeText={setSearchQuery}
              style={styles.searchbar}
            />
          </View>
        </View>

        {/* Cards List */}
        <ScrollView showsVerticalScrollIndicator={false} style={styles.scrollView}>
          {filteredData.length === 0 ? (
            <Card style={styles.emptyCard}>
              <Card.Content>
                <Text style={styles.emptyText}>
                  {searchQuery ? 'No requests match your search' : 'No pending requests'}
                </Text>
              </Card.Content>
            </Card>
          ) : (            
            filteredData.map((item) => (
              <Card key={item.id} style={styles.card} mode="elevated">
                <Card.Title
                  title={item.matCode || item.id}
                  titleStyle={styles.cardTitle}
                  right={() => (
                    <View style={styles.cardActions}>
                      <Button
                        mode="contained"
                        compact
                        onPress={() => handleOpenPress(item)}
                        icon="folder-open"
                        style={styles.openButton}
                      >
                        Open
                      </Button>
                      <Button
                        mode="contained-tonal"
                        compact
                        onPress={() => showModal(item)}
                        icon="timeline"
                      >
                        Timeline
                      </Button>
                    </View>
                  )}
                />
                <Card.Content>
                  <View style={styles.contentRow}>
                    <Text style={styles.label}>Material Code:</Text>
                    <Text style={styles.value}>{concatId(item.id) || 'N/A'}</Text>
                  </View>

                  <View style={styles.contentRow}>
                    <Text style={styles.label}>Description:</Text>
                    <Text style={styles.value} numberOfLines={2}>
                      {item.materialShortDescription || item.materialLongDescription || 'N/A'}
                    </Text>
                  </View>

                  <View style={styles.contentRow}>
                    <Text style={styles.label}>Type:</Text>
                    <Text style={styles.value}>{item.mode || 'N/A'}</Text>
                  </View>

                  <View style={styles.contentRow}>
                    <Text style={styles.label}>Requested By:</Text>
                    <Text style={styles.value}>{item.enteredBy || 'N/A'}</Text>
                  </View>

                  <View style={styles.contentRow}>
                    <Text style={styles.label}>Request Date:</Text>
                    <Text style={styles.value}>{item.enteredOn || 'N/A'}</Text>
                  </View>
                </Card.Content>
              </Card>
            ))
          )}
        </ScrollView>

        {/* Enhanced Timeline Modal */}
        <Portal>
          <Modal 
            visible={visible} 
            onDismiss={hideModal} 
            contentContainerStyle={styles.modal}
          >
            <View style={styles.modalHeader}>
              <Text variant="titleLarge" style={styles.modalTitle}>
                {selectedItem?.matCode || selectedItem?.id} - Process Timeline
              </Text>
              <IconButton
                icon="close"
                size={24}
                onPress={hideModal}
              />
            </View>

            <Divider />

            {loading ? (
              <View style={styles.loadingContainer}>
                <ActivityIndicator size="large" />
                <Text style={styles.loadingText}>Loading timeline...</Text>
              </View>
            ) : error ? (
              <View style={styles.errorContainer}>
                <Text style={styles.errorText}>Error: {error}</Text>
                <Button mode="outlined" onPress={() => showModal(selectedItem)}>
                  Retry
                </Button>
              </View>
            ) : (
              <ScrollView style={styles.modalContent}>
                <Timeline data={timelineData} />
              </ScrollView>
            )}

            <Divider />
            
            <View style={styles.modalActions}>
              <Button 
                mode="contained" 
                onPress={hideModal}
                style={styles.modalButton}
              >
                Close
              </Button>
            </View>
          </Modal>
        </Portal>
      </View>
    </PaperProvider>
  );
};

// Enhanced timeline builder with better status logic
function buildEnhancedTimeline(state: any): TimelineStep[] {
  const { 
    Stval, userstate, techstate, finance, mdmappr, mdmteam, 
    approvestate, FinalStatus, clr, rejnm, rej, omclr, omrejnm, omrej 
  } = state;

  const steps: TimelineStep[] = [
    {
      id: 'user-process',
      title: "User Submission",
      description: Stval?.EnteredBy || "System User",
      time: Stval?.EnteredOn || "",
      status: userstate === 1 ? 'completed' : 'pending',
      details: "Initial request submission"
    },
    {
      id: 'technical-process',
      title: "Technical Review",
      description: Stval?.TechnicalBy || "",
      time: Stval?.TechUpdated || (userstate === 1 ? `Pending since: ${Stval?.EnteredOn}` : ""),
      status: techstate === 1 ? 'completed' : userstate === 1 ? 'current' : 'pending',
      details: "Technical validation and review"
    },
    {
      id: 'mdm-team',
      title: "MDM Team Review",
      description: Stval?.MdmBy || "",
      time: Stval?.MdmUpdated || (techstate === 1 ? `Pending since: ${Stval?.TechUpdated}` : ""),
      status: mdmteam === 1 ? 'completed' : techstate === 1 ? 'current' : 'pending',
      details: "Master Data Management review"
    },
    {
      id: 'hod-approval',
      title: "HOD Approval",
      description: (approvestate === 3 || approvestate === 4) ? rejnm : Stval?.ApproveBy || "",
      time: Stval?.ApproveDate || (approvestate === 3 || approvestate === 4 ? rej : mdmteam === 1 ? `Pending since: ${Stval?.MdmUpdated}` : ""),
      status: getApprovalStatus(approvestate, clr, mdmteam),
      details: getApprovalDetails(approvestate)
    },
    {
      id: 'om-approval',
      title: "O&M Head Approval",
      description: (approvestate === 3 || approvestate === 4) ? omrejnm : Stval?.OmApprover || "",
      time: Stval?.OmapprovedDate || (approvestate === 3 || approvestate === 4 ? omrej : approvestate === 1 ? `Pending since: ${Stval?.ApproveDate}` : ""),
      status: getOMApprovalStatus(approvestate, omclr),
      details: "Operations & Maintenance approval"
    },
    {
      id: 'finance-process',
      title: "Finance Review",
      description: Stval?.FinanceBy || "",
      time: Stval?.FinUpdated || (approvestate === 2 ? `Pending since: ${Stval?.OmapprovedDate}` : ""),
      status: finance === 1 ? 'completed' : approvestate === 2 ? 'current' : 'pending',
      details: "Financial validation and processing"
    },
    {
      id: 'mdm-approval',
      title: "MDM Final Approval",
      description: Stval?.MdmApprBy || "",
      time: Stval?.MdmApprUpdated || (finance === 1 ? `Pending since: ${Stval?.FinUpdated}` : ""),
      status: mdmappr === 1 ? 'completed' : finance === 1 ? 'current' : 'pending',
      details: "Final MDM approval"
    },
    {
      id: 'completion',
      title: "Process Complete",
      description: FinalStatus === 1 ? "Successfully completed" : "",
      time: FinalStatus === 1 ? Stval?.MdmApprUpdated : "",
      status: FinalStatus === 1 ? 'completed' : 'pending',
      details: "All approvals completed"
    }
  ];

  return steps;
}

// Helper functions for status determination
function getApprovalStatus(approvestate: number, clr: string, mdmteam: number): TimelineStep['status'] {
  if (approvestate >= 1 && approvestate <= 2) return 'completed';
  if (approvestate === 3 || approvestate === 4) {
    return clr === '#ef4444' ? 'rejected' : 'referred';
  }
  return mdmteam === 1 ? 'current' : 'pending';
}

function getOMApprovalStatus(approvestate: number, omclr: string): TimelineStep['status'] {
  if (approvestate === 2) return 'completed';
  if (approvestate === 3 || approvestate === 4) {
    return omclr === '#ef4444' ? 'rejected' : omclr === '#3b82f6' ? 'referred' : 'pending';
  }
  return approvestate === 1 ? 'current' : 'pending';
}

function getApprovalDetails(approvestate: number): string {
  switch (approvestate) {
    case 1:
    case 2:
      return "Department head approval";
    case 3:
      return "Request rejected";
    case 4:
      return "Request referred back";
    default:
      return "Awaiting department approval";
  }
}

// Your existing convertMaterialStatus function remains the same
function convertMaterialStatus(dt: any, user: any, userList: any, plantApprovers: any[]): any {
  const state: any = {};

  state.Stval = dt;
  state.userstate = dt.UserStatus;
  state.techstate = dt.TechnicalStatus;
  state.finance = dt.FinanceStatus;
  state.mdmappr = dt.MdmApproverStatus;
  state.mdmteam = dt.MdmTeamStatus;
  state.ApprovalDate = dt.ApproveDate ? new Date(dt.ApproveDate) : null;
  state.approvestate = dt.Approvalstatus;

  // Final Status
  state.FinalStatus =
    state.userstate === 1 &&
    state.techstate === 1 &&
    state.finance === 1 &&
    state.approvestate === 2 &&
    state.mdmteam === 1 &&
    state.mdmappr === 1
      ? 1
      : 0;

  // Rejection / Referral logic
  if (state.approvestate === 3) {
    const hod = plantApprovers.find((a: any) => a.RoleId === 6);

    if (!hod && dt.RejectedBy != null) {
      state.omclr = '#ef4444';
      state.omrej = dt.RejectedDate;
      state.omrejnm = dt.Rejectedbyname;
      state.clr = '#22c55e';
      state.rej = null;
      state.rejnm = '';
    } else {
      state.clr = '#ef4444';
      state.rej = dt.RejectedDate;
      state.rejnm = dt.Rejectedbyname;
      state.omclr = '#d1d5db';
      state.omrej = null;
      state.omrejnm = '';
    }
  } else if (state.approvestate === 4) {
    const hod = userList.find(
      (z: any) => z.UserId === dt.CreatedBy && z.PlantId === dt.PlantId
    );

    if (hod) {
      if (hod.Omid === dt.ReferedBy) {
        state.omclr = '#3b82f6';
        state.omrej = dt.ReferedOn;
        state.omrejnm = dt.ReferedByname;
        state.clr = '#d1d5db';
        state.rej = null;
        state.rejnm = '';
      } else {
        state.clr = '#3b82f6';
        state.rej = dt.ReferedOn;
        state.rejnm = dt.ReferedByname;
        state.omclr = '#d1d5db';
        state.omrej = null;
        state.omrejnm = '';
      }
    }
  }

  return state;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#f5f5f5'
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
    flexWrap: 'wrap'
  },
  title: {
    color: '#333',
    fontWeight: '600',
    marginBottom: 8
  },
  searchContainer: {
    flex: 1,
    minWidth: 250
  },
  searchbar: {
    elevation: 2
  },
  scrollView: {
    flex: 1
  },
  card: {
    marginBottom: 16,
    borderRadius: 12,
    elevation: 3
  },
  cardTitle: {
    fontWeight: '700',
    color: '#1a365d',
    fontSize: 16
  },
  cardActions: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 8
  },
  openButton: {
    marginRight: 8
  },
  contentRow: {
    marginBottom: 8
  },
  label: {
    fontWeight: '600',
    color: '#444',
    fontSize: 14,
    marginBottom: 2
  },
  value: {
    color: '#111',
    fontSize: 14,
    lineHeight: 20
  },
  emptyCard: {
    marginTop: 32,
    padding: 16
  },
  emptyText: {
    textAlign: 'center',
    color: '#666',
    fontSize: 16
  },
  modal: {
    backgroundColor: 'white',
    margin: 20,
    borderRadius: 12,
    maxHeight: '85%',
    minHeight: '50%'
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    paddingBottom: 16
  },
  modalTitle: {
    flex: 1,
    fontWeight: '600',
    color: '#1a365d'
  },
  modalContent: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    maxHeight: 450
  },
  modalActions: {
    padding: 20,
    paddingTop: 16
  },
  modalButton: {
    width: '100%'
  },
  loadingContainer: {
    padding: 40,
    alignItems: 'center',
    justifyContent: 'center'
  },
  loadingText: {
    marginTop: 16,
    color: '#666',
    fontSize: 16
  },
  errorContainer: {
    padding: 20,
    alignItems: 'center'
  },
  errorText: {
    color: '#ef4444',
    fontSize: 16,
    marginBottom: 16,
    textAlign: 'center'
  },
  // Enhanced Timeline Styles
  timeline: {
    paddingVertical: 8
  },
  timelineItem: {
    flexDirection: 'row',
    marginBottom: 20
  },
  timelineLeft: {
    alignItems: 'center',
    marginRight: 16,
    width: 24
  },
  timelineCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1,
    elevation: 2
  },
  timelineIcon: {
    fontSize: 12,
    fontWeight: 'bold'
  },
  timelineLine: {
    width: 3,
    flex: 1,
    marginTop: 8
  },
  timelineContent: {
    flex: 1,
    paddingBottom: 8
  },
  currentStepContent: {
    backgroundColor: '#f0f9ff',
    padding: 12,
    borderRadius: 8,
    borderLeftWidth: 3,
    borderLeftColor: '#3b82f6'
  },
  timelineHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4
  },
  timelineTitle: {
    fontWeight: '600',
    fontSize: 16,
    color: '#333',
    flex: 1
  },
  currentStepTitle: {
    color: '#1e40af',
    fontWeight: '700'
  },
  stepNumber: {
    fontSize: 12,
    fontWeight: 'bold',
    backgroundColor: '#f3f4f6',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 10,
    minWidth: 20,
    textAlign: 'center'
  },
  timelineDescription: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
    fontWeight: '500'
  },
  timelineTime: {
    fontSize: 13,
    color: '#888',
    fontStyle: 'italic',
    marginBottom: 4
  },
  currentStepTime: {
    color: '#1e40af',
    fontWeight: '500'
  },
  timelineDetails: {
    fontSize: 12,
    color: '#999',
    fontStyle: 'italic'
  },
  emptyTimeline: {
    padding: 40,
    alignItems: 'center',
    justifyContent: 'center'
  },
  emptyTimelineText: {
    color: '#666',
    fontSize: 16,
    fontStyle: 'italic'
  }
});

export default PendingDataCard;