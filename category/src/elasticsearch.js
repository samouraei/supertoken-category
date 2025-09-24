const { Client } = require("@elastic/elasticsearch");
const { config } = require("./config");
const { winstonLogger } = require("./utils/logger");
const log = winstonLogger(
  `${config.ELASTIC_SEARCH_URL}`,
  "ProfileElasticSearchServer",
  "debug"
);

const elasticSearchClient = new Client({
  node: `${config.ELASTIC_SEARCH_URL}`,
});

const checkConnection = async () => {
  let isConnected = false;
  while (!isConnected) {
    try {
      const health = await elasticSearchClient.cluster.health({});
      log.info(`ProfileService Elasticsearch health status - ${health.status}`);
      isConnected = true;
    } catch (error) {
      log.error("Connection to Elasticsearch failed. Retrying...");
      log.log("error", "ProfileService checkConnection() method:", error);
    }
  }
};

module.exports = {
  checkConnection,
};
