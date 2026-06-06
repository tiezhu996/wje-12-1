create table if not exists chronic_seed_marker (
  id serial primary key,
  name varchar(64) not null,
  created_at timestamp default current_timestamp
);

insert into chronic_seed_marker(name)
select 'gbchronic'
where not exists (select 1 from chronic_seed_marker where name = 'gbchronic');
