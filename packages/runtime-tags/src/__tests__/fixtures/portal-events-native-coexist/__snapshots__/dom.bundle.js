// template.marko
const $if_content__log__script = _script("a1", ($scope) => _portal_with($scope, "#box", (el) => _portal_on($scope, 0, el, "click", function() {
	$log($scope._, [...$scope._.i, "portal"]);
}), 1));
const $if_content__log = /*@__PURE__*/ _if_closure(3, 0, $if_content__log__script);
const $if_content__setup = $if_content__log;
const $log = /*@__PURE__*/ _let(8, ($scope) => {
	_text($scope.h, $scope.i.join(","));
	$if_content__log($scope);
});
const $nativeLabel = /*@__PURE__*/ _let(9);
const $nativeEnabled__script = _script("a3", ($scope) => _on($scope.a, "click", $scope.k ? () => {
	$log($scope, [...$scope.i, `native:${$scope.j}`]);
} : null));
const $nativeEnabled = /*@__PURE__*/ _let(10, $nativeEnabled__script);
const $if = /*@__PURE__*/ _if(3, 0, 0, $if_content__setup);
const $portalMounted = /*@__PURE__*/ _let(11, ($scope) => $if($scope, $scope.l ? 0 : 1));
const $setup__script = _script("a2", ($scope) => {
	_on($scope.b, "click", function() {
		$log($scope, [...$scope.i, "inner"]);
	});
	_on($scope.c, "click", function(e) {
		e.stopPropagation();
		$log($scope, [...$scope.i, "stopped"]);
	});
	_on($scope.e, "click", function() {
		$nativeLabel($scope, "n2");
	});
	_on($scope.f, "click", function() {
		$nativeEnabled($scope, !$scope.k);
	});
	_on($scope.g, "click", function() {
		$portalMounted($scope, !$scope.l);
	});
});
