
import {
  Box,
  Container,
  Flex,
  Grid,
  GridItem,
  VStack,
  HStack,
  Text,
  Heading,
  Link as ChakraLink,
  Input,
  Button,
  Separator,
} from "@chakra-ui/react";

import { Link as RouterLink } from "react-router";

import {
  FiCamera,
  FiInstagram,
  FiFacebook,
  FiYoutube,
  FiTwitter,
  FiSend,
  FiMail,
} from "react-icons/fi";

const footerLinks = {
  Platform: [
    { label: "Overview", href: "/#platform" },
    { label: "For Photographers", href: "/#photographers" },
    { label: "For Studios", href: "/#studios" },
    { label: "How It Works", href: "/#how-it-works" },
    { label: "Pricing Plans", href: "/#pricing" },
  ],

  Products: [
    { label: "E-Photo Albums", href: "/#albums" },
    { label: "Photo Selection", href: "/#selection" },
    { label: "Video Delivery", href: "/#videos" },
    { label: "Digital Galleries", href: "/#galleries" },
    { label: "Client Management", href: "/#management" },
  ],

  Company: [
    { label: "About Us", href: "/#about" },
    { label: "Contact Us", href: "/#contact" },
    { label: "Our Story", href: "/#story" },
    { label: "Careers", href: "/#careers" },
    { label: "Become a Partner", href: "/#partners" },
  ],

  Resources: [
    { label: "Help Center", href: "/#help" },
    { label: "Documentation", href: "/#documentation" },
    { label: "FAQs", href: "/#faqs" },
    { label: "Blog", href: "/#blog" },
    { label: "Support", href: "/#support" },
  ],
};

