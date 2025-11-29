import { Flex, GridItem, Text } from "@chakra-ui/react";
import React from "react";
import MangoShipping from "./MangoShipping";
import ShippingDetails from "./ShippingDetails";
import ContinuePaySection from "./ContinuePaySection";


const FormSection = ({
  formData,
  selectShippingMethod,
  deliveryTime,
  errors,
  handleChange,
  nextStep,
}: any) => {
  return (
    <>
      <GridItem w="full">
        <Text fontWeight="500" mb={4}>
          SHIPPING
        </Text>
        <MangoShipping
          formData={formData}
          selectShippingMethod={selectShippingMethod}
        />
        {deliveryTime && (
          <Flex py="38px" gap="4px">
            <Text fontWeight="500" mb={4}>
              DELIVERY:
            </Text>
            <Text>{deliveryTime}</Text>
          </Flex>
        )}

        {/* Shipping details*/}
        <ShippingDetails
          formData={formData}
          errors={errors}
          handleChange={handleChange}
        />
        <ContinuePaySection nextStep={nextStep} />
      </GridItem>
    </>
  );
};

export default FormSection;
