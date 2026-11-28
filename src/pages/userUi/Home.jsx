
import {
  Box,
  Container,
  Flex,
  Heading,
  Text,
  Button,
  VStack,
  HStack,
  SimpleGrid,
} from "@chakra-ui/react";

import {
  FiArrowRight,
  FiPlay,
  FiCamera,
  FiImage,
  FiVideo,
  FiCheckCircle,
} from "react-icons/fi";

const Home = () => {
  return (
    <Box>
      {/* HERO SECTION */}
      <Box
        bg="gray.50"
        _dark={{ bg: "#080D1A" }}
        py={{ base: 20, md: 32 }}
        overflow="hidden"
      >
        <Container maxW="1200px">
          <Flex
            direction={{ base: "column", lg: "row" }}
            align="center"
            justify="space-between"
            gap={12}
          >
            <VStack
              align="start"
              maxW="650px"
              gap={6}
            >
              <HStack
                bg="purple.50"
                color="#7457F5"
                px={4}
                py={2}
                borderRadius="full"
                _dark={{ bg: "whiteAlpha.100" }}
              >
                <FiCamera />
                <Text fontSize="xs" fontWeight="bold">
                  YOUR PHOTOGRAPHY WORKSPACE
                </Text>
              </HStack>

              <Heading
                fontSize={{ base: "4xl", md: "6xl" }}
                lineHeight="1.1"
                fontWeight="extrabold"
                color="gray.900"
                _dark={{ color: "white" }}
              >
                Everything Your Photography Business Needs.
              </Heading>

              <Text
                fontSize={{ base: "md", md: "lg" }}
                color="gray.600"
                lineHeight="1.8"
                _dark={{ color: "gray.400" }}
              >
                Create beautiful digital albums, manage photo
                selections, deliver videos and grow your
                photography business with one powerful platform.
              </Text>

              <HStack
                gap={4}
                flexWrap="wrap"
              >
                <Button
                  bg="#7457F5"
                  color="white"
                  size="lg"
                  _hover={{ bg: "#6043DF" }}
                >
                  Get Started
                  <FiArrowRight />
                </Button>

                <Button
                  variant="outline"
                  size="lg"
                  borderColor="gray.300"
                  _dark={{ borderColor: "whiteAlpha.300" }}
                >
                  <FiPlay />
                  Explore Platform
                </Button>
              </HStack>

              <HStack gap={2} flexWrap="wrap">
                <FiCheckCircle color="#7457F5" />
                <Text
                  fontSize="sm"
                  color="gray.500"
                  _dark={{ color: "gray.400" }}
                >
                  Built for photographers and creative studios
                </Text>
              </HStack>
            </VStack>

            {/* HERO VISUAL */}
            <Box
              w="100%"
              maxW="460px"
              minH="350px"
              bg="white"
              borderRadius="3xl"
              borderWidth="1px"
              borderColor="gray.200"
              boxShadow="2xl"
              p={6}
              _dark={{
                bg: "#111A2D",
                borderColor: "whiteAlpha.200",
              }}
            >
              <VStack align="stretch" gap={5}>
                <Flex justify="space-between" align="center">
                  <Heading
                    fontSize="lg"
                    color="gray.900"
                    _dark={{ color: "white" }}
                  >
                    Your Studio
                  </Heading>

                  <Box
                    bg="purple.50"
                    color="#7457F5"
                    p={2}
                    borderRadius="lg"
                    _dark={{ bg: "whiteAlpha.100" }}
                  >
                    <FiCamera size={20} />
                  </Box>
                </Flex>

                <SimpleGrid columns={2} gap={4}>
                  {[
                    {
                      title: "Digital Albums",
                      icon: FiImage,
                      count: "Albums",
                    },
                    {
                      title: "Photo Selection",
                      icon: FiCamera,
                      count: "Selections",
                    },
                    {
                      title: "Video Delivery",
                      icon: FiVideo,
                      count: "Videos",
                    },
                    {
                      title: "Client Galleries",
                      icon: FiPlay,
                      count: "Galleries",
                    },
                  ].map((item) => {
                    const Icon = item.icon;

                    return (
                      <Box
                        key={item.title}
                        bg="gray.50"
                        p={4}
                        borderRadius="xl"
                        _dark={{ bg: "#080D1A" }}
                      >
                        <Icon size={24} color="#7457F5" />

                        <Text
                          mt={4}
                          fontWeight="bold"
                          fontSize="sm"
                          color="gray.800"
                          _dark={{ color: "white" }}
                        >
                          {item.title}
                        </Text>

                        <Text
                          fontSize="xs"
                          color="gray.500"
                          mt={1}
                          _dark={{ color: "gray.400" }}
                        >
                          Manage your {item.count.toLowerCase()}
                        </Text>
                      </Box>
                    );
                  })}
                </SimpleGrid>

                <Box
                  bg="#7457F5"
                  color="white"
                  p={4}
                  borderRadius="xl"
                >
                  <Text fontWeight="bold">
                    Your creative workspace
                  </Text>
                  <Text fontSize="xs" opacity={0.85} mt={1}>
                    Everything in one place.
                  </Text>
                </Box>
              </VStack>
            </Box>
          </Flex>
        </Container>
      </Box>
    </Box>
  );
};

export default Home;
