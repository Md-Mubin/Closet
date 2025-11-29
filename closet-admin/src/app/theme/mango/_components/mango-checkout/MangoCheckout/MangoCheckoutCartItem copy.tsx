import { Box, Button, Flex, Heading, Image, Text } from "@chakra-ui/react";
import React from "react";
import ShoppingBagMobile from "./ShoppingBagMobile";
import { useAppDispatch } from "@/hooks";
import { addToCart, deleteOneFromCart } from "@/components/library";

const MangoCheckoutCartItem = ({
  productId,
  name,
  variantName,
  variantPrice,
  variantStock,
  variantId,
  vat,
  image,
  qty,
}: any) => {
  const dispatch = useAppDispatch();
  // const colors = useColors();
  /// Remove btn (handleRemove)
  // const handleRemove = () => {
  // 	dispatch(deleteSingleItemFromCart(variantId));
  // };
  const handleAdd = () => {
    dispatch(
      addToCart({
        item: {
          productId,
          name,
          variantName,
          variantPrice,
          variantStock,
          variantId,
          vat,
          image,
        },
      })
    );
  };

  // increase btn (qty)
  const handleRemoveOne = () => {
    dispatch(deleteOneFromCart(variantId));
  };
  return (
    <>
      <Flex w="full" gap={4} mb="1rem" display={{ base: "none", md: "flex" }}>
        <Box w="150px" h="140px">
          <Image src={image} h="full" w="full" objectFit="cover" alt="" />
        </Box>
        <Flex w="full" flexDir={"column"} alignItems={"space-between"}>
          <Flex alignItems={"center"} gap="20px">
            <Heading size="sm" color="#444" fontWeight={"500"}>
              {name.slice(0, 20)}...
            </Heading>

            <Text fontWeight={"500"} color="#444">
              BDT {variantPrice?.toLocaleString()}
            </Text>
          </Flex>
          <Box>
            <Text fontSize={"14px"}>Qty: {qty}</Text>
            <Text fontSize={"14px"}>Size: {variantName}</Text>
          </Box>
          <Box mt="auto">
            <Button
              onClick={handleRemoveOne}
              size="xs"
              variant="link"
              colorScheme="red"
            >
              Remove
            </Button>
          </Box>
        </Flex>
      </Flex>
    </>
  );
};

export default MangoCheckoutCartItem;
