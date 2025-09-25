import { Stack } from 'expo-router'
import React, { useState } from 'react'
import { View } from 'react-native'
import { Button, TextInput, List, TouchableRipple } from 'react-native-paper'

type DropdownFieldProps = {
  label: string
  options: string[]
  value: string
  setValue: (val: string) => void
}

const DropdownField: React.FC<DropdownFieldProps> = ({ label, options, value, setValue }) => {
  const [expanded, setExpanded] = useState(false)

  return (
    <View style={{ marginBottom: 20 }}>
      {/* Dropdown-like TextInput */}
      <TouchableRipple onPress={() => setExpanded(!expanded)}>
        <View pointerEvents="none">
          <TextInput
            label={label}
            mode="outlined"
            value={value}
            right={<TextInput.Icon icon={expanded ? 'menu-up' : 'menu-down'} />}
          />
        </View>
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
          {options.map((opt, index) => (
            <TouchableRipple
              key={index}
              onPress={() => {
                setValue(opt)
                setExpanded(false)
              }}
            >
              <List.Item title={opt} />
            </TouchableRipple>
          ))}
        </View>
      )}
    </View>
  )
}

const FinanceScreen = () => {
  const [valuationClass, setValuationClass] = useState('')
  const [valueCategory, setValueCategory] = useState('')
  const [valuationType, setValuationType] = useState('')
  const [priceControl, setPriceControl] = useState('')

  return (
    <View style={{ padding: 20 }}>
        {/* <Stack.Screen options={{
            title: "Finance"
        }}/> */}
      <DropdownField
        label="Valuation Class"
        options={['Class A', 'Class B', 'Class C']}
        value={valuationClass}
        setValue={setValuationClass}
      />

      <DropdownField
        label="Value Category"
        options={['Category 1', 'Category 2', 'Category 3']}
        value={valueCategory}
        setValue={setValueCategory}
      />

      <DropdownField
        label="Valuation Type"
        options={['Type X', 'Type Y', 'Type Z']}
        value={valuationType}
        setValue={setValuationType}
      />

      <DropdownField
        label="Price Control"
        options={['Standard', 'Moving Average']}
        value={priceControl}
        setValue={setPriceControl}
      />

      <Button
        mode="contained"
        onPress={() =>
          console.log({
            valuationClass,
            valueCategory,
            valuationType,
            priceControl,
          })
        }
      >
        Submit
      </Button>
    </View>
  )
}

export default FinanceScreen