create database profile;

create table public.users
(
    id         serial
        constraint users_pk
            primary key,
    fname      varchar(50),
    lname      varchar(50),
    cellphone  varchar(20),
    mail       varchar(50),
    status     varchar(10) default 'active',
    created_at timestamp   default now(),
    updated_at timestamp   default now(),
    type       varchar(10) default 'user'
);

alter table public.users
    add country varchar(5);

alter table public.users
    add supertoken_id varchar(50);

alter table public.users
    add birthday timestamp;
