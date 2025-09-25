import React, { useState } from 'react';
import { View } from 'react-native';
import { Button, TextInput, List, TouchableRipple } from 'react-native-paper';
import { Stack, useLocalSearchParams } from 'expo-router';
import { MaterialData } from '@/context/AuthContext';

const MDMReviewer = () => {
  const params = useLocalSearchParams();
  const { item } = params;

  // Parse the MaterialData object from query param
  let parsedItem: MaterialData | null = null;
  try {
    if (typeof item === 'string') {
      parsedItem = JSON.parse(item) as MaterialData;
    }
  } catch (error) {
    console.error('Error parsing item:', error);
  }

  const [expanded, setExpanded] = useState(false);
  const [selectedValue, setSelectedValue] = useState('');

  const reviewers = ['Reviewer 1', 'Reviewer 2', 'Reviewer 3'];

  return (
    <View style={{ padding: 20 }}>

      {/* Show request details */}
      {parsedItem ? (
        <View style={{ marginBottom: 16 }}>
          <List.Item
            title={`Material Code: ${parsedItem.matCode}`}
            description={`Plant: ${parsedItem.plant} | Department: ${parsedItem.department}`}
          />
          <List.Item
            title={`Short Description`}
            description={parsedItem.materialShortDescription || 'N/A'}
          />
          <List.Item
            title={`Long Description`}
            description={parsedItem.materialLongDescription || 'N/A'}
          />
          <List.Item
            title={`Request Type`}
            description={parsedItem.reqType || parsedItem.mode || 'N/A'}
          />
          <List.Item
            title={`Requested By`}
            description={`${parsedItem.enteredBy || 'N/A'} on ${parsedItem.enteredOn || 'N/A'}`}
          />
          <List.Item
            title={`Status`}
            description={parsedItem.approveStatus || 'N/A'}
          />
        </View>
      ) : (
        <View style={{ marginBottom: 16 }}>
          <List.Item
            title="No item data found"
            description="Unable to load request details"
          />
        </View>
      )}

      {/* Dropdown-like field */}
      <TouchableRipple onPress={() => setExpanded(!expanded)}>
        <TextInput
          label="Select Reviewer"
          mode="outlined"
          value={selectedValue}
          editable={false}
          right={<TextInput.Icon icon={expanded ? 'menu-up' : 'menu-down'} />}
        />
      </TouchableRipple>

      {/* Expanding list */}
      {expanded && (
        <View
          style={{
            borderWidth: 1,
            borderColor: '#ccc',
            borderRadius: 4,
            marginTop: -2,
            backgroundColor: 'white',
            overflow: 'hidden',
          }}
        >
          {reviewers.map((reviewer, index) => (
            <TouchableRipple
              key={index}
              onPress={() => {
                setSelectedValue(reviewer);
                setExpanded(false);
              }}
            >
              <List.Item title={reviewer} />
            </TouchableRipple>
          ))}
        </View>
      )}

      <Button
        style={{ marginTop: 20 }}
        mode="contained"
        onPress={() => {
          console.log('Selected Reviewer:', selectedValue, 'for item:', parsedItem);
          // TODO: Send to backend
        }}
        disabled={!selectedValue}
      >
        Submit
      </Button>
    </View>
  );
};

export default MDMReviewer;