# genenames_jekyll

This project contains all the code for www.genenames.org and vertebrate.genenames.org.

To use this project you __must__ have the following:
* ssh tunnel set up to the ebi.
* ssh key set for w3_gn01 (place public key into .ssh/authorized_keys within w3_gn01 home dir)
* vagrant installed
* virtualbox installed

__To set up the project:__

cd into your working directory
```bash
git clone ssh://w3_gn01@ebi-003.ebi.ac.uk/nfs/public/rw/genenames/hgnc/git_repo/vagrant-vm-genenames-jekyll.git

cd vagrant-vm-genenames-jekyll

vagrant box add genenames-jekyll-box genenames-jekyll.box

vagrant plugin install vagrant-vbguest

vagrant up

git clone https://<GITHUB_USER>@github.com/HGNC/genenames_jekyll.git

vagrant ssh

sudo bash

yum istall libpng-devel

exit

cd /var/www/genenames_jekyll

npm install

bower install

cd app/cpan

cpanm -L . --installdeps .

cd ../..

grunt adm-dev
```

Open a browser such as chrome and go to [localhost:4671](http://localhost:4671)
