import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Card, Text, Chip, List } from 'react-native-paper';

// Utility for last 6 chars
export function getLastSixChars(id: string): string {
  if (!id) return "";
  return id.length > 6 ? id.slice(-6) : id;
}

interface BaseDataCardProps {
  item: any;
  actions?: React.ReactNode; // extra actions for ActionDataCard
}

const BaseDataCard: React.FC<BaseDataCardProps> = ({ item, actions }) => {
  const getPriorityChipColor = (priority: string): string => {
    const colorMap: Record<string, string> = {
      High: '#ef4444',
      Medium: '#f59e0b',
      Low: '#10b981',
    };
    return colorMap[priority] || '#6b7280';
  };

  return (
    <Card style={styles.card} mode="elevated">
      <Card.Title
        title={`MDM-${getLastSixChars(item.id)}`}
        titleStyle={styles.cardTitle}
        subtitle={item.approvedStatus || "PENDING"}
        subtitleStyle={styles.cardSubtitle}
      />
      <Card.Content>
        <List.Item title="Material Code" description={item.matCode || 'N/A'} />
        <List.Item title="Short Description" description={item.materialShortDescription || 'N/A'} />
        <List.Item title="Long Description" description={item.materialLongDescription || 'N/A'} />
        <List.Item title="Type" description={item.materialType || 'N/A'} />
        <List.Item
          title="Priority"
          right={() => (
            <Chip 
              style={[styles.chip, { backgroundColor: getPriorityChipColor(item.priority || 'Low') }]} 
              compact
              textStyle={styles.chipText}
            >
              {item.priority || 'Low'}
            </Chip>
          )}
        />
        <List.Item title="Requested By" description={item.enteredBy || 'N/A'} />
        <List.Item title="Request Date" description={item.enteredOn || 'N/A'} />

        {/* Extra Actions Row (only if passed) */}
        {actions && <View style={styles.actionsRow}>{actions}</View>}
      </Card.Content>
    </Card>
  );
};

const styles = StyleSheet.create({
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
  }
});

export default BaseDataCard;