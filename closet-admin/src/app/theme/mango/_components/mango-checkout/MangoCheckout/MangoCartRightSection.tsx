import { Box, Button, Flex, Text } from "@chakra-ui/react";

import React, { FC } from "react";

import PromoCodeDropdown from "./PromoCodeDropdown";

import CheckoutSubtotal from "./CheckoutSubtotal";

type MangoCartRightSectionProps = {
  content: any;
  basic: any;
  // path: any;
  data: any;
  display?: any;
  cartItems?: any;
  subTotal?: any;
  total?: any;
};
type CartItem = {
  id: string;
  productId: string;
  image: string;
  name: string;
  price: number;
  vat: number;
  qty: number;
  variation: string;
};
const DELIVERY_CHARGE = 60;
const MangoCartRightSection: FC<MangoCartRightSectionProps> = ({
  content,
  // path,
  cartItems,
  subTotal,
  total,
  data,
  basic,
  display,
}) => {
  const totalAmount = cartItems.reduce(
    (acc: number, item: CartItem) => acc + item.price * item.qty,
    0
  );

  // console.log('dfsf', totalAmount, DELIVERY_CHARGE);
  return (
    <>
      <Box display={{ base: "none", md: display === "sm" ? "none" : "block" }}>
        <Text fontWeight="500" mb={4} textTransform={"uppercase"}>
          Your shipping bag
        </Text>
        <PromoCodeDropdown />
      </Box>
      {/* this is cart summary section */}
      <Box
        py={"30px"}
        // display={{ base: "none", md: "block" }}
      >
        <CheckoutSubtotal
          subTotal={subTotal}
          total={total}
          basic={basic}
          content={content}
        />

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
      </Box>
      {/* items in total */}
      <Box display={{ base: "none", md: display === "sm" ? "none" : "block" }}>
        {cartItems?.length > 0 && (
          <Box textTransform={"uppercase"} fontWeight={"500"} mb="16px">
            Items ({cartItems?.length})
          </Box>
        )}
      </Box>
      {/* {cartItems.length === 0 &&
        cartItems.map((item: any, i: number) => (
          <MangoCheckoutCartItem key={i} {...item} />
        ))} */}
    </>
  );
};

export default MangoCartRightSection;
