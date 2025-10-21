// src/pages/Home.jsx
import React, { useEffect, useState } from "react";
import { getCars } from "../api-services/carRequestService.js";
import {
  Box,
  Image,
  Text,
  SimpleGrid,
  Spinner,
  Center,
  Stack,
  Badge,
} from "@chakra-ui/react";

const Home = () => {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCars();
  }, []);

  const fetchCars = async () => {
    try {
      const data = await getCars(0, 6);
      setCars(data.content);
    } catch (error) {
      console.error("Failed to load cars:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <Center h="70vh">
        <Spinner size="xl" />
      </Center>
    );
  }

  return (
    <Box p={5}>
      <Text fontSize="3xl" mb={6} fontWeight="bold">
        Available Cars
      </Text>

      <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} spacing={6}>
        {cars?.map((car) => (
          <Box
            key={car.id}
            borderWidth="1px"
            borderRadius="2xl"
            overflow="hidden"
            shadow="md"
            _hover={{ shadow: "xl", transform: "scale(1.02)", transition: "0.3s" }}
          >
            <Image
              src={car.imageUrl}
              alt={car.name}
              objectFit="cover"
              w="100%"
              h="200px"
            />
            <Box p={4}>
              <Stack spacing={2}>
                <Text fontSize="xl" fontWeight="semibold">
                  {car.name}
                </Text>
                <Text color="gray.600">Register: {car.registerNumber}</Text>
                <Text color="gray.600">Gas Type: {car.gasType}</Text>
                <Text color="gray.600">Transmission: {car.transmission}</Text>
                <Badge
                  colorScheme={car.carStatus === "AVAILABLE" ? "green" : "red"}
                  fontSize="0.9em"
                  w="fit-content"
                >
                  {car.carStatus}
                </Badge>
              </Stack>
            </Box>
          </Box>
        ))}
      </SimpleGrid>
    </Box>
  );
};

export default Home;
