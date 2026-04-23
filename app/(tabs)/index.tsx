import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Button,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Image
} from 'react-native';
import { Picker } from '@react-native-picker/picker';

type Currency = 'BRL' | 'USD' | 'EUR' | 'GBP';

type HistoryItem = {
  id: string;
  text: string;
};

const rates: Record<Currency, number> = {
  BRL: 1,
  USD: 5.0,
  EUR: 5.5,
  GBP: 6.3
};

const currencySymbols: Record<Currency, string> = {
  BRL: 'pt-BR',
  USD: 'en-US',
  EUR: 'de-DE',
  GBP: 'en-GB'
};

const currencyImages: Record<Currency, string> = {
  BRL: 'https://flagcdn.com/w80/br.png',
  USD: 'https://flagcdn.com/w80/us.png',
  EUR: 'https://flagcdn.com/w80/eu.png',
  GBP: 'https://flagcdn.com/w80/gb.png'
};

export default function Index() {
  const [value, setValue] = useState<string>('');
  const [fromCurrency, setFromCurrency] = useState<Currency>('BRL');
  const [toCurrency, setToCurrency] = useState<Currency>('USD');
  const [result, setResult] = useState<string | null>(null);
  const [history, setHistory] = useState<HistoryItem[]>([]);

  const convert = () => {
    const numericValue = parseFloat(value);

    if (!value || isNaN(numericValue)) {
      alert('Digite um valor válido');
      return;
    }

    if (fromCurrency === toCurrency) {
      alert('Moedas iguais');
      return;
    }

    const valueInBRL = numericValue * rates[fromCurrency];
    const converted = valueInBRL / rates[toCurrency];

    const formatted = new Intl.NumberFormat(currencySymbols[toCurrency], {
      style: 'currency',
      currency: toCurrency
    }).format(converted);

    setResult(formatted);

    const newHistory: HistoryItem = {
      id: Date.now().toString(),
      text: `${numericValue} ${fromCurrency} → ${formatted}`
    };

    setHistory((prev) => [newHistory, ...prev]);
  };

  const reset = () => {
    setValue('');
    setResult(null);
    setHistory([]);
  };

  const swap = () => {
    setFromCurrency(toCurrency);
    setToCurrency(fromCurrency);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Conversor de Moedas</Text>

      <TextInput
        style={styles.input}
        keyboardType="numeric"
        placeholder="Digite o valor"
        value={value}
        onChangeText={setValue}
      />

      <View style={styles.row}>
        <View style={styles.pickerContainer}>
          <Image source={{ uri: currencyImages[fromCurrency] }} style={styles.image} />
          <Picker
            selectedValue={fromCurrency}
            onValueChange={(itemValue) => setFromCurrency(itemValue as Currency)}
          >
            <Picker.Item label="BRL" value="BRL" />
            <Picker.Item label="USD" value="USD" />
            <Picker.Item label="EUR" value="EUR" />
            <Picker.Item label="GBP" value="GBP" />
          </Picker>
        </View>

        <TouchableOpacity onPress={swap} style={styles.swapBtn}>
          <Text style={{ color: '#fff' }}>⇄</Text>
        </TouchableOpacity>

        <View style={styles.pickerContainer}>
          <Image source={{ uri: currencyImages[toCurrency] }} style={styles.image} />
          <Picker
            selectedValue={toCurrency}
            onValueChange={(itemValue) => setToCurrency(itemValue as Currency)}
          >
            <Picker.Item label="BRL" value="BRL" />
            <Picker.Item label="USD" value="USD" />
            <Picker.Item label="EUR" value="EUR" />
            <Picker.Item label="GBP" value="GBP" />
          </Picker>
        </View>
      </View>

      <Button title="Converter" onPress={convert} />
      <Button title="Resetar" onPress={reset} color="red" />

      {result && <Text style={styles.result}>{result}</Text>}

      <Text style={styles.subtitle}>Histórico</Text>

      <FlatList
        data={history}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Text style={styles.history}>{item.text}</Text>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#121212'
  },
  title: {
    fontSize: 24,
    color: '#fff',
    marginBottom: 20,
    textAlign: 'center'
  },
  input: {
    backgroundColor: '#fff',
    padding: 10,
    borderRadius: 8,
    marginBottom: 20
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between'
  },
  pickerContainer: {
    flex: 1,
    backgroundColor: '#fff',
    margin: 5,
    borderRadius: 8
  },
  image: {
    width: 40,
    height: 30,
    alignSelf: 'center',
    marginTop: 5
  },
  swapBtn: {
    backgroundColor: '#6200ea',
    padding: 10,
    borderRadius: 50
  },
  result: {
    color: '#0f0',
    fontSize: 22,
    marginTop: 20,
    textAlign: 'center'
  },
  subtitle: {
    color: '#fff',
    marginTop: 20,
    fontSize: 18
  },
  history: {
    color: '#ccc',
    marginTop: 5
  }
});