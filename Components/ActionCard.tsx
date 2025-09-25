import React, { useState } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { 
  Searchbar, 
  Card, 
  Text, 
  Provider as PaperProvider, 
  Button,
  Chip,
  List
} from 'react-native-paper';

// Utility: last 6 chars
function getLastSixChars(id: string): string {
  if (!id) return "";
  return id.length > 6 ? id.slice(-6) : id;
}

interface ActionDataCardProps {
  data: any[];
  onAction: (action: 'Approve' | 'Refer' | 'Reject', item: any) => void;
  title?: string;
  searchPlaceholder?: string;
  onPressOpen?: (item: any) => void;
  showActions?: {
    approve?: boolean;
    refer?: boolean;
    reject?: boolean;
  };
  customActions?: Array<{
    label: string;
    color?: string;
    textColor?: string;
    mode?: 'text' | 'outlined' | 'contained' | 'elevated' | 'contained-tonal';
    onPress: (item: any) => void;
  }>;
}

const ActionDataCard: React.FC<ActionDataCardProps> = ({ 
  data = [], 
  onAction,
  onPressOpen,
  title = "Requests for Action",
  searchPlaceholder = "Search requests...",
  showActions = { approve: true, refer: true, reject: true },
  customActions = []
}) => {
  const [searchQuery, setSearchQuery] = useState('');

  // Filter data based on search query
  const filteredData = data.filter(item =>
    Object.values(item).some(value =>
      value?.toString().toLowerCase().includes(searchQuery.toLowerCase())
    )
  );

  const getPriorityChipColor = (priority: string): string => {
    const colorMap: Record<string, string> = {
      High: '#ef4444',
      Medium: '#f59e0b',
      Low: '#10b981',
    };
    return colorMap[priority] || '#6b7280';
  };

  const handleOpenPress = (item: any) => {
    if (onPressOpen) {
      onPressOpen(item);
    }
  };

  const handleAction = (action: 'Approve' | 'Refer' | 'Reject', item: any) => {
    console.log(`${action} clicked for`, item.matCode || item.id || 'item');
    onAction(action, item);
  };

  const renderDefaultActions = (item: any) => {
    const actions = [];
    
    if (showActions.approve) {
      actions.push(
        <Button 
          key="approve"
          mode="contained" 
          buttonColor="#10b981" 
          textColor="white"
          onPress={() => handleAction("Approve", item)}
          style={styles.actionButton}
          compact
        >
          Approve
        </Button>
      );
    }
    
    if (showActions.refer) {
      actions.push(
        <Button 
          key="refer"
          mode="contained-tonal" 
          onPress={() => handleAction("Refer", item)}
          style={styles.actionButton}
          compact
        >
          Refer
        </Button>
      );
    }
    
    if (showActions.reject) {
      actions.push(
        <Button 
          key="reject"
          mode="contained" 
          buttonColor="#ef4444" 
          textColor="white"
          onPress={() => handleAction("Reject", item)}
          style={styles.actionButton}
          compact
        >
          Reject
        </Button>
      );
    }
    
    return actions;
  };

  const renderCustomActions = (item: any) => {
    return customActions.map((action, index) => (
      <Button
        key={`custom-${index}`}
        mode={action.mode || 'contained'}
        buttonColor={action.color}
        textColor={action.textColor}
        onPress={() => action.onPress(item)}
        style={styles.actionButton}
        compact
      >
        {action.label}
      </Button>
    ));
  };

  return (
    <PaperProvider>
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <Text variant="headlineMedium" style={styles.title}>
            {title}
          </Text>
          <View style={styles.searchContainer}>
            <Searchbar
              placeholder={searchPlaceholder}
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
                  {searchQuery ? 'No requests match your search' : 'No action requests available'}
                </Text>
              </Card.Content>
            </Card>
          ) : (
            filteredData.map((item, index) => (
                <Card key={item.id || index} style={styles.card} mode="elevated">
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
                      </View>
                    )}
                  />
                  <Card.Content>
                    <View style={styles.contentRow}>
                      <Text style={styles.label}>Material Code:</Text>
                      <Text style={styles.value}>{getLastSixChars(item.id) || 'N/A'}</Text>
                    </View>

                    <View style={styles.contentRow}>
                      <Text style={styles.label}>Description:</Text>
                      <Text style={styles.value} numberOfLines={2}>
                        {item.materialShortDescription || item.materialLongDescription || 'N/A'}
                      </Text>
                    </View>

                    <View style={styles.contentRow}>
                      <Text style={styles.label}>Type:</Text>
                      <Text style={styles.value}>{item.materialType || 'N/A'}</Text>
                    </View>

                    <View style={styles.contentRow}>
                      <Text style={styles.label}>Requested By:</Text>
                      <Text style={styles.value}>{item.enteredBy || 'N/A'}</Text>
                    </View>

                    <View style={styles.contentRow}>
                      <Text style={styles.label}>Request Date:</Text>
                      <Text style={styles.value}>{item.enteredOn || 'N/A'}</Text>
                    </View>

                    {/* Actions Row */}
                    <View style={styles.actionsRow}>
                      {customActions.length > 0
                        ? renderCustomActions(item)
                        : renderDefaultActions(item)}
                    </View>
                  </Card.Content>
                </Card>
              ))
          )}
        </ScrollView>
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
    maxWidth: 350,
    marginLeft: 16,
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
  cardSubtitle: {
    color: '#666',
    fontSize: 14
  },
  chip: {
    alignSelf: 'flex-start',
    marginTop: 4
  },
  chipText: {
    color: '#ffffff',
    fontWeight: '600'
  },
  actionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 16,
    gap: 8
  },
  actionButton: {
    flex: 1,
    marginHorizontal: 2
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
  cardActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  openButton: {
    marginRight: 8,
  },
  contentRow: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  label: {
    fontWeight: '600',
    color: '#374151',
    marginRight: 6,
  },
  value: {
    flex: 1,
    color: '#1f2937',
  }
});

export default ActionDataCard;