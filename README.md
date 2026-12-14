# aggregator

Welcome to Gator v0.01

A RSS feed agregator entierly in the command line.
A project from boot.dev.

To install it, you need...
A computer, with git, Node, PostgreSQL.


## Installation

### Step 1: clone the project

Install git.

see https://git-scm.com/

Then clone the project

```
git clone https://github.com/aksh3ll/aggregator
```

### Step 2: install NodeJS

You need a NodeJS environment, this project was developped for version 22.15.0.

see https://nodejs.org

You can install the exact right version, try a different version or install NVM to manage it.

see https://github.com/nvm-sh/nvm

Then:
```
nvm use
```

### Step 3: Install PostgreSQL

Install PostgreSQL.

see https://www.postgresql.org/




## Configuration

### Database

When it's done you should ender the psql client as an administrator.

You need to create a schema for the application, and a user.

Create the database.
```
CREATE DATABASE gator;
```

Enter the database.
```
\c gator
```

Create the user with a password.
```
CREATE USER gator_user WITH PASSWORD 'gatorPassword';
```

Or create the user first, and set the password afterwards.
```
CREATE USER gator_user;
ALTER USER gator_user WITH PASSWORD 'gatorPassword';
```

Make the user the owner of the database, so it can create the tables.
```
ALTER DATABASE gator OWNER TO gator_user;
```

You can have a bit more creativity here, what's matter is having the configuration:

- PostgreSQL server IP or hostname: by default we can expect localhost if installed locally.
- The port: 5432 by default.
- Schema name: by default gator here.
- The user name: we choosed gator_user.
- The user password: we choosed gatorPassword.

Then you can create the configuration file at the root of the project (next to package.json), a json file called: .gatorconfig.json

To initialise the project you only need the database connection chain:
```
{
    "db_url":"postgres://<user>:<password>@<hostname>:<port>/<schema>?sslmode=disable"
}
```

```
<protocol>://gator_user:gatorPassword@localhost:5432/gator?sslmode=disable
```
- protocol: postgres
- user: the username to access the database.
- password: the password of the user.
- hostname: hostname of ip address.
- port: tcp/ip port of the datbase service on the server.
- schema: the application schema that will hold our data.

### Application

enter the cloned repository folder:
```
cd gator
```

install the depedencies for the application:
```
npm install
```

generate the tables:
```
npm run generate
```

create the tables:
```
npm run migrate
```

Now you are ready to use the application.


## How to use

### Available commands:
- login
- register
- reset
- users
- agg
- addfeed
- feeds
- follow
- following
- unfollow
- browse
- help


### help

List the available commands:
```
npm run start help
```


### register

Now you can register your user.
```
npm run start register You
```
You can register as many users as you want, then switch to another with login.


### login

switch to a registered user:
```
npm run start login You
```


### reset

Remove all users, all feeds, all posts:
```
npm run start reset
```


### users

List all users, and show the current one logged.
```
npm run start users
```

### addfeed

Add a new feed to retrieve, a feed can added only once, based on url.
```
npm run start addfeed "<name>" <url>
```
The current user will automatically added as follower.
Any user can follow any feed, you can use feeds command to list them and then use the follow command.


### feeds

List the available feeds already registered.
```
npm run start feeds
```


### follow

Start to follow one of the registered feed.
```
npm run start follow "<feed name>"
```


### following

List the current user followed feeds
```
npm run start ### following
```


### unfollow

Unfollow the feed name passed as parameter for the current user.
```
npm run start unfollow "<name>"
```


### agg

Retrieve posts from all feeds in loop, every interval time. 
```
npm run gg <interval><ms|s|m|h>
```


### browse

Displays the last <limit> posts from all the feeds you follow.

```
npm run start browse <limit>
```
