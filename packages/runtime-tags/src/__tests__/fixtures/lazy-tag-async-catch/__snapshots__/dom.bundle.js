// template.marko
let $load_Child_setup = /*@__PURE__*/ _load_setup(($_) => import("./v:child.marko.setup.mjs"));
const $await_content2__$params = ($scope, v) => _text($scope.a, v);
const $await_content__$params = ($scope, v) => _text($scope.a, v);
const $await_content = /*@__PURE__*/ _await_content(2, " ", " ");
const $catch_content__await_promise = /*@__PURE__*/ _await_promise(2, $await_content__$params);
const $await_content2 = /*@__PURE__*/ _await_content(3, " ", " ");
const $catch_content__await_promise2 = /*@__PURE__*/ _await_promise(3, $await_content2__$params);
const $catch_content__setup = ($scope) => {
	$load_Child_setup($scope, $scope.b, $scope.a);
	$await_content($scope);
	$await_content2($scope);
	$catch_content__await_promise($scope, resolveAfter("first", 2));
	$catch_content__await_promise2($scope, resolveAfter("caught", 6));
};
const $catch_content = _content("b0", "<!><!><!><!><!>", "b%/&b%b%", $catch_content__setup);

// child.marko
var child_exports = /* @__PURE__ */ __exportAll({});
const $template = "<button> </button>";
const $walks = " D l";
const $count = /*@__PURE__*/ _let(2, ($scope) => _text($scope.b, $scope.c));
const $setup__script = _script("a0", ($scope) => {
	_on($scope.a, "click", function() {
		$count($scope, +$scope.c + 1);
	});
	if (!$scope.a.isConnected) throw new Error("Lazy effect ran before the swap");
	console.log("connected");
});
function $setup($scope) {
	$count($scope, 0);
	$setup__script($scope);
}

// v:child.marko.setup.js
const _ = [
	$template,
	$walks,
	$setup
];
