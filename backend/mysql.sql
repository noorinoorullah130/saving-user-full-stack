create database saving_user;

use saving_user;

create table user (
	id int primary key auto_increment,
    username varchar(255) not null,
    password varchar(255) not null
)

create table saved_user (
	id int primary key auto_increment,
    name varchar(255) not null,
    fName varchar(255) not null,
    email varchar(255) not null,
    age varchar(255) not null,
    jobTitle varchar(255) not null,
	user_id int,
    foreign key (user_id) references user(id)
)

