"use client";
import { FC, useState, useEffect } from "react";
import {
  Button,
  Grid,
  GridItem,
  Box,
  Text,
  Flex,
  FormControl,
  FormErrorMessage,
  Center,
  Spinner,
  Toast,
  useToast,
} from "@chakra-ui/react";
import {
  CheckoutInput,
  FinalStep,
  MangoCheckoutCartItem,
  PromoCodeDropdown,
  Steps,
} from "../index";

import ShoppingBagMobile from "./ShoppingBagMobile";
import MangoShipping from "./MangoShipping";
import ProductCartItems from "./ProductCartItems";
import DeliveryInfo from "./DeliveryInfo";
import Link from "next/link";
import ShoppingMobile from "./ShoppingMobile";
import FirstStepWrapper from "./FirstStepWrapper";
import ShippingDetails from "./ShippingDetails";
import ContinuePaySection from "./ContinuePaySection";
import CashDeliverySelection from "./CashDeliverySelection";
import SslBtn from "./SslBtn";
import { useAuth } from "@/components/library";
import { useAppSelector } from "@/hooks";
import { Footer, Header } from "@/commerce-components";

type MangoCheckoutProps = {
  content?: any;
  basic?: any;
  dataModel?: any;
  path?: any;
  data?: any;
};

const MangoGuestCheckout: FC<MangoCheckoutProps> = ({
  dataModel,
  content,
  path,
  // data,
  basic,
}) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState({
    name: "",
    surname: "",
    address: "",
    country: "",
    city: "",
    zip: "",
    email: "",
    phone: "",
    shippingCost: 60,
  });
  // const { data, isLoading } = useGetStoreQuery({});
  // console.log('shiop id::', data?.shop?._id);
  const { isLoggedIn } = useAuth();
  const toast = useToast();
  const [errors, setErrors] = useState<Record<string, string>>({});
  const steps = ["Shipping", "Payment", "Confirmation"];
  const [deliveryTime, setDeliveryTime] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("");
  // const datas = useAppSelector((state) => state.cart);
  const { cartItems, subTotal, total, vat } = useAppSelector(
    (state) => state.cart
  );

  // console.log("cartItems:", cartItems, "vattt", vat);
  useEffect(() => {
    setFormData((prev) => ({ ...prev, shippingCost: 60 }));
  }, []);

  const handleChange = (e: any) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    setErrors({ ...errors, [name]: "" });
  };

  const selectShippingMethod = (method: string, value: number) => {
    setFormData({ ...formData, shippingCost: value });
    calculateDeliveryTime(method);
  };

  const validateFields = () => {
    const newErrors: Record<string, string> = {};
    Object.keys(formData).forEach((key) => {
      if (
        formData[key as keyof typeof formData] === "" &&
        key !== "shippingCost"
      ) {
        newErrors[key] = "This field is required";
      }
    });
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const nextStep = () => {
    if (validateFields()) {
      setCurrentStep(currentStep + 1);
    }
  };
  const calculateDeliveryTime = (value: string) => {
    const today = new Date();
    const days = value === "Inside Dhaka" ? 2 : 6;
    const startDate = new Date(today);
    startDate.setDate(today.getDate());

    const startDateFormatted = startDate.toLocaleDateString("en-US", {
      weekday: "long",
      month: "short",
      day: "numeric",
    });

    const endDate = new Date(today);
    endDate.setDate(today.getDate() + days); // For a 7-day range (3 days + 6 days)

    const endDateFormatted = endDate.toLocaleDateString("en-US", {
      weekday: "long",
      month: "short",
      day: "numeric",
    });

    setDeliveryTime(`${startDateFormatted} - ${endDateFormatted}`);
  };

  useEffect(() => {
    setFormData((prev) => ({ ...prev, shippingCost: 60 }));
    calculateDeliveryTime("Inside Dhaka"); // Calculate delivery time on initial load
  }, []);
  // const [triggerVerifyCoupon, verifyCoupon] = useVerifyCouponMutation();
  const [couponCode, setCouponCode] = useState("");
  // const applyCouponCode = () => {
  // 	if (couponCode === '') {
  // 		return toast({
  // 			title: 'Input is empty!',
  // 			status: 'error',
  // 			duration: 3000,
  // 			isClosable: true,
  // 		});
  // 	}

  // 	triggerVerifyCoupon({
  // 		storeId: data?.shop?._id,
  // 		body: {
  // 			coupon: couponCode,
  // 		},
  // 	});
  // };
  // // If coupon is verified then this will call
  // useEffect(() => {
  // 	// guestTriggerCart({
  // 	// 	storeId: storeId,
  // 	// 	body: {
  // 	// 		coupon: couponCode,
  // 	// 		items: cartItems,
  // 	// 	},
  // 	// });

  // 	// triggerCart({
  // 	// 	body: { items: cartItems, discount: 0, shipping: 0 },
  // 	// 	path: 'orders/cart-total',
  // 	// });

  // 	if (verifyCoupon?.isError) {
  // 		toast({
  // 			title: 'Invalid coupon code!',
  // 			status: 'error',
  // 			duration: 3000,
  // 			isClosable: true,
  // 		});
  // 	}
  // }, [verifyCoupon, cartItems]);

  // const handlePayment = (val: string) => {
  // 	console.log('you clicked:', val);
  // 	setPaymentMethod(val);
  // };
  // //   if (!isLoggedIn)
  // //     return (
  // //       <Center flex={1} h="100vh">
  // //         <Text>You are not logged in</Text>
  // //       </Center>
  // //     );
  // if (isLoading)
  // 	return (
  // 		<Center flex={1} h='100vh'>
  // 			<Spinner size='xl' />
  // 		</Center>
  // 	);
  return (
    <>
      <Header />
      {/* px={{ base: 4, md: 6 }} */}
      <Box
        px={{ base: 4, md: 6 }}
        maxW={{ base: "480px", md: "600px", lg: "1100px" }}
        w="full"
        mx="auto"
        // bg="red.100"
      >
        <Steps
          currentStep={currentStep}
          setCurrentStep={setCurrentStep}
          steps={steps}
        />

        <ShoppingMobile
          cartItems={cartItems}
          total={total}
          couponCode={couponCode}
          setCouponCode={setCouponCode}
          // applyCouponCode={applyCouponCode}
        />
        {/* step 0 */}
        {currentStep === 0 && (
          <FirstStepWrapper>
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

            {/* this is cart items section */}
            <GridItem>
              <ProductCartItems
                couponCode={couponCode}
                setCouponCode={setCouponCode}
                // applyCouponCode={applyCouponCode}
                shippingCost={formData?.shippingCost}
                subTotal={subTotal}
                total={total}
                vat={vat}
                formData={formData}
                cartItems={cartItems}
                isBelowLg={false}
                currentStep={currentStep}
                // showConfrimBtn={showConfrimBtn}
              />
            </GridItem>
          </FirstStepWrapper>
        )}

        {/* step 1 */}
        <Box maxW={{ base: "480px", md: "600px", lg: "1000px" }}>
          {currentStep === 1 && (
            <Grid
              gridTemplateColumns={{ base: "1fr", lg: "1fr 0.4fr" }}
              gap={{ base: 8, lg: 20 }}
            >
              <GridItem>
                <Text fontWeight="500" mb={4} textTransform={"uppercase"}>
                  Shipping Information
                </Text>

                <Box>
                  <DeliveryInfo
                    formData={formData}
                    deliveryTime={deliveryTime}
                  />
                  <Box mt="40px">
                    <Text fontWeight="500" mb={4} textTransform={"uppercase"}>
                      SHIPPING METHOD
                    </Text>

                    <Flex flexDir={"column"} gap={4}>
                      <CashDeliverySelection
                        paymentMethod={paymentMethod}
                        // handlePayment={handlePayment}
                      />

                      <SslBtn
                        paymentMethod={paymentMethod}
                        // handlePayment={handlePayment}
                      />
                    </Flex>
                    {/* </Box> */}
                  </Box>
                </Box>
              </GridItem>
              <GridItem>
                <ProductCartItems
                  couponCode={couponCode}
                  setCouponCode={setCouponCode}
                  // applyCouponCode={applyCouponCode}
                  shippingCost={formData?.shippingCost}
                  subTotal={subTotal}
                  total={total}
                  // vat={vat}
                  cartItems={cartItems}
                  formData={formData}
                  isBelowLg={true}
                  currentStep={currentStep}
                  setCurrentStep={setCurrentStep}
                  paymentMethod={paymentMethod}
                />
              </GridItem>
            </Grid>
          )}
        </Box>

        <Box>
          {currentStep === 2 && (
            <Flex
              minH={{ base: "40vh" }}
              justifyContent={"center"}
              alignItems={"center"}
              // bg='red.100'
            >
              <Box mt="20px">
                <FinalStep />
              </Box>
            </Flex>
          )}
        </Box>
      </Box>
      <Footer />
    </>
  );
};

export default MangoGuestCheckout;
