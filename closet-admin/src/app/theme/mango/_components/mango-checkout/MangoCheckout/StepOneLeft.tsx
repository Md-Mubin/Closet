import { Box, Flex, GridItem, Text } from "@chakra-ui/react";
import React from "react";
import DeliveryInfo from "./DeliveryInfo";
import CashDeliverySelection from "./CashDeliverySelection";
import SslBtn from "./SslBtn";

const StepOneLeft = ({
  formData,
  deliveryTime,
  paymentMethod,
  handlePayment,
}: any) => {
  return (
    <>
      <GridItem>
        <Text fontWeight="500" mb={4} textTransform={"uppercase"}>
          Shipping Information
        </Text>

        <Box>
          <DeliveryInfo formData={formData} deliveryTime={deliveryTime} />
          <Box mt="40px">
            <Text fontWeight="500" mb={4} textTransform={"uppercase"}>
              SHIPPING METHOD
            </Text>

            <Flex flexDir={"column"} gap={4}>
              <CashDeliverySelection
                paymentMethod={paymentMethod}
                handlePayment={handlePayment}
              />

              <SslBtn
                paymentMethod={paymentMethod}
                handlePayment={handlePayment}
              />
            </Flex>
            {/* </Box> */}
          </Box>
        </Box>
      </GridItem>
    </>
  );
};

export default StepOneLeft;
