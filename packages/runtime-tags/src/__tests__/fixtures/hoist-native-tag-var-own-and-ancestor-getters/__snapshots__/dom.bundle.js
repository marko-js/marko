// template.marko
const $if_content__el_getter = _hoist_resume("a0", 0);
const $el_getter = _hoist_resume("a1", 0, "Aa");
const $if_content__v__script = _script("a2", ($scope) => $scope.b().title = "t");
const $if_content__setup__script = _script("a3", ($scope) => {
	for (const e of $if_content__el_getter($scope)) e.id = "own";
});
const $x__OR__w__script = _script("a4", ($scope) => {
	$scope.c();
	for (const e of $el_getter($scope)) e.className = String($scope.b);
});
