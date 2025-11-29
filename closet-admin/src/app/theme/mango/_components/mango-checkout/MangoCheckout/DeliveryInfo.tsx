import { Box, Text, Icon, VStack } from "@chakra-ui/react";
import { CiDeliveryTruck } from "react-icons/ci";
import TextSmall from "./TextSmall";

const DeliveryInfo = ({ formData, deliveryTime }: any) => {
  return (
    <Box border="1px solid" borderColor="#ccc" p={4}>
      <VStack align="start" spacing={2}>
        <Box display="flex" alignItems="center" gap={2}>
          <CiDeliveryTruck size={28} />
          <Text fontWeight={"500"} fontSize={"14px"}>
            BDT {formData?.shippingCost}
          </Text>
        </Box>
        <Text fontWeight="bold" fontSize={"14px"}>
          DELIVERY:
          <Text as="span" fontWeight="normal" ml={"4px"}>
            {deliveryTime}
          </Text>
        </Text>
      </VStack>
      <Box pt="12px">
        <TextSmall>{formData?.name}</TextSmall>
        <TextSmall>
          {formData?.address} - {formData?.zip} {formData?.city},
          {formData?.country}
        </TextSmall>
        <TextSmall>{formData?.email}</TextSmall>
        <TextSmall>{formData?.phone}</TextSmall>
      </Box>
    </Box>
  );
};

export default DeliveryInfo;

// name: '',
// 		surname: '',
// 		address: '',
// 		country: '',
// 		city: '',
// 		zip: '',
// 		email: '',
// 		phone: '',
// 		shippingCost: 60,
