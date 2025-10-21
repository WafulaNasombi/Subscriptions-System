from fastapi import FastAPI #framework for building APIs
from contextlib import asynccontextmanager 
from sqlmodel import SQLModel,Field, Session, create_engine, select #SQLModel is an ORM library built on top of SQLAlchemy and Pydantic to work with databases and define data models
             #Field - helps define the properties of database columns like type, primary key, default values
             #session - manages the connection to the database and handles transactions/Allows you to talk to the database
              #create_engine - creates a connection to the database
              #select - helps create the SQL queries to fetch data from the database
from typing import Optional, List  #come from Python’s typing module; they describe data types.

app = FastAPI() #creates an instance of FastAPI, which is the main application object

# The above is like saying I want a web application(FastAPI), i'll need a database(SQLModel) to store data, “Here are the tools to query the database (Session, select)”


#setup database connection
sqlite_file_name = "subscriptions.db" #name of the SQLite database file
sqlite_url = f"sqlite:///{sqlite_file_name}" #connection URL for SQLite database
engine = create_engine(sqlite_url, echo=True) #creates a connection to the SQLite database; echo=True logs all SQL statements executed by SQLAlchemy


# Define the data model for subscriptions
class User(SQLModel, table=True): #defines a data model named User that represents a database table
    id: Optional[int] = Field(default=None, primary_key=True) #id field is an integer, optional (can be None), and is the primary key of the table
    name: str #name field is a string
    email: str #email field is a string
    username: str #username field is a string
    password: str #password field is a string


#subscription model
class Subscription(SQLModel, table=True): #defines a data model named Subscription that represents a database table
    id: Optional[int] = Field(default=None, primary_key=True) #id field is an integer, optional (can be None), and is the primary key of the table
    name: str #subscription name
    amount: float #amount of subscription 
    plan: str #subscription plan whether daily, weekly, monthly, yearly
    start_date: str #start_date field is a string
    end_date: str #end_date field is a string
    status: str #status field is a string
    user_id: int = Field(foreign_key="user.id") #user_id field is an integer and is a foreign key referencing the id field in the User table


#create the database tables
@asynccontextmanager
async def lifespan(app: FastAPI):
    SQLModel.metadata.create_all(engine) #creates all the tables defined in your SQLModel classes (like Subscription) inside the database.
    yield
    # Any cleanup code can go here
app = FastAPI(lifespan=lifespan) #creates a FastAPI app instance with the lifespan context manager to ensure tables are created when the app starts
#root endpoint
@app.get("/")
def home():
    return {"message": "Welcome to the Subscription Management System API!"} # when someone visits http://localhost:8000/, they’ll just get a welcome message saying the API is running.


#create users
@app.post("/users/", response_model=User) #decorator that defines a POST endpoint at /users/; response_model=User means the response will be in the shape of the User model
def create_user(user: User): #function that takes a User object as input
    with Session(engine) as session: #creates a new database session
        session.add(user) #adds the user object to the session (prepares it to be saved in the database)
        session.commit() #commits the transaction, saving the user to the database
        session.refresh(user) #refreshes the user object with any new data from the database (like auto-generated id)
        return user #returns the newly created user object

@app.get("/users/",response_model=List[User]) #decorator that defines a GET endpoint at /users/; response_model=List[User] means the response will be a list of User objects
def get_users(): #function to get all users
    with Session(engine) as session: #creates a new database session
        users = session.exec(select(User)).all() #executes a SQL query to select all records from the User table and fetches them as a list
        return users #returns the list of users

    
#create subscription
@app.post("/subscriptions/", response_model=Subscription) #decorator that defines a POST endpoint at /subscriptions/; response_model=Subscription means the response will be in the shape of the Subscription model
def create_subscription(sub: Subscription): #function that takes a Subscription object as input
    with Session(engine) as session: #creates a new database session
        session.add(sub) #adds the subscription object to the session (prepares it to be saved in the database)
        session.commit() #commits the transaction, saving the subscription to the database
        session.refresh(sub) #refreshes the subscription object with any new data from the database (like auto-generated id)
        return sub #returns the newly created subscription object
    

#get the list of subscriptions
@app.get("/subscriptions/",response_model=List[Subscription]) #decorator that defines a GET endpoint at /subscriptions/; response_model=List[Subscription] means the response will be a list of Subscription objects
def get_subscriptions(): #function to get all subscriptions
    with Session(engine) as session: #creates a new database session
        subscriptions = session.exec(select(Subscription)).all() #executes a SQL query to select all records from the Subscription table and fetches them as a list
        return subscriptions #returns the list of subscriptions


