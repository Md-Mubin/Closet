'use client';
import { Box } from '@chakra-ui/react';
import { useEffect, useRef } from 'react';

const Loader = ({
  onComplete,
  isLoading,
}: {
  isLoading?: boolean;
  onComplete?: () => void;
}) => {
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    if (!isLoading || hasAnimatedRef.current) return;

    hasAnimatedRef.current = true;

    // fake animation time (e.g. 2.5s)
    const timer = setTimeout(() => {
      if (onComplete) onComplete();
    }, 2500);

    return () => clearTimeout(timer);
  }, [isLoading, onComplete]);

  if (!isLoading) return null; // don't render when done

  return (
    <Box
      w="100vw"
      h="100vh"
      display="flex"
      alignItems="center"
      justifyContent="center"
      bg="white"
      zIndex={9999}
      position="fixed"
      inset={0}
      top={0}
      left={0}
      right={0}
      bottom={0}>
      <Box
        display="flex"
        alignItems="center"
        justifyContent="center"
        flexDirection="column"
        px={{ base: 4, md: 0 }}>
        <Box
          w={{ base: '200px', md: '250px', lg: '300px' }}
          h={{ base: '200px', md: '250px', lg: '300px' }}
          display="flex"
          alignItems="center"
          justifyContent="center">
          <img
            src="/newLoadingWithoutBg.gif"
            alt="Loading"
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'contain',
            }}
          />
        </Box>
      </Box>
    </Box>
  );
};

export default Loader;
// 