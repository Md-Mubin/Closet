import { Box, FormControl, Grid, Text } from "@chakra-ui/react";
import React from "react";
import CheckoutInput from "./CheckoutInput";
import { useAppSelector } from "@/hooks";

const ShippingDetails = ({ formData, errors, handleChange }: any) => {
  const { display } = useAppSelector(state => state.builder);
  return (
    <>
      <Box>
        <Text fontWeight="500" mb={4}>
          SHIPPING DETAILS
        </Text>
        <Grid
          templateColumns="1fr"
          gap={3}
          w={{ base: "99%", md: display === 'sm' ? '99%' : "380px" }}
        >
          {Object.keys(formData).map(
            (key) =>
              key !== "shippingCost" && (
                <FormControl key={key} isInvalid={!!errors[key]}>
                  <CheckoutInput
                    name={key}
                    placeholder={key.charAt(0).toUpperCase() + key.slice(1)}
                    onChange={handleChange}
                    isInvalid={!!errors[key]}
                    error={errors[key]}
                  />
                </FormControl>
              )
          )}
        </Grid>
      </Box>
    </>
  );
};

export default ShippingDetails;
