// template.marko
let $load_Child_setup = /*@__PURE__*/ _load_setup(($_) => import("./v:child.marko.setup.mjs"));
const $if_content__setup = ($scope) => $load_Child_setup($scope, $scope.b, $scope.a);
const $if = /*@__PURE__*/ _if(3, "<!><!><!>", "b%/&", $if_content__setup);
const $open = /*@__PURE__*/ _let(4, ($scope) => $if($scope, $scope.e ? 0 : 1));
const $n = /*@__PURE__*/ _let(5, ($scope) => _text($scope.c, $scope.f));
const $setup__script = _script("b0", ($scope) => {
	_on($scope.a, "click", function() {
		$open($scope, true);
	});
	_on($scope.b, "click", function() {
		$n($scope, +$scope.f + 1);
	});
});

// child.marko
const $template = "<button class=go> </button>";
const $walks = " D l";
const $pattern2 = _action(/*@__PURE__*/ _let(2, ($scope) => {
	$go($scope, $scope.c[0]);
	$pending($scope, $scope.c[1]);
}), 0, 1, "a0");
const $go__script = _script("a1", ($scope) => _on($scope.a, "click", $scope.d));
const $go = /*@__PURE__*/ _const(3, $go__script);
const $pending = /*@__PURE__*/ _const(4, ($scope) => _text($scope.b, $scope.e ? "pending" : "idle"));
const $setup = $pattern2;

// v:child.marko.setup.js
const _ = [
	$template,
	$walks,
	$setup
];
