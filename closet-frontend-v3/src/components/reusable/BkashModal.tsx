import { Box, Flex, Text } from '@chakra-ui/react';
import { X } from 'lucide-react';
import { InputField } from './InputField';

const BkashModal = ({ isOpen }: any) => {
	return (
		<Flex
			justify={'center'}
			align={'center'}
			h={'100dvh'}>
			<Box
				backgroundColor={'#fff'}
				w={{ base: '100%', lg: '800px' }}
				p={10}>
				{/* Header */}
				<Flex justify={'space-between'}>
					<Text
						fontWeight={'bold'}
						fontSize={'2xl'}>
						Payment With Bkash
					</Text>
					<button onClick={() => isOpen(false)}>
						<X size={20} />
					</button>
				</Flex>

				<Box marginTop={6}>
					{/* Account Details Section */}
					<Box>
						<Text
							fontWeight={'normal'}
							fontSize={'lg'}>
							Please complete your bKash payment at first, then fill up the form below. Also note
							that 1.85% bKash SEND MONEY cost will be added with net price. Total amount you need
							to send us at ৳1954.00
						</Text>
						<Flex
							marginTop={2}
							gap={4}
							align={'center'}>
							<Text
								fontWeight={'medium'}
								fontSize={'lg'}>
								Bkash Personal Number:
							</Text>
							<Text fontSize={'lg'}>01823234902</Text>
						</Flex>
					</Box>

					<Box marginTop={4}>
						<InputField
							label='Bkash Number'
							placeholder='017XXXXXXXX'
						/>
					</Box>

					<Box marginTop={4}>
						<InputField
							label='BKash Transaction ID'
							placeholder='8N8909HGD'
						/>
					</Box>
				</Box>
			</Box>
		</Flex>
	);
};

export default BkashModal;
