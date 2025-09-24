const supertokens = require("supertokens-node");
const Session = require("supertokens-node/recipe/session");
const EmailPassword = require("supertokens-node/recipe/emailpassword");
const Passwordless = require("supertokens-node/recipe/passwordless");
const Dashboard = require("supertokens-node/recipe/dashboard");
const UserRoles = require("supertokens-node/recipe/userroles");
const getUser = require("./getUserByInfo");
const UserMetadata = require("supertokens-node/recipe/usermetadata");
const parsePhoneNumber = require("libphonenumber-js/max");
const ThirdParty = require("supertokens-node/recipe/thirdparty");

let init = () => {
  supertokens.init({
    framework: "express",
    supertokens: {
      // https://try.supertokens.com is for demo purposes. Replace this with the address of your core instance (sign up on supertokens.com), or self host a core.
      connectionURI: process.env.SuperTokens_CONNECTION_URL,
      apiKey: process.env.SESSION_MANAGEMENT_API_KEY,
    },
    appInfo: {
      // learn more about this on https://supertokens.com/docs/session/appinfo
      appName: process.env.SuperTokens_APP_NAME,
      websiteDomain: process.env.SuperTokens_WEBSITE_DOMAIN,
      apiDomain: process.env.SuperTokens_API_DOMAIN,
      apiBasePath: process.env.SuperTokens_API_BASE_PATH,
      websiteBasePath: process.env.SuperTokens_WEBSITE_BASE_PATH,
    },
    // debug: true,
    recipeList: [
      //https://supertokens.com/docs/post-authentication/dashboard/initial-setup
      Dashboard.init(),
      Passwordless.init({
        flowType: "USER_INPUT_CODE_AND_MAGIC_LINK",
        contactMethod: "EMAIL_OR_PHONE",

        getCustomUserInputCode: async () => {
          return createRandonCode(5);
        },
        signInUpFeature: {
          /*
           * Must be a two-letter ISO country code (e.g.: "US")
           */
          // defaultCountry: "US",
        },
        smsDelivery: {
          override: (originalImplementation) => {
            return {
              ...originalImplementation,
              sendSms: async function ({
                codeLifetime, // amount of time the code is alive for (in MS)
                phoneNumber,
                urlWithLinkCode, // magic link
                userInputCode, // OTP
              }) {
                console.log(" Phone ", phoneNumber, userInputCode);
              },
            };
          },
        },
        emailDelivery: {
          override: (originalImplementation) => {
            return {
              ...originalImplementation,
              sendEmail: async function ({
                codeLifetime,
                email,
                urlWithLinkCode,
                userInputCode,
              }) {
                console.log(" EMAIL:", email, userInputCode, urlWithLinkCode);
              },
            };
          },
        },

        override: {
          functions: (originalImplementation) => {
            return {
              ...originalImplementation,

              consumeCode: async (input) => {
                let response = await originalImplementation.consumeCode(input);

                if (response.status === "OK") {
                  let { id, emails, phoneNumbers } = response.user,
                    superTokenUserId = id,
                    user_id = 0,
                    type = "";
                  if (
                    response.createdNewRecipeUser &&
                    response.user.loginMethods.length === 1
                  ) {
                    if (emails.length > 0) {
                      user_id = await getUser(
                        null,
                        emails[0],
                        "user",
                        superTokenUserId
                      );
                      type = "user";
                      await addRoleToUser(superTokenUserId, "user");
                    } else if (phoneNumbers.length > 0) {
                      user_id = await getUser(
                        "0" + phoneNumbers[0].slice(3),
                        null,
                        "user",
                        superTokenUserId
                      );
                      type = "user";
                      await addRoleToUser(superTokenUserId, "user");
                    }
                    console.log("user_id >>> ", user_id);
                  }
                }

                return response;
              },
            };
          },
        },
      }),
      ThirdParty.init({
        signInAndUpFeature: {
          providers: [
            // Google
            {
              //callback sample said must create in google : https://domain.com/auth/callback/google
              //supertoken doc : https://supertokens.com/docs/authentication/social/initial-setup
              config: {
                thirdPartyId: "google",
                clients: [
                  {
                    clientId: "GOOGLE_CLIENT_ID",
                    clientSecret: "GOOGLE_CLIENT_SECRET",
                  },
                ],
              },
            },

            // Apple
            {
              config: {
                thirdPartyId: "apple",
                clients: [
                  {
                    clientId: "APPLE_CLIENT_ID",
                    clientSecret: {
                      keyId: "APPLE_KEY_ID",
                      teamId: "APPLE_TEAM_ID",
                      privateKey: `-----BEGIN PRIVATE KEY-----
                                    YOUR_PRIVATE_KEY
                                    -----END PRIVATE KEY-----`,
                    },
                  },
                ],
              },
            },

            // LinkedIn
            {
              config: {
                thirdPartyId: "linkedin",
                clients: [
                  {
                    clientId: "LINKEDIN_CLIENT_ID",
                    clientSecret: "LINKEDIN_CLIENT_SECRET",
                  },
                ],
              },
            },

            // Facebook
            {
              config: {
                thirdPartyId: "facebook",
                clients: [
                  {
                    clientId: "FACEBOOK_CLIENT_ID",
                    clientSecret: "FACEBOOK_CLIENT_SECRET",
                  },
                ],
              },
            },
          ],
        },
      }),
      UserRoles.init(),
      Session.init({
        sessionHeader: "header-based", // or authorization
        override: {
          functions: (originalImplementation) => {
            return {
              ...originalImplementation,

              createNewSession: async (input) => {
                const session =
                  await originalImplementation.createNewSession(input);

                let userinfo = await supertokens.getUser(input.userId);
                let user_phone_number = null,
                  user_id = null,
                  type = "";

                if (userinfo.emails.length > 0) {
                  user_id = await getUser(
                    null,
                    userinfo.emails[0],
                    "user",
                    input.userId
                  );
                  type = "user";
                } else if (userinfo.phoneNumbers.length > 0) {
                  user_id = await getUser(
                    "0" + userinfo.phoneNumbers[0].slice(3),
                    null,
                    "user",
                    input.userId
                  );
                  user_phone_number = "0" + userinfo.phoneNumbers[0].slice(3);
                  type = "user";
                }

                await session.mergeIntoAccessTokenPayload({
                  user_id,
                  type,
                });
                console.log(
                  " at end ----> session created with user_id:",
                  user_id,
                  type
                );

                return session;
              },
            };
          },
        },
      }),
    ],
  });
};
let createRandonCode = (length) => {
  let arr = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
    x = 0,
    random = "";
  do {
    x = 0;
    random = "";
    while (x < length) {
      random += arr[Math.floor(Math.random() * 10)].toString();
      x++;
    }
  } while (random[0] == 0);
  return random;
};

async function addRoleToUser(userId, role) {
  await UserRoles.addRoleToUser("public", userId, role);
}
module.exports = init;
