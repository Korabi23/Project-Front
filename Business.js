import React, { useState, useRef, useEffect } from 'react'
import {
	View,
	Text,
	FlatList,
	Dimensions,
	ScrollView,
	TouchableOpacity,
	Image,
	Linking,
	Platform,
} from 'react-native'
import MaterialIcons from 'react-native-vector-icons/MaterialIcons'
const { width } = Dimensions.get('window')

export default function BusinessDetail({ route, navigation }) {
	const business = route?.params?.business || {
		name: '',
		rating: 0,
		reviews: 0,
		status: 'closed',
		description: '',
		location: '',
		distance: '',
		workingHours: {},
		images: [],
	}

	const [currentSlide, setCurrentSlide] = useState(0)
	const flatListRef = useRef(null)
	const [isOpen, setIsOpen] = useState(false)

	// ✅ Check if business is open based on current time
	useEffect(() => {
		if (business.workingHours) {
			const now = new Date()
			const days = [
				'sunday',
				'monday',
				'tuesday',
				'wednesday',
				'thursday',
				'friday',
				'saturday',
			]
			const today = days[now.getDay()]
			const todayHours = business.workingHours[today]

			if (todayHours?.open && todayHours?.close) {
				const parseTime = (t) => {
					const [time, modifier] = t.split(' ')
					let [hours, minutes] = time.split(':').map(Number)
					if (modifier === 'PM' && hours !== 12) hours += 12
					if (modifier === 'AM' && hours === 12) hours = 0
					return hours * 60 + (minutes || 0) // minutes since midnight
				}

				const nowMinutes = now.getHours() * 60 + now.getMinutes()
				const openMinutes = parseTime(todayHours.open)
				const closeMinutes = parseTime(todayHours.close)

				setIsOpen(nowMinutes >= openMinutes && nowMinutes <= closeMinutes)
			} else {
				setIsOpen(false)
			}
		}
	}, [business])

	const scrollToIndex = (index) => {
		flatListRef.current?.scrollToOffset({
			offset: index * width,
			animated: true,
		})
		setCurrentSlide(index)
	}

	return (
		<ScrollView style={{ flex: 1, backgroundColor: '#f9fafb' }}>
			{/* Carousel */}
			<View style={{ height: 320 }}>
				<FlatList
					ref={flatListRef}
					horizontal
					pagingEnabled
					showsHorizontalScrollIndicator={false}
					data={business.images || []}
					keyExtractor={(item, index) => index.toString()}
					onMomentumScrollEnd={(e) => {
						const index = Math.round(e.nativeEvent.contentOffset.x / width)
						setCurrentSlide(index)
					}}
					renderItem={({ item }) => (
						<View style={{ width, height: 320 }}>
							{item ? (
								typeof item === 'string' ? (
									<Image
										source={{ uri: item }}
										style={{ width: '100%', height: '100%' }}
									/>
								) : (
									<Image
										source={item}
										style={{ width: '100%', height: '100%' }}
									/>
								)
							) : (
								<View style={{ flex: 1, backgroundColor: '#ccc' }} />
							)}

							<View
								style={{
									position: 'absolute',
									inset: 0,
									backgroundColor: 'rgba(0,0,0,0.2)',
								}}
							/>
						</View>
					)}
				/>

				{/* Carousel dots */}
				<View
					style={{
						position: 'absolute',
						bottom: 20,
						left: 0,
						right: 0,
						flexDirection: 'row',
						justifyContent: 'center',
						gap: 8,
					}}
				>
					{(business.images || []).map((_, index) => (
						<View
							key={index}
							style={{
								width: 8,
								height: 8,
								borderRadius: 4,
								backgroundColor:
									index === currentSlide ? 'white' : 'rgba(255,255,255,0.5)',
							}}
						/>
					))}
				</View>

				{/* Back button */}
				<TouchableOpacity
					onPress={() => navigation.goBack()}
					style={{
						position: 'absolute',
						top: 40,
						left: 16,
						width: 40,
						height: 40,
						borderRadius: 20,
						backgroundColor: 'rgba(255,255,255,0.3)',
						justifyContent: 'center',
						alignItems: 'center',
					}}
				>
					<Text style={{ color: 'white', fontSize: 20 }}>←</Text>
				</TouchableOpacity>
			</View>

			{/* Business Info Card */}
			<View style={{ padding: 16 }}>
				<View
					style={{
						backgroundColor: 'white',
						borderRadius: 24,
						padding: 16,
						marginBottom: 16,
					}}
				>
					<Text style={{ fontSize: 24, fontWeight: 'bold', marginBottom: 8 }}>
						{business.name}
					</Text>

					{/* Rating */}
					<View style={{ flexDirection: 'row', alignItems: 'center' }}>
						{Array.from({ length: 5 }).map((_, i) => (
							<Text
								key={i}
								style={{
									color:
										i < Math.floor(business.rating) ? '#fbbf24' : '#e5e7eb',
									fontSize: 16,
								}}
							>
								★
							</Text>
						))}
						<Text style={{ marginLeft: 8, fontWeight: '600' }}>
							{business.rating}
						</Text>
						<Text style={{ marginLeft: 4, color: '#6b7280' }}>
							({business.reviews} reviews)
						</Text>
					</View>

					{/* Status (calculated from phone time) */}
					<View style={{ marginTop: 8 }}>
						<Text
							style={{
								color: isOpen ? '#10b981' : '#ef4444',
								fontWeight: '600',
							}}
						>
							{isOpen ? 'OPEN NOW' : 'CLOSED'}
						</Text>
					</View>

					<Text style={{ marginTop: 12, color: '#4b5563' }}>
						{business.description}
					</Text>
				</View>

				{/* Location */}
				{business.location && (
					<View
						style={{
							backgroundColor: 'white',
							borderRadius: 24,
							padding: 16,
							marginBottom: 16,
							flexDirection: 'row',
							alignItems: 'center',
						}}
					>
						<Text style={{ fontSize: 24, marginRight: 12 }}>
							{' '}
							<MaterialIcons
								name='location-on'
								size={24}
								color='#4B5563'
								style={{ marginRight: 12 }}
							/>
						</Text>
						<View>
							<Text style={{ fontWeight: '600' }}>Location</Text>
							<Text style={{ color: '#6b7280' }}>{business.location}</Text>
							{business.distance && (
								<Text style={{ color: '#9ca3af', fontSize: 12 }}>
									{business.distance}
								</Text>
							)}
						</View>
					</View>
				)}

				{/* Working hours */}
				{business.workingHours &&
					(() => {
						const daysOrder = [
							'monday',
							'tuesday',
							'wednesday',
							'thursday',
							'friday',
							'saturday',
							'sunday',
						]
						const hoursByDay = business.workingHours

						// Helper to compare two day objects
						const isSameHours = (a, b) =>
							a?.open === b?.open && a?.close === b?.close

						const weekdays = daysOrder.slice(0, 5)
						const saturday = daysOrder[5]
						const sunday = daysOrder[6]

						const firstWeekday = hoursByDay[weekdays[0]]
						const weekdaysSame = weekdays.every((d) =>
							isSameHours(hoursByDay[d], firstWeekday)
						)

						const saturdaySame = isSameHours(hoursByDay[saturday], firstWeekday)
						const sundaySame = isSameHours(hoursByDay[sunday], firstWeekday)

						const formatTime = (h) =>
							h?.open && h?.close ? `${h.open} - ${h.close}` : 'Closed'

						return (
							<View
								style={{
									backgroundColor: 'white',
									borderRadius: 24,
									padding: 16,
									marginBottom: 16,
									shadowColor: '#000',
									shadowOpacity: 0.05,
									shadowOffset: { width: 0, height: 2 },
									shadowRadius: 4,
									elevation: 2,
								}}
							>
								<View
									style={{
										flexDirection: 'row',
										alignItems: 'center',
										marginBottom: 12,
									}}
								>
									<View
										style={{
											width: 36,
											height: 36,
											borderRadius: 12,
											backgroundColor: '#F3F4F6',
											justifyContent: 'center',
											alignItems: 'center',
											marginRight: 12,
										}}
									>
										<Text style={{ fontSize: 20, color: '#4B5563' }}>
											<MaterialIcons
												name='schedule'
												size={20}
												color='#4B5563'
											/>
										</Text>
									</View>
									<Text
										style={{
											fontSize: 16,
											fontWeight: '600',
											color: '#111827',
										}}
									>
										Working Hours
									</Text>
								</View>

								<View style={{ marginTop: 4 }}>
									{weekdaysSame && saturdaySame && sundaySame ? (
										<View
											style={{
												flexDirection: 'row',
												justifyContent: 'space-between',
												marginBottom: 4,
											}}
										>
											<Text
												style={{
													color: '#6B7280',
													textTransform: 'capitalize',
													fontSize: 14,
												}}
											>
												Monday - Sunday
											</Text>
											<Text
												style={{
													fontWeight: '600',
													fontSize: 14,
													color: '#111827',
												}}
											>
												{formatTime(firstWeekday)}
											</Text>
										</View>
									) : (
										<>
											{weekdaysSame && (
												<View
													style={{
														flexDirection: 'row',
														justifyContent: 'space-between',
														marginBottom: 4,
													}}
												>
													<Text
														style={{
															color: '#6B7280',
															textTransform: 'capitalize',
															fontSize: 14,
														}}
													>
														Monday - Friday
													</Text>
													<Text
														style={{
															fontWeight: '600',
															fontSize: 14,
															color: '#111827',
														}}
													>
														{formatTime(firstWeekday)}
													</Text>
												</View>
											)}
											{!weekdaysSame &&
												weekdays.map((d) => (
													<View
														key={d}
														style={{
															flexDirection: 'row',
															justifyContent: 'space-between',
															marginBottom: 4,
														}}
													>
														<Text
															style={{
																color: '#6B7280',
																textTransform: 'capitalize',
																fontSize: 14,
															}}
														>
															{d}
														</Text>
														<Text
															style={{
																fontWeight: '600',
																fontSize: 14,
																color: '#111827',
															}}
														>
															{formatTime(hoursByDay[d])}
														</Text>
													</View>
												))}
											{!saturdaySame && (
												<View
													style={{
														flexDirection: 'row',
														justifyContent: 'space-between',
														marginBottom: 4,
													}}
												>
													<Text
														style={{
															color: '#6B7280',
															textTransform: 'capitalize',
															fontSize: 14,
														}}
													>
														Saturday
													</Text>
													<Text
														style={{
															fontWeight: '600',
															fontSize: 14,
															color: '#111827',
														}}
													>
														{formatTime(hoursByDay[saturday])}
													</Text>
												</View>
											)}
											{!sundaySame && (
												<View
													style={{
														flexDirection: 'row',
														justifyContent: 'space-between',
														marginBottom: 4,
													}}
												>
													<Text
														style={{
															color: '#6B7280',
															textTransform: 'capitalize',
															fontSize: 14,
														}}
													>
														Sunday
													</Text>
													<Text
														style={{
															fontWeight: '600',
															fontSize: 14,
															color: '#111827',
														}}
													>
														{formatTime(hoursByDay[sunday])}
													</Text>
												</View>
											)}
										</>
									)}
								</View>
							</View>
						)
					})()}

				{/* Action Buttons */}
				<View
					style={{
						flexDirection: 'row',
						justifyContent: 'space-between',
						gap: 12,
					}}
				>
					<TouchableOpacity
						style={{
							flex: 1,
							backgroundColor: '#111827',
							paddingVertical: 16,
							borderRadius: 16,
							justifyContent: 'center',
							alignItems: 'center',
						}}
						onPress={() => alert(`Calling ${business.name}`)}
					>
						<Text style={{ color: 'white', fontWeight: '600' }}>Call</Text>
					</TouchableOpacity>
					<TouchableOpacity
						style={{
							flex: 1,
							backgroundColor: '#f3f4f6',
							paddingVertical: 16,
							borderRadius: 16,
							justifyContent: 'center',
							alignItems: 'center',
						}}
						onPress={() => {
							if (business.location) {
								const locationQuery = encodeURIComponent(business.location)
								const url =
									Platform.OS === 'ios'
										? `http://maps.apple.com/?q=${locationQuery}`
										: `geo:0,0?q=${locationQuery}`

								Linking.openURL(url).catch(() =>
									alert('Unable to open maps for this location')
								)
							} else {
								alert('Location not available')
							}
						}}
					>
						<Text style={{ color: '#111827', fontWeight: '600' }}>
							Directions
						</Text>
					</TouchableOpacity>
				</View>
			</View>
		</ScrollView>
	)
}
