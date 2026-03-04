from diagrams import Cluster, Diagram, Edge
from diagrams.aws.compute import Lambda
from diagrams.aws.database import Dynamodb
from diagrams.aws.network import CloudFront, APIGateway
from diagrams.aws.security import Cognito
from diagrams.aws.storage import S3
from diagrams.onprem.client import User

with Diagram(
    "Todo Serverless Architecture",
    show=False,
    filename="architecture_diagram",
    direction="LR",
):
    user = User("Browser / Client")

    with Cluster("Frontend (Static)"):
        cdn = CloudFront("CloudFront CDN")
        bucket = S3("S3 Static Files")
        cdn >> Edge(label="fetches") >> bucket

    with Cluster("Authentication"):
        auth = Cognito("Cognito User Pool")

    with Cluster("Backend (Serverless)"):
        api = APIGateway("API Gateway (HTTP)")
        logic = Lambda("Todo API Lambda")
        db = Dynamodb("Todos Table")

        api >> Edge(label="triggers") >> logic
        logic >> Edge(label="CRUD") >> db

    # Connection flows
    user >> Edge(label="1. Access App") >> cdn
    user >> Edge(label="2. Authenticate") >> auth
    user >> Edge(label="3. API Call (JWT)") >> api
    api << Edge(label="Authorize") >> auth
