// template.marko
let $load_Child_setup = /*@__PURE__*/ _load_setup(($_) => import("./v:child.marko.setup.mjs"));
const $if_content__setup = ($scope) => $load_Child_setup($scope, $scope.b, $scope.a);
const $if = /*@__PURE__*/ _if(3, "<!><!><!>", "b%/&", $if_content__setup);
const $open = _let(7, ($scope) => $if($scope, $scope.h ? 0 : 1));
const $setup__script = _script("b0", ($scope) => {
	_on($scope.a, "click", function() {
		$open($scope, true);
	});
	_on($scope.b, "click", function() {
		$status($scope, "loading");
	});
});
const $status = /*@__PURE__*/ _fill_draft("b1", 8, ($scope) => _text($scope.c, $scope.i));

// child.marko
const $template = "<button class=go> </button>";
const $walks = " D l";
const $go__script = _script("a1", ($scope) => _on($scope.a, "click", $scope.c));
const $go = _action(_fill_let("a2", 2, ($scope) => {
	$go_pending($scope, $scope.c?.pending);
	$go__script($scope);
}), 2, 0, ($_) => $go_pending, "a0");
const $go_pending = /*@__PURE__*/ _const(3, ($scope) => _text($scope.b, $scope.d ? "pending" : "idle"));
const $setup = $go;

// v:child.marko.setup.js
const _ = [
	$template,
	$walks,
	$setup
];
