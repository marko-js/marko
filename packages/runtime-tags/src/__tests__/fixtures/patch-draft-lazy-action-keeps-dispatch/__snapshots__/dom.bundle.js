// template.marko
let $load_Child_setup = /*@__PURE__*/ _load_setup(($_) => import("./v:child.marko.setup.mjs"));
const $if_content__setup = ($scope) => $load_Child_setup($scope, $scope.b, $scope.a);
const $if = /*@__PURE__*/ _if(3, "<!><!><!>", "b%/&", $if_content__setup);
const $open = /*@__PURE__*/ _fill_let("b1", 7, ($scope) => $if($scope, $scope.h ? 0 : 1));
const $setup__script = _script("b0", ($scope) => {
	_on($scope.a, "click", function() {
		$open($scope, true);
	});
	_on($scope.b, "click", function() {
		$status($scope, "loading");
	});
});
const $status = /*@__PURE__*/ _fill_draft("b2", 8, ($scope) => _text($scope.c, $scope.i));

// child.marko
const $template = "<button class=go> </button>";
const $walks = " D l";
const $pattern2 = _action(_let(2, ($scope) => {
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
