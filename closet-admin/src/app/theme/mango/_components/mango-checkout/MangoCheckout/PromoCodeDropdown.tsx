"use client";

import { useState } from "react";
import { SlArrowDown } from "react-icons/sl";
import {
  Box,
  Button,
  Icon,
  Input,
  Text,
  VStack,
  useDisclosure,
} from "@chakra-ui/react";
import { motion } from "framer-motion";
import { useAppSelector } from "@/hooks";

export default function PromoCodeDropdown({
  couponCode,
  setCouponCode,
  applyCouponCode,
}: any) {
  const { isOpen, onToggle } = useDisclosure();
  const handleCouponChange = (value: string) => {
    setCouponCode(value);
  };
  const { display } = useAppSelector((state) => state.builder);
  return (
    <Box
      width={{ base: "full", md: display === "sm" ? "full" : "full" }}
      border="1px solid #ccc"
      p={4}
    >
      <Text
        fontWeight="400"
        cursor="pointer"
        display="flex"
        justifyContent="space-between"
        alignItems="center"
        textTransform={"uppercase"}
        fontSize={"14px"}
        onClick={onToggle}
      >
        PROMOTIONAL CODE OR GIFT CARD
        <motion.div
          initial={{ rotate: 0 }}
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
        >
          <Icon color={"gray.600"} as={SlArrowDown} />
        </motion.div>
      </Text>
      <motion.div
        initial={{ height: 0, opacity: 0 }}
        animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        style={{ overflow: "hidden" }}
      >
        <VStack spacing={2} mt={4}>
          <Input
            borderRadius="0"
            py="22px"
            placeholder="Code or card"
            _placeholder={{ fontSize: "14px" }}
            _focus={{
              borderColor: "black",
              boxShadow: "none", // ✅ This will ensure no extra shadow on focus
            }}
            // borderWidth='1px' // ✅ Always set the border to 1px
            // borderColor={isInvalid ? 'red.400' : 'gray.300'}
            // _invalid={{
            // 	borderColor: 'red.400',
            // 	boxShadow: 'none', // ✅ This will remove the red bold effect in error state
            // }}
            onChange={(e) => handleCouponChange(e.target.value)}
          />
          <Button
            width="100%"
            variant="outline"
            borderRadius={"0"}
            onClick={applyCouponCode}
          >
            Apply
          </Button>
        </VStack>
      </motion.div>
    </Box>
  );
}
