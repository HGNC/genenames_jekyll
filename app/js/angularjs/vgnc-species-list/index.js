import angular from "angular";

import "ng-table";
import "angular-spinner";

let speciesListModule = angular.module("hgnc.speciesList", [
  "ngTable", "angularSpinner"
]);

import SpeciesList from "./species-list.service";
angular.module("hgnc.speciesList").service("SpeciesList", SpeciesList);

import SpeciesListCtrl from "./species-list.controller";
angular.module("hgnc.speciesList").controller("SpeciesListCtrl", SpeciesListCtrl);

export default speciesListModule;