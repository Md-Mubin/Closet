"use client";

import { Box, Button, Text, useToast } from "@chakra-ui/react";
import React, { useEffect } from "react";
import CheckoutSubtotal from "./CheckoutSubtotal";
import PromoCodeDropdown from "./PromoCodeDropdown";
import MangoCheckoutCartItem from "./MangoCheckoutCartItem";
import { useAppSelector } from "@/hooks";

const ProductCartItems = ({
  couponCode,
  setCouponCode,
  applyCouponCode,
  basic,
  content,
  // shippingCost,
  subTotal,
  total,
  vat,
  formData,
  cartItems,
  setCurrentStep,
  // isBelowLg,
  paymentMethod,
  currentStep,
}: any) => {
  const { display } = useAppSelector((state) => state.builder);
  return (
    <>
      <Box display={{ base: "none", md: display === "sm" ? "none" : "block" }}>
        <Text fontWeight="500" mb={4} textTransform={"uppercase"}>
          Your shipping bag
        </Text>
        <PromoCodeDropdown
          couponCode={couponCode}
          setCouponCode={setCouponCode}
          applyCouponCode={applyCouponCode}
        />
      </Box>
      {/* this is cart summary section */}
      <Box
        py={"30px"}
        // display={{ base: "none", md: "block" }}
      >
        <CheckoutSubtotal
          basic={basic}
          content={content}
          // shippingCost={formData.shippingCost}
          // subTotal={subTotal}
          total={total}
        />

        {currentStep == 1 && (
          <Box pt="12px">
            <Button
              borderRadius={"0"}
              w="full"
              bg="black"
              color="white"
              _hover={{ bg: "#333" }}
            >
              Confirm Order
            </Button>
          </Box>
        )}
      </Box>
      {/* items in total */}
      <Box display={{ base: "none", md: display === "sm" ? "none" : "block" }}>
        {cartItems?.length > 0 && (
          <Box textTransform={"uppercase"} fontWeight={"500"} mb="16px">
            Items ({cartItems?.length})
          </Box>
        )}
      </Box>
      {cartItems.length > 0 &&
        cartItems.map((item: any, i: number) => (
          <MangoCheckoutCartItem key={i} {...item} />
        ))}
    </>
  );
};

export default ProductCartItems;
