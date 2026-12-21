// template.marko
const $try_content__setup__script = _script("a2", ($scope) => {
	$scope._._._.a.append("body script ");
	_lifecycle($scope, { onMount: function() {
		$scope._._._.a.append("body mount ");
	} });
});
const $catch_content__setup = _script("a1", ($scope) => $scope._._._.a.append("catch script "));
const $catch_content = _content$1("a0", "<i>caught</i>", 0, $catch_content__setup);
