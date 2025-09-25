import { MaterialData } from '@/context/AuthContext';
import React, { useState } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { 
  Searchbar, 
  Card, 
  Chip, 
  Text, 
  Provider as PaperProvider, 
  Portal, 
  Modal, 
  Button,
  IconButton 
} from 'react-native-paper';


// Simple Timeline component since react-native-timeline-flatlist might not be available
const TimelineItem = ({ item, isLast, isActive }: any) => (
  <View style={styles.timelineItem}>
    <View style={styles.timelineLeft}>
      <View style={[
        styles.timelineCircle, 
        { backgroundColor: item.circleColor }
      ]} />
      {!isLast && <View style={styles.timelineLine} />}
    </View>
    <View style={styles.timelineContent}>
      <Text style={styles.timelineTitle}>{item.title}</Text>
      <Text style={styles.timelineTime}>{item.time}</Text>
      {item.description && (
        <Text style={styles.timelineDescription}>{item.description}</Text>
      )}
    </View>
  </View>
);

const Timeline = ({ data }: { data: any[] }) => (
  <View style={styles.timeline}>
    {data.map((item, index) => (
      <TimelineItem 
        key={index} 
        item={item} 
        isLast={index === data.length - 1}
        isActive={index === 1}
      />
    ))}
  </View>
);

// Types - More flexible to accept any object structure
interface PendingItem {
  mdmRequest?: string;
  sapMaterialCode?: string;
  description?: string;
  requestType?: string;
  priority?: string;
  requestedBy?: string;
  requestDate?: string;
  [key: string]: any; // Allow additional properties
}

interface PendingDataCardProps {
  data: MaterialData[];
  onPress: (item: any) => void;
}

const PendingDataCard: React.FC<PendingDataCardProps> = ({ data = [], onPress }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [visible, setVisible] = useState(false);
  const [selectedItem, setSelectedItem] = useState<any>(null);

  // Sample timeline for modal
  const sampleTimeline = [
    { 
      status: 'User Process', 
      date: '17 Sep 2025 12:20', 
      detail: 'ABHAY submitted request',
      circleColor: '#22c55e'
    },
    { 
      status: 'Technical Process', 
      date: 'Pending from: 17 Sep 2025 12:20',
      circleColor: '#f59e0b'
    },
    { 
      status: 'HOD Approval', 
      date: '',
      circleColor: '#d1d5db'
    },
    { 
      status: 'Finance Process', 
      date: '',
      circleColor: '#d1d5db'
    },
    { 
      status: 'MDM Approval', 
      date: '',
      circleColor: '#d1d5db'
    },
    { 
      status: 'Final Status', 
      date: '',
      circleColor: '#d1d5db'
    },
  ];

  const showModal = (item: any) => {
    setSelectedItem(item);
    setVisible(true);
  };

  const hideModal = () => setVisible(false);

  // Filter data based on search query
  const filteredData = (Array.isArray(data) ? data : []).filter(item => {
    if (item && typeof item === 'object') {
      return Object.values(item).some(value =>
        value?.toString().toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    return false;
  });

  const getPriorityChipColor = (priority: string): string => {
    const colorMap: Record<string, string> = {
      High: '#ef4444',
      Medium: '#f59e0b',
      Low: '#10b981',
    };
    return colorMap[priority] || '#6b7280';
  };

  const handleOpenPress = (item: any) => {
    onPress(item);
  };

  function concatId(id: string): string {
    if (!id) return "";
    return id.length > 6 ? id.slice(-6) : id;
  }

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
                        icon="information"
                      >
                        Status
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

        {/* Status Timeline Modal */}
        <Portal>
          <Modal 
            visible={visible} 
            onDismiss={hideModal} 
            contentContainerStyle={styles.modal}
          >
            <View style={styles.modalHeader}>
              <Text variant="titleLarge" style={styles.modalTitle}>
                {selectedItem?.mdmRequest} - Status Timeline
              </Text>
              <IconButton
                icon="close"
                size={24}
                onPress={hideModal}
              />
            </View>

            <ScrollView style={styles.modalContent}>
              <Timeline
                data={sampleTimeline.map((step) => ({
                  time: step.date || 'Pending...', 
                  title: step.status,     
                  description: step.detail || '', 
                  circleColor: step.circleColor,
                }))}
              />
            </ScrollView>

            <Button 
              mode="contained" 
              style={styles.modalButton} 
              onPress={hideModal}
            >
              Close
            </Button>
          </Modal>
        </Portal>
      </View>
    </PaperProvider>
  );
};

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
    // maxWidth: 350,
    // marginLeft: 16,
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
  chip: {
    alignSelf: 'flex-start',
    marginTop: 4
  },
  chipText: {
    color: '#ffffff',
    fontWeight: '600'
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
    maxHeight: '80%'
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    paddingBottom: 10
  },
  modalTitle: {
    flex: 1,
    fontWeight: '600'
  },
  modalContent: {
    paddingHorizontal: 20,
    maxHeight: 400
  },
  modalButton: {
    margin: 20,
    marginTop: 16
  },
  timeline: {
    paddingVertical: 8
  },
  timelineItem: {
    flexDirection: 'row',
    marginBottom: 16
  },
  timelineLeft: {
    alignItems: 'center',
    marginRight: 16
  },
  timelineCircle: {
    width: 16,
    height: 16,
    borderRadius: 8,
    zIndex: 1
  },
  timelineLine: {
    width: 2,
    flex: 1,
    backgroundColor: '#d1d5db',
    marginTop: 4
  },
  timelineContent: {
    flex: 1,
    paddingBottom: 8
  },
  timelineTitle: {
    fontWeight: '600',
    fontSize: 16,
    color: '#333',
    marginBottom: 4
  },
  timelineTime: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4
  },
  timelineDescription: {
    fontSize: 14,
    color: '#888'
  }
});

export default PendingDataCard;