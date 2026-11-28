
import {
  Box,
  Container,
  Heading,
  Text,
  VStack,
  Button,
  Input,
  Link,
} from "@chakra-ui/react";

import { FiMail, FiLock, FiArrowRight } from "react-icons/fi";
import { Link as RouterLink } from "react-router";

const Login = () => {
  return (
    <Box
      minH="80vh"
      bg="gray.50"
      py={{ base: 12, md: 20 }}
      _dark={{ bg: "#080D1A" }}
    >
      <Container maxW="450px">
        <VStack
          align="stretch"
          gap={6}
          bg="white"
          p={{ base: 6, md: 10 }}
          borderRadius="2xl"
          borderWidth="1px"
          borderColor="gray.200"
          boxShadow="xl"
          _dark={{
            bg: "#111A2D",
            borderColor: "whiteAlpha.200",
          }}
        >
          <VStack gap={2} textAlign="center">
            <Heading
              fontSize="2xl"
              color="gray.900"
              _dark={{ color: "white" }}
            >
              Welcome Back!
            </Heading>

            <Text color="gray.500" fontSize="sm">
              Sign in to your My Photo Studio account.
            </Text>
          </VStack>

          <Box>
            <Text fontWeight="semibold" fontSize="sm" mb={2}>
              Email Address
            </Text>

            <Input
              type="email"
              placeholder="Enter your email"
              size="lg"
            />
          </Box>

          <Box>
            <Text fontWeight="semibold" fontSize="sm" mb={2}>
              Password
            </Text>

            <Input
              type="password"
              placeholder="Enter your password"
              size="lg"
            />
          </Box>

          <Link
            href="/forgot-password"
            textAlign="right"
            color="#7457F5"
            fontSize="sm"
          >
            Forgot Password?
          </Link>

          <Button
            bg="#7457F5"
            color="white"
            size="lg"
            _hover={{ bg: "#6043DF" }}
          >
            Sign In
            <FiArrowRight />
          </Button>

          <Text
            textAlign="center"
            fontSize="sm"
            color="gray.500"
          >
            Don't have an account?{" "}
            <Link
              asChild
              color="#7457F5"
              fontWeight="bold"
            >
              <RouterLink to="/register">
                Create Account
              </RouterLink>
            </Link>
          </Text>
        </VStack>
      </Container>
    </Box>
  );
};

export default Login;
