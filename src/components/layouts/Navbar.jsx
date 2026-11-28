
import { useEffect, useState } from "react";
import {
  Box,
  Flex,
  HStack,
  VStack,
  Text,
  Button,
  Link as ChakraLink,
} from "@chakra-ui/react";

import {
  Link as RouterLink,
  useLocation,
} from "react-router";

import { useTheme } from "next-themes";

import {
  FiCamera,
  FiSun,
  FiMoon,
  FiMenu,
  FiX,
  FiArrowUpRight,
  FiChevronRight,
  FiInstagram,
} from "react-icons/fi";

const navLinks = [
  { label: "Platform", href: "/#platform" },
  { label: "Products", href: "/#products" },
  { label: "For Studios", href: "/#studios" },
  { label: "Pricing", href: "/#pricing" },
  { label: "Resources", href: "/#resources" },
];

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const { theme, setTheme } = useTheme();
  const location = useLocation();

  const isDark = theme === "dark";

  const closeMenu = () => setMenuOpen(false);

  const toggleTheme = () => {
    setTheme(isDark ? "light" : "dark");
  };

  // Close drawer when route changes and support Escape key.
  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        closeMenu();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const isActive = (href) => {
    const [path, hash] = href.split("#");

    return (
      location.pathname === path &&
      location.hash === `#${hash}`
    );
  };

  const navLinkStyles = {
    fontSize: "sm",
    fontWeight: "medium",
    color: "gray.600",
    transition: "all 0.2s ease",
    position: "relative",
    _dark: {
      color: "gray.300",
    },
    _hover: {
      color: "#7457F5",
      textDecoration: "none",
    },
  };

  return (
    <>
      {/* NAVBAR */}
      <Box
        as="header"
        position="sticky"
        top="0"
        zIndex="1000"
        bg="white"
        borderBottomWidth="1px"
        borderColor="gray.200"
        boxShadow="sm"
        _dark={{
          bg: "#0B1020",
          borderColor: "whiteAlpha.200",
        }}
      >
        <Box
          maxW="1440px"
          mx="auto"
          px={{ base: 4, sm: 6, md: 8, xl: 12 }}
        >
          <Flex
            minH={{ base: "68px", md: "78px" }}
            align="center"
            justify="space-between"
            gap={3}
          >
            {/* BRAND */}
            <ChakraLink
              asChild
              flexShrink={0}
              _hover={{ textDecoration: "none" }}
            >
              <RouterLink to="/">
                <HStack gap={{ base: 2, md: 3 }}>
                  <Flex
                    w={{ base: "40px", md: "44px" }}
                    h={{ base: "40px", md: "44px" }}
                    align="center"
                    justify="center"
                    bg="#7457F5"
                    color="white"
                    borderRadius="xl"
                    flexShrink={0}
                  >
                    <FiCamera size={22} />
                  </Flex>

                  <Box>
                    <Text
                      fontSize={{ base: "sm", md: "md" }}
                      fontWeight="extrabold"
                      letterSpacing="tight"
                      color="gray.900"
                      lineHeight="1.2"
                      _dark={{ color: "white" }}
                    >
                      MY PHOTO STUDIO
                    </Text>

                    <Text
                      fontSize="9px"
                      fontWeight="semibold"
                      letterSpacing="1.2px"
                      color="gray.500"
                      mt={1}
                      display={{ base: "none", sm: "block" }}
                      _dark={{ color: "gray.400" }}
                    >
                      YOUR PHOTOGRAPHY WORKSPACE
                    </Text>
                  </Box>
                </HStack>
              </RouterLink>
            </ChakraLink>

            {/* DESKTOP NAVIGATION */}
            <HStack
              display={{ base: "none", lg: "flex" }}
              gap={{ lg: 5, xl: 8 }}
            >
              {navLinks.map((item) => (
                <ChakraLink
                  key={item.label}
                  asChild
                  {...navLinkStyles}
                  color={
                    isActive(item.href)
                      ? "#7457F5"
                      : undefined
                  }
                >
                  <RouterLink to={item.href}>
                    {item.label}
                  </RouterLink>
                </ChakraLink>
              ))}
            </HStack>

            {/* RIGHT ACTIONS */}
            <HStack gap={2}>
              {/* DESKTOP THEME TOGGLE */}
              <Button
                variant="ghost"
                size="sm"
                onClick={toggleTheme}
                aria-label="Toggle theme"
                borderRadius="lg"
                color="gray.700"
                _dark={{ color: "gray.200" }}
                _hover={{
                  bg: "gray.100",
                  _dark: { bg: "whiteAlpha.100" },
                }}
              >
                {isDark ? (
                  <FiSun size={19} />
                ) : (
                  <FiMoon size={19} />
                )}
              </Button>

              {/* DESKTOP AUTH */}
              <HStack
                display={{ base: "none", md: "flex" }}
                gap={3}
              >
                <ChakraLink
                  asChild
                  fontSize="sm"
                  fontWeight="semibold"
                  color="gray.700"
                  _dark={{ color: "gray.200" }}
                  _hover={{
                    color: "#7457F5",
                    textDecoration: "none",
                  }}
                >
                  <RouterLink to="/login">
                    Sign in
                  </RouterLink>
                </ChakraLink>

                <ChakraLink
                  asChild
                  display="inline-flex"
                  alignItems="center"
                  gap={2}
                  bg="#7457F5"
                  color="white"
                  fontWeight="semibold"
                  fontSize="sm"
                  px={4}
                  py={2.5}
                  borderRadius="lg"
                  transition="all 0.2s"
                  _hover={{
                    bg: "#6043DF",
                    textDecoration: "none",
                    transform: "translateY(-1px)",
                  }}
                >
                  <RouterLink to="/register">
                    Get Started
                    <FiArrowUpRight size={16} />
                  </RouterLink>
                </ChakraLink>
              </HStack>

              {/* MOBILE MENU BUTTON */}
              <Button
                display={{ base: "inline-flex", lg: "none" }}
                variant="outline"
                size="sm"
                w="42px"
                h="42px"
                p={0}
                onClick={() => setMenuOpen(true)}
                aria-label="Open navigation menu"
                aria-expanded={menuOpen}
                aria-controls="mobile-navigation"
                borderColor="gray.300"
                borderRadius="xl"
                _dark={{
                  borderColor: "whiteAlpha.300",
                  color: "white",
                }}
              >
                <FiMenu size={21} />
              </Button>
            </HStack>
          </Flex>
        </Box>
      </Box>

      {/* MOBILE DRAWER OVERLAY */}
      <Box
        position="fixed"
        inset="0"
        zIndex="1100"
        bg="black"
        opacity={menuOpen ? 0.55 : 0}
        visibility={menuOpen ? "visible" : "hidden"}
        pointerEvents={menuOpen ? "auto" : "none"}
        transition="opacity 0.3s ease, visibility 0.3s ease"
        onClick={closeMenu}
        aria-hidden="true"
      />

      {/* RIGHT SIDE DRAWER */}
      <Box
        id="mobile-navigation"
        position="fixed"
        top="0"
        right="0"
        bottom="0"
        zIndex="1101"
        w="min(88vw, 390px)"
        h="100dvh"
        bg="white"
        color="gray.900"
        boxShadow="-15px 0 50px rgba(0,0,0,0.15)"
        transform={
          menuOpen ? "translateX(0)" : "translateX(100%)"
        }
        transition="transform 0.35s cubic-bezier(0.22, 1, 0.36, 1)"
        visibility={menuOpen ? "visible" : "hidden"}
        display={{ base: "flex", lg: "none" }}
        flexDirection="column"
        overflowY="auto"
        _dark={{
          bg: "#101629",
          color: "white",
        }}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
      >
        {/* DRAWER HEADER */}
        <Flex
          align="center"
          justify="space-between"
          px={5}
          py={5}
          borderBottomWidth="1px"
          borderColor="gray.200"
          flexShrink={0}
          _dark={{ borderColor: "whiteAlpha.200" }}
        >
          <HStack gap={3}>
            <Flex
              w="42px"
              h="42px"
              align="center"
              justify="center"
              bg="#7457F5"
              color="white"
              borderRadius="xl"
            >
              <FiCamera size={22} />
            </Flex>

            <Box>
              <Text
                fontSize="sm"
                fontWeight="extrabold"
                letterSpacing="tight"
              >
                MY PHOTO STUDIO
              </Text>
              <Text
                fontSize="9px"
                color="gray.500"
                fontWeight="semibold"
                letterSpacing="1px"
                mt={1}
                _dark={{ color: "gray.400" }}
              >
                YOUR PHOTOGRAPHY WORKSPACE
              </Text>
            </Box>
          </HStack>

          <Button
            variant="ghost"
            w="40px"
            h="40px"
            minW="40px"
            p={0}
            borderRadius="full"
            onClick={closeMenu}
            aria-label="Close navigation menu"
            color="gray.600"
            _dark={{ color: "gray.200" }}
            _hover={{
              bg: "gray.100",
              _dark: { bg: "whiteAlpha.100" },
            }}
          >
            <FiX size={22} />
          </Button>
        </Flex>

        {/* DRAWER CONTENT */}
        <VStack
          align="stretch"
          gap={0}
          px={5}
          py={6}
          flex="1"
        >
          <Text
            fontSize="xs"
            fontWeight="bold"
            color="gray.400"
            letterSpacing="1.5px"
            mb={4}
          >
            MENU
          </Text>

          {/* NAV LINKS */}
          <VStack align="stretch" gap={2}>
            {navLinks.map((item, index) => (
              <ChakraLink
                key={item.label}
                asChild
                display="flex"
                alignItems="center"
                justifyContent="space-between"
                px={4}
                py={4}
                borderRadius="xl"
                fontSize="md"
                fontWeight="semibold"
                color={
                  isActive(item.href)
                    ? "#7457F5"
                    : "gray.700"
                }
                bg={
                  isActive(item.href)
                    ? "purple.50"
                    : "transparent"
                }
                _dark={{
                  color: isActive(item.href)
                    ? "#A99AFF"
                    : "gray.200",
                  bg: isActive(item.href)
                    ? "whiteAlpha.100"
                    : "transparent",
                }}
                _hover={{
                  bg: "purple.50",
                  color: "#7457F5",
                  textDecoration: "none",
                  _dark: {
                    bg: "whiteAlpha.100",
                    color: "#A99AFF",
                  },
                }}
              >
                <RouterLink
                  to={item.href}
                  onClick={closeMenu}
                >
                  <Flex align="center" justify="space-between">
                    <HStack gap={3}>
                      <Text
                        fontSize="xs"
                        color="gray.400"
                        fontWeight="medium"
                      >
                        0{index + 1}
                      </Text>
                      {item.label}
                    </HStack>
                    <FiChevronRight size={17} />
                  </Flex>
                </RouterLink>
              </ChakraLink>
            ))}
          </VStack>

          {/* THEME SETTING */}
          <Flex
            align="center"
            justify="space-between"
            mt={8}
            px={4}
            py={4}
            borderWidth="1px"
            borderColor="gray.200"
            borderRadius="xl"
            _dark={{ borderColor: "whiteAlpha.200" }}
          >
            <HStack gap={3}>
              {isDark ? (
                <FiMoon size={19} />
              ) : (
                <FiSun size={19} />
              )}
              <Text fontSize="sm" fontWeight="medium">
                {isDark ? "Dark appearance" : "Light appearance"}
              </Text>
            </HStack>

            <Button
              size="sm"
              variant="outline"
              borderRadius="lg"
              onClick={toggleTheme}
              borderColor="gray.300"
              _dark={{ borderColor: "whiteAlpha.300" }}
            >
              Switch
            </Button>
          </Flex>

          {/* AUTH ACTIONS */}
          <Box mt={8}>
            <Text
              fontSize="xs"
              fontWeight="bold"
              color="gray.400"
              letterSpacing="1.5px"
              mb={4}
            >
              GET STARTED
            </Text>

            <VStack align="stretch" gap={3}>
              <ChakraLink
                asChild
                display="flex"
                alignItems="center"
                justifyContent="center"
                py={3.5}
                borderWidth="1px"
                borderColor="gray.200"
                borderRadius="xl"
                fontWeight="semibold"
                color="gray.800"
                _dark={{
                  borderColor: "whiteAlpha.200",
                  color: "white",
                }}
                _hover={{
                  textDecoration: "none",
                  borderColor: "#7457F5",
                }}
              >
                <RouterLink
                  to="/login"
                  onClick={closeMenu}
                >
                  Sign in to your account
                </RouterLink>
              </ChakraLink>

              <ChakraLink
                asChild
                display="flex"
                alignItems="center"
                justifyContent="center"
                gap={2}
                py={3.5}
                bg="#7457F5"
                color="white"
                borderRadius="xl"
                fontWeight="bold"
                boxShadow="0 8px 20px rgba(116,87,245,0.25)"
                _hover={{
                  bg: "#6043DF",
                  textDecoration: "none",
                  transform: "translateY(-1px)",
                }}
              >
                <RouterLink
                  to="/register"
                  onClick={closeMenu}
                >
                  Create your free account
                  <FiArrowUpRight size={18} />
                </RouterLink>
              </ChakraLink>
            </VStack>
          </Box>
        </VStack>

        {/* DRAWER FOOTER */}
        <Box
          px={5}
          py={5}
          borderTopWidth="1px"
          borderColor="gray.200"
          flexShrink={0}
          _dark={{ borderColor: "whiteAlpha.200" }}
        >
          <Text
            fontSize="xs"
            color="gray.500"
            textAlign="center"
            _dark={{ color: "gray.400" }}
          >
            Your Photography. Your Digital World.
          </Text>
          <Text
            fontSize="10px"
            color="gray.400"
            textAlign="center"
            mt={2}
          >
            © {new Date().getFullYear()} MY PHOTO STUDIO
          </Text>
        </Box>
      </Box>
    </>
  );
};

export default Navbar;
