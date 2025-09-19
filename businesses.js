import React, { useState } from 'react'
import {
	View,
	Text,
	ScrollView,
	TouchableOpacity,
	TextInput,
	FlatList,
	Image,
} from 'react-native'

import Ionicons from 'react-native-vector-icons/Ionicons' // 👈 import icon set

import antika from '../assets/restaurant_antika.jpg'
import afrimiAg from '../assets/afrimi_ag.jpg'
import gogajAg from '../assets/gogaj_ag.jpg'

export default function BiznesetScreen({ navigation }) {
	const [filter, setFilter] = useState('all')
	const [search, setSearch] = useState('')

	const businesses = [
		{
			id: 1,
			name: 'Bella Vista Restaurant',
			category: 'restaurant',
			location: 'Downtown, 123 Main St',
			rating: 4.8,
			description:
				'Authentic Italian cuisine with fresh ingredients and traditional recipes.',
			status: 'open',
			images: [
				require('../assets/restaurant_ambienti.jpg'),
				antika,
				afrimiAg,
				gogajAg,
			],
			workingHours: {
				monday: { open: '08:00 AM', close: '12:00 PM' },
				tuesday: { open: '08:00 AM', close: '12:00 PM' },
				wednesday: { open: '08:00 AM', close: '12:00 PM' },
				thursday: { open: '08:00 AM', close: '12:00 PM' },
				friday: { open: '08:00 AM', close: '12:00 PM' },
				saturday: { open: '09:00 AM', close: '11:00 PM' },
				sunday: { open: '10:00 AM', close: '10:00 PM' },
			},
		},
		{
			id: 2,
			name: 'TechFix Solutions',
			category: 'service',
			location: 'Tech District, 456 Oak Ave',
			rating: 4.6,
			description: 'Professional computer and smartphone repair services.',
			status: 'open',
			images: [
				require('../assets/restaurant_antika.jpg'),
				antika,
				afrimiAg,
				gogajAg,
			],
			workingHours: {
				monday: { open: '09:00 AM', close: '06:00 PM' },
				tuesday: { open: '09:00 AM', close: '06:00 PM' },
				wednesday: { open: '09:00 AM', close: '06:00 PM' },
				thursday: { open: '09:00 AM', close: '06:00 PM' },
				friday: { open: '09:00 AM', close: '06:00 PM' },
				saturday: { open: '10:00 AM', close: '04:00 PM' },
				sunday: { open: null, close: null }, // closed
			},
		},
		{
			id: 3,
			name: 'Gogaj Ag',
			category: 'service',
			location: 'Kompleksi GOGAJ 30000 Pejë, Kosovo',
			rating: 4.6,
			description:
				'33 Vite eksperiencë në shitje,cilësi dhe shërbim.Gogaj, çdo gjë për shtëpinë tuaj!',
			status: 'open',
			images: [require('../assets/gogaj_ag.jpg'), antika, afrimiAg, gogajAg],
			workingHours: {
				monday: { open: '08:30 AM', close: '05:00 PM' },
				tuesday: { open: '08:30 AM', close: '05:00 PM' },
				wednesday: { open: '08:30 AM', close: '05:00 PM' },
				thursday: { open: '08:30 AM', close: '05:00 PM' },
				friday: { open: '08:30 AM', close: '05:00 PM' },
				saturday: { open: '09:00 AM', close: '01:00 PM' },
				sunday: { open: null, close: null },
			},
		},
		{
			id: 4,
			name: 'Restaurant Antika',
			category: 'restaurant',
			location: 'Tech District, 456 Oak Ave',
			rating: 4.6,
			description: 'Traditional Balkan dishes served in a cozy atmosphere.',
			status: 'open',
			images: [
				require('../assets/restaurant_antika.jpg'),
				antika,
				afrimiAg,
				gogajAg,
			],
			workingHours: {
				monday: { open: '11:00 AM', close: '11:00 PM' },
				tuesday: { open: '11:00 AM', close: '11:00 PM' },
				wednesday: { open: '11:00 AM', close: '11:00 PM' },
				thursday: { open: '11:00 AM', close: '11:00 PM' },
				friday: { open: '11:00 AM', close: '12:00 AM' },
				saturday: { open: '11:00 AM', close: '12:00 AM' },
				sunday: { open: '12:00 PM', close: '10:00 PM' },
			},
		},
		{
			id: 5,
			name: 'Afrimi Ag',
			category: 'service',
			location: 'Tech District, 456 Oak Ave',
			rating: 4.6,
			description: 'Agricultural products and services for farmers.',
			status: 'open',
			images: [require('../assets/afrimi_ag.jpg'), antika, afrimiAg, gogajAg],
			workingHours: {
				monday: { open: '07:00 AM', close: '04:00 PM' },
				tuesday: { open: '07:00 AM', close: '04:00 PM' },
				wednesday: { open: '07:00 AM', close: '04:00 PM' },
				thursday: { open: '07:00 AM', close: '04:00 PM' },
				friday: { open: '07:00 AM', close: '04:00 PM' },
				saturday: { open: '08:00 AM', close: '02:00 PM' },
				sunday: { open: null, close: null },
			},
		},
	]

	const filteredBusinesses = businesses.filter((b) => {
		const matchesCategory = filter === 'all' || b.category === filter
		const matchesSearch =
			b.name.toLowerCase().includes(search.toLowerCase()) ||
			b.description.toLowerCase().includes(search.toLowerCase()) ||
			b.location.toLowerCase().includes(search.toLowerCase())
		return matchesCategory && matchesSearch
	})

	const renderBusinessCard = ({ item }) => (
		<TouchableOpacity
			style={{
				backgroundColor: 'white',
				borderRadius: 16,
				marginBottom: 16,
				shadowColor: '#000',
				shadowOpacity: 0.1,
				shadowRadius: 4,
				elevation: 2,
				overflow: 'hidden',
				padding: 12,
			}}
			onPress={() => navigation.navigate('BusinessDetail', { business: item })}
		>
			{/* Top Row: Image + Name + Rating + Status */}
			<View
				style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 4 }}
			>
				<Image
					source={item.images[0]}
					style={{ width: 60, height: 60, borderRadius: 12, marginRight: 12 }}
					resizeMode='cover'
				/>
				<View style={{ flex: 1 }}>
					<View
						style={{
							flexDirection: 'row',
							justifyContent: 'space-between',
							alignItems: 'center',
						}}
					>
						<Text style={{ fontWeight: '600', fontSize: 16 }}>{item.name}</Text>
						<View style={{ flexDirection: 'row', alignItems: 'center' }}>
							<Text style={{ fontSize: 14, color: '#facc15', marginRight: 8 }}>
								⭐ {item.rating}
							</Text>
							<Text
								style={{
									color: item.status === 'open' ? '#10b981' : '#ef4444',
									fontSize: 12,
									fontWeight: '500',
								}}
							>
								{item.status.toUpperCase()}
							</Text>
						</View>
					</View>
					<Text
						style={{
							marginTop: 2,
							fontSize: 12,
							color: '#6b7280',
							textTransform: 'capitalize',
						}}
					>
						{item.category}
					</Text>
				</View>
			</View>

			{/* Location */}
			<Text style={{ fontSize: 12, color: '#6b7280', marginBottom: 4 }}>
				{item.location}
			</Text>

			{/* Description */}
			<Text style={{ fontSize: 12, color: '#4b5563' }} numberOfLines={2}>
				{item.description}
			</Text>
		</TouchableOpacity>
	)

	return (
		<View style={{ flex: 1, backgroundColor: '#f9fafb', paddingTop: 40 }}>
			{/* Header with Back Button */}
			<View
				style={{
					flexDirection: 'row',
					alignItems: 'center',
					marginBottom: 12,
				}}
			>
				<TouchableOpacity
					onPress={() => navigation.navigate('Home')}
					style={{
						marginRight: 12,
						justifyContent: 'center',
						alignItems: 'center',
						width: 35,
						height: 35,
					}}
				>
					<Ionicons name='arrow-back' size={20} color='#000' />
					{/* 👈 Back arrow icon */}
				</TouchableOpacity>

				<Text style={{ fontSize: 24, fontWeight: 'bold' }}>Businesses</Text>
			</View>
			{/* Search Bar */}
			<View style={{ paddingHorizontal: 16, marginBottom: 12 }}>
				<TextInput
					placeholder='Search businesses...'
					style={{
						backgroundColor: '#f1f5f9',
						borderRadius: 12,
						padding: 10,
					}}
					value={search}
					onChangeText={setSearch}
				/>
			</View>
			{/* Category Filters (Horizontal Pills) */}
			<View style={{ height: 40, marginBottom: 5 }}>
				<ScrollView
					horizontal
					showsHorizontalScrollIndicator={false}
					contentContainerStyle={{
						alignItems: 'center',
						paddingHorizontal: 16,
					}}
				>
					{[
						{ label: 'All', value: 'all' },
						{ label: 'Restaurant', value: 'restaurant' },
						{ label: 'Service', value: 'service' },
						{ label: 'Retail', value: 'retail' },
						{ label: 'Health', value: 'health' },
						{ label: 'Entertainment', value: 'entertainment' },
					].map((cat) => (
						<TouchableOpacity
							key={cat.value}
							onPress={() => setFilter(cat.value)}
							style={{
								paddingHorizontal: 12,
								paddingVertical: 6,
								borderRadius: 14,
								marginRight: 8,
								backgroundColor: filter === cat.value ? '#e5e7eb' : '#f8fafc',
							}}
						>
							<Text
								style={{
									color: filter === cat.value ? '#111827' : '#000',
									fontSize: 12,
									fontWeight: filter === cat.value ? '600' : '400',
								}}
							>
								{cat.label}
							</Text>
						</TouchableOpacity>
					))}
				</ScrollView>
			</View>
			{/* Business List */}
			<FlatList
				data={filteredBusinesses}
				keyExtractor={(item) => item.id.toString()}
				renderItem={renderBusinessCard}
				contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 20 }}
			/>
		</View>
	)
}