const socialLinks = [
  {
    icon: FiInstagram,
    label: "Instagram",
    href: "https://instagram.com/",
  },
  {
    icon: FiFacebook,
    label: "Facebook",
    href: "https://facebook.com/",
  },
  {
    icon: FiYoutube,
    label: "YouTube",
    href: "https://youtube.com/",
  },
  {
    icon: FiTwitter,
    label: "Twitter",
    href: "https://twitter.com/",
  },
];

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <Box
      as="footer"
      bg="#F8F9FC"
      color="gray.800"
      borderTopWidth="1px"
      borderColor="gray.200"
      _dark={{
        bg: "#080D1A",
        color: "white",
        borderColor: "whiteAlpha.200",
      }}
    >
      <Container
        maxW="1440px"
        px={{ base: 5, md: 8, xl: 12 }}
      >
        {/* NEWSLETTER SECTION */}
        <Box
          bg="white"
          borderWidth="1px"
          borderColor="gray.200"
          borderRadius="2xl"
          p={{ base: 5, md: 8 }}
          mt={12}
          _dark={{
            bg: "#111A2D",
            borderColor: "whiteAlpha.200",
          }}
        >
          <Flex
            direction={{ base: "column", md: "row" }}
            align={{ base: "start", md: "center" }}
            justify="space-between"
            gap={6}
          >
            <Box maxW="440px">
              <HStack color="#7457F5" mb={3}>
                <FiMail size={19} />

                <Text
                  fontSize="xs"
                  fontWeight="bold"
                  letterSpacing="1.5px"
                >
                  STAY CONNECTED
                </Text>
              </HStack>

              <Heading
                fontSize={{ base: "xl", md: "2xl" }}
                color="gray.900"
                _dark={{ color: "white" }}
                mb={2}
              >
                Get photography insights in your inbox.
              </Heading>

              <Text
                color="gray.600"
                fontSize="sm"
                _dark={{ color: "gray.400" }}
              >
                Get product updates, photography tips and
                useful resources for growing your studio.
              </Text>
            </Box>

            <Box w="100%" maxW="440px">
              <form
                onSubmit={(event) => {
                  event.preventDefault();
                  // Connect newsletter API here.
                }}
              >
                <Flex
                  direction={{ base: "column", sm: "row" }}
                  gap={2}
                >
                  <Input
                    type="email"
                    placeholder="Enter your email address"
                    required
                    bg="gray.50"
                    color="gray.900"
                    borderColor="gray.200"
                    _dark={{
                      bg: "#080D1A",
                      color: "white",
                      borderColor: "whiteAlpha.300",
                    }}
                    _focus={{
                      borderColor: "#7457F5",
                      boxShadow: "0 0 0 1px #7457F5",
                    }}
                  />

                  <Button
                    type="submit"
                    bg="#7457F5"
                    color="white"
                    px={6}
                    flexShrink={0}
                    _hover={{ bg: "#6043DF" }}
                  >
                    Subscribe
                    <FiSend />
                  </Button>
                </Flex>

                <Text
                  mt={2}
                  fontSize="xs"
                  color="gray.500"
                  _dark={{ color: "gray.400" }}
                >
                  By subscribing, you agree to receive
                  occasional product updates.
                </Text>
              </form>
            </Box>
          </Flex>
        </Box>

        {/* MAIN FOOTER */}
        <Grid
          templateColumns={{
            base: "1fr",
            md: "repeat(2, 1fr)",
            lg: "1.5fr repeat(4, 1fr)",
          }}
          gap={{ base: 10, lg: 8 }}
          py={{ base: 12, md: 16 }}
        >
          {/* BRAND SECTION */}
          <GridItem>
            <VStack align="start" gap={5}>
              <ChakraLink
                asChild
                _hover={{ textDecoration: "none" }}
              >
                <RouterLink to="/">
                  <HStack gap={3}>
                    <Flex
                      w="46px"
                      h="46px"
                      align="center"
                      justify="center"
                      bg="#7457F5"
                      color="white"
                      borderRadius="xl"
                      flexShrink={0}
                    >
                      <FiCamera size={24} />
                    </Flex>

                    <Box>
                      <Heading
                        fontSize="md"
                        fontWeight="extrabold"
                        letterSpacing="tight"
                        color="gray.900"
                        _dark={{ color: "white" }}
                      >
                        MY PHOTO STUDIO
                      </Heading>

                      <Text
                        fontSize="9px"
                        letterSpacing="1.5px"
                        fontWeight="semibold"
                        color="gray.500"
                        _dark={{ color: "gray.400" }}
                      >
                        YOUR PHOTOGRAPHY WORKSPACE
                      </Text>
                    </Box>
                  </HStack>
                </RouterLink>
              </ChakraLink>

              <Text
                color="gray.600"
                fontSize="sm"
                lineHeight="1.9"
                maxW="290px"
                _dark={{ color: "gray.400" }}
              >
                Everything your photography business needs.
                Create beautiful digital albums, share memories
                and manage your photography business in one place.
              </Text>

              {/* SOCIAL LINKS */}
              <HStack gap={3}>
                {socialLinks.map((social) => {
                  const Icon = social.icon;

                  return (
                    <ChakraLink
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                      display="flex"
                      alignItems="center"
                      justifyContent="center"
                      w="38px"
                      h="38px"
                      borderRadius="lg"
                      bg="white"
                      borderWidth="1px"
                      borderColor="gray.200"
                      color="gray.600"
                      _dark={{
                        bg: "whiteAlpha.100",
                        borderColor: "whiteAlpha.200",
                        color: "gray.300",
                      }}
                      _hover={{
                        bg: "#7457F5",
                        color: "white",
                        borderColor: "#7457F5",
                        transform: "translateY(-3px)",
                      }}
                      transition="all 0.2s"
                    >
                      <Icon size={17} />
                    </ChakraLink>
                  );
                })}
              </HStack>
            </VStack>
          </GridItem>

          {/* FOOTER LINK COLUMNS */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <GridItem key={title}>
              <VStack align="start" gap={4}>
                <Heading
                  fontSize="sm"
                  fontWeight="bold"
                  color="gray.900"
                  _dark={{ color: "white" }}
                >
                  {title}
                </Heading>

                <VStack align="start" gap={3}>
                  {links.map((link) => (
                    <ChakraLink
                      key={link.label}
                      asChild
                      fontSize="sm"
                      color="gray.600"
                      _dark={{ color: "gray.400" }}
                      transition="all 0.2s"
                      _hover={{
                        color: "#7457F5",
                        textDecoration: "none",
                        transform: "translateX(3px)",
                      }}
                    >
                      <RouterLink to={link.href}>
                        {link.label}
                      </RouterLink>
                    </ChakraLink>
                  ))}
                </VStack>
              </VStack>
            </GridItem>
          ))}
        </Grid>

        {/* BOTTOM FOOTER */}
        <Separator
          borderColor="gray.200"
          _dark={{ borderColor: "whiteAlpha.200" }}
        />

        <Flex
          py={6}
          direction={{ base: "column", md: "row" }}
          align="center"
          justify="space-between"
          gap={4}
        >
          <Text
            fontSize="sm"
            color="gray.500"
            textAlign="center"
            _dark={{ color: "gray.400" }}
          >
            © {currentYear} My Photo Studio. All rights reserved.
          </Text>

          <HStack
            gap={{ base: 4, md: 6 }}
            wrap="wrap"
            justify="center"
          >
            <ChakraLink
              asChild
              fontSize="sm"
              color="gray.500"
              _dark={{ color: "gray.400" }}
              _hover={{ color: "#7457F5" }}
            >
              <RouterLink to="/privacy-policy">
                Privacy Policy
              </RouterLink>
            </ChakraLink>

            <ChakraLink
              asChild
              fontSize="sm"
              color="gray.500"
              _dark={{ color: "gray.400" }}
              _hover={{ color: "#7457F5" }}
            >
              <RouterLink to="/terms">
                Terms & Conditions
              </RouterLink>
            </ChakraLink>

            <ChakraLink
              asChild
              fontSize="sm"
              color="gray.500"
              _dark={{ color: "gray.400" }}
              _hover={{ color: "#7457F5" }}
            >
              <RouterLink to="/cookies">
                Cookie Policy
              </RouterLink>
            </ChakraLink>
          </HStack>
        </Flex>
      </Container>
    </Box>
  );
};

export default Footer;
