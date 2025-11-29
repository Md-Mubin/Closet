import { Box } from "@chakra-ui/react";
import React from "react";
import ShoppingBagMobile from "./ShoppingBagMobile";
import PromoCodeDropdown from "./PromoCodeDropdown";


const ShoppingMobile = ({
  cartItems,
  total,
  couponCode,
  setCouponCode,
  applyCouponCode,
}: any) => {
  return (
    <>
      <Box display={{ base: "block", md: "none" }} mb="32px">
        <Box
          display="flex"
          justifyContent="center"
          alignItems="center"
          // h="100vh"
          // bg="#d6eee7"
        >
          <ShoppingBagMobile cartItems={cartItems} total={total} />
        </Box>
        <Box mt="20px">
          <PromoCodeDropdown
            couponCode={couponCode}
            setCouponCode={setCouponCode}
            applyCouponCode={applyCouponCode}
          />
        </Box>
      </Box>
    </>
  );
};

export default ShoppingMobile;
