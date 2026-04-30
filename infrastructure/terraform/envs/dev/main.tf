module "ethics_db" {
  source = "./modules/database"

  db_name = "responsible_ai_metadata"
}

module "evaluation_cache" {
  source = "./modules/redis"

  cluster_mode = false
}

module "governance_monitoring" {
  source = "./modules/monitoring"

  retention_days = 730
}

resource "kubernetes_namespace" "ethics_systems" {
  metadata {
    name = "responsible-ai"
    labels = {
      "ethics.ops/managed" = "true"
    }
  }
}

resource "kubernetes_config_map" "ethics_configs" {
  metadata {
    name      = "ethics-engine-configs"
    namespace = kubernetes_namespace.ethics_systems.metadata[0].name
  }

  data = {
    "bias-threshold"     = "0.1"
    "toxicity-threshold" = "0.7"
    "auto-block"         = "true"
  }
}
