"use client";
import { useAppSelector } from "@/hooks";
import { Flex, Text } from "@chakra-ui/react";
import React, { FC } from "react";

type CheckoutSubtotalType = {
  shippingCost?: any;
  subTotal?: any;
  total: any;
  basic: any;
  content: any;
};
const CheckoutSubtotal: FC<CheckoutSubtotalType> = ({
  subTotal,
  total,
  basic,
  content,
}) => {
  // const { data, isLoading } = useGetStoreQuery({});
  const { display } = useAppSelector((state) => state.builder);

  return (
    <>
      <Flex direction={"column"} gap={2}>
        <Flex justifyContent={"space-between"}>
          <Flex>
            <Text
              {...content?.cart?.subtotalHeaderCss}
              fontSize={{
                base: `${content?.cart?.subtotalHeaderCss?.fontSize?.base}px`,
                md:
                  display === "sm"
                    ? `${content?.cart?.subtotalHeaderCss?.fontSize?.base}px`
                    : `${content?.cart?.subtotalHeaderCss?.fontSize?.md}px`,
              }}
            >
              Subtotal
            </Text>
          </Flex>
          <Flex>
            <Text
              {...content?.cart?.subtotalContentCss}
              fontSize={{
                base: `${content?.cart?.subtotalContentCss?.fontSize?.base}px`,
                md:
                  display === "sm"
                    ? `${content?.cart?.subtotalContentCss?.fontSize?.base}px`
                    : `${content?.cart?.subtotalContentCss?.fontSize?.md}px`,
              }}
            >
              BDT {subTotal}
            </Text>
          </Flex>
        </Flex>
        <Flex justifyContent={"space-between"}>
          <Flex>
            <Text
              {...content?.cart?.deliveryHeaderCss}
              fontSize={{
                base: `${content?.cart?.deliveryHeaderCss?.fontSize?.base}px`,
                md:
                  display === "sm"
                    ? `${content?.cart?.deliveryHeaderCss?.fontSize?.base}px`
                    : `${content?.cart?.deliveryHeaderCss?.fontSize?.md}px`,
              }}
            >
              Delivery
            </Text>
          </Flex>
          <Flex>
            <Text
              {...content?.cart?.deliveryContentCss}
              fontSize={{
                base: `${content?.cart?.deliveryContentCss?.fontSize?.base}px`,
                md:
                  display === "sm"
                    ? `${content?.cart?.deliveryContentCss?.fontSize?.base}px`
                    : `${content?.cart?.deliveryContentCss?.fontSize?.md}px`,
              }}
            >
              BDT 120
            </Text>
          </Flex>
        </Flex>
        <Flex justifyContent={"space-between"}>
          <Flex>
            <Text
              {...content?.cart?.totalHeaderCss}
              fontSize={{
                base: `${content?.cart?.totalHeaderCss?.fontSize?.base}px`,
                md:
                  display === "sm"
                    ? `${content?.cart?.totalHeaderCss?.fontSize?.base}px`
                    : `${content?.cart?.totalHeaderCss?.fontSize?.md}px`,
              }}
            >
              TOTAL
            </Text>
          </Flex>
          <Flex>
            <Text fontWeight={"500"}>
              {/*NOTE: total and sub gives same amount */}
              BDT {total + 120}
              {/* BDT {total + DELIVERY_CHARGE} */}
            </Text>
          </Flex>
        </Flex>
      </Flex>
    </>
  );
};

export default CheckoutSubtotal;
